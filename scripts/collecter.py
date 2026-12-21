#!/usr/bin/env python3
"""
Cyber-attaque en direct : collecte hebdomadaire des vraies attaques publiques.

Une seule commande, aucune dépendance (Python 3.9+ suffit) :

    python3 scripts/collecter.py

Le script télécharge les sources publiques gratuites ci-dessous, calcule les
chiffres de la semaine écoulée (lundi -> dimanche) et écrit :

    data/semaine.json              <- ce que lit le site
    data/archives/AAAA-Wss.json    <- une copie par semaine (historique)
    data/archives/index.json       <- la liste des semaines disponibles

Sources (toutes publiques, rien n'est acheté ni téléchargé d'illégal) :
  - CISA KEV : failles activement exploitées (catalogue officiel US)
  - ransomware.live : revendications des groupes de rançongiciels + attaques
    confirmées par la presse
  - abuse.ch Feodo Tracker : serveurs de commande de botnets bancaires
  - IPsum (stamparm) : IP signalées par plusieurs listes noires publiques
  - abuse.ch ThreatFox (optionnel) : indicateurs de malware, demande une clé
    gratuite (variable d'environnement ABUSECH_AUTH_KEY)

Options :
    --fin AAAA-MM-JJ   dernier jour de la semaine à calculer (défaut : hier)
    --sortie DOSSIER   dossier data/ (défaut : data/ à côté du site)
"""
import argparse
import bisect
import collections
import csv
import datetime as dt
import gzip
import io
import ipaddress
import json
import os
import re
import sys
import tarfile
import time
import urllib.error
import urllib.request

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = "attaques-en-direct/1.0 (projet etudiant, donnees publiques)"

SOURCES = {
    "kev": [
        "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
        # miroir officiel de la CISA sur GitHub, utilisé si le site est lent
        "https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json",
    ],
    "rw_mois": "https://api.ransomware.live/v2/victims/{y}/{m:02d}",
    "rw_presse": "https://api.ransomware.live/v2/recentcyberattacks",
    "feodo": "https://feodotracker.abuse.ch/downloads/ipblocklist.json",
    "ipsum": "https://raw.githubusercontent.com/stamparm/ipsum/master/ipsum.txt",
    "geo_npm": "https://registry.npmjs.org/@ip-location-db/iptoasn-country/latest",
    "threatfox": "https://threatfox-api.abuse.ch/api/v1/",
}

# Secteurs ransomware.live -> français
SECTEURS = {
    "Healthcare": "Santé", "Professional Services": "Services aux entreprises",
    "Technology": "Tech & informatique", "Retail & E-Commerce": "Commerce",
    "Financial Services": "Finance & assurance", "Manufacturing": "Industrie",
    "Government & Defense": "Administrations & défense", "Transportation": "Transport",
    "Education": "Éducation", "Construction": "BTP", "Energy": "Énergie",
    "Hospitality": "Tourisme & restauration", "Agriculture": "Agriculture", "Agriculture and Food Production": "Agriculture & agroalimentaire",
    "Telecommunication": "Télécoms", "Business Services": "Services aux entreprises",
    "Consumer Services": "Services aux particuliers", "Public Sector": "Secteur public",
    "Legal": "Juridique", "Energy & Utilities": "Énergie", "Public Sector & Government": "Secteur public",
    "Non-Profit": "Associations", "Media & Entertainment": "Médias", "Hospitality & Tourism": "Tourisme & restauration", "Real Estate": "Immobilier", "Media": "Médias",
    "Transportation/Logistics": "Transport", "Logistics": "Transport",
    "Not Found": "Non précisé", "Other": "Autre", "": "Non précisé",
}


def log(*a):
    print(*a, file=sys.stderr, flush=True)


def telecharger(url, timeout=90, donnees=None, entetes=None, essais=3):
    h = {"User-Agent": UA, "Accept": "*/*"}
    h.update(entetes or {})
    for n in range(essais):
        try:
            req = urllib.request.Request(url, data=donnees, headers=h)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                brut = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    brut = gzip.decompress(brut)
                return brut
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403, 404, 410) or n == essais - 1:
                raise
        except Exception:  # noqa: BLE001  (réseau lent, limite de débit…)
            if n == essais - 1:
                raise
        time.sleep(5 * (n + 1))


def json_de(url, **kw):
    return json.loads(telecharger(url, **kw).decode("utf-8"))


def jour(s):
    """'2026-12-16T01:12:14+00:00' ou '2026-12-16 10:00' -> date."""
    try:
        return dt.date.fromisoformat(str(s)[:10])
    except ValueError:
        return None


def top(compteur, n=None, cle="nom"):
    return [{cle: k, "n": v} for k, v in compteur.most_common(n)]


# ---------------------------------------------------------------- sources

def collecte_kev(debut, fin, etat):
    for url in SOURCES["kev"]:
        try:
            d = json_de(url)
            break
        except Exception as e:  # noqa: BLE001
            log("  KEV indisponible sur", url, "->", e)
    else:
        etat.append({"nom": "CISA KEV", "ok": False})
        return None
    vulns = d.get("vulnerabilities", [])
    semaine = [v for v in vulns if debut <= (jour(v.get("dateAdded")) or dt.date.min) <= fin]
    prec = [v for v in vulns if debut - dt.timedelta(7) <= (jour(v.get("dateAdded")) or dt.date.min) < debut]
    annee = [v for v in vulns if (jour(v.get("dateAdded")) or dt.date.min).year == fin.year]
    semaine.sort(key=lambda v: (v["dateAdded"], v["cveID"]), reverse=True)
    etat.append({"nom": "CISA KEV", "ok": True, "n": len(vulns), "version": d.get("catalogVersion")})
    return {
        "total_catalogue": len(vulns),
        "annee": len(annee),
        "semaine": len(semaine),
        "semaine_prec": len(prec),
        "rancon": sum(1 for v in semaine if v.get("knownRansomwareCampaignUse") == "Known"),
        "par_editeur": top(collections.Counter(v["vendorProject"] for v in semaine)),
        "liste": [{
            "cve": v["cveID"], "editeur": v["vendorProject"], "produit": v["product"],
            "nom": v.get("vulnerabilityName", ""), "ajout": v["dateAdded"],
            "echeance": v.get("dueDate", ""), "rancon": v.get("knownRansomwareCampaignUse") == "Known",
            "description": v.get("shortDescription", ""),
        } for v in semaine],
    }


def collecte_rancon(debut, fin, etat):
    # une victime « découverte » en décembre peut être rangée dans la liste de novembre
    mois = sorted({(d.year, d.month) for d in (debut - dt.timedelta(35), debut, fin)})
    victimes = []
    for y, m in mois:
        try:
            victimes += json_de(SOURCES["rw_mois"].format(y=y, m=m))
            time.sleep(2)  # on reste poli avec l'API gratuite
        except Exception as e:  # noqa: BLE001
            log("  ransomware.live", y, m, "->", e)
    if not victimes:
        etat.append({"nom": "ransomware.live", "ok": False})
        return None
    vus, uniques = set(), []
    for v in victimes:
        k = (v.get("victim"), v.get("group"))
        if k not in vus:
            vus.add(k)
            uniques.append(v)

    def dans(v, a, b):
        d = jour(v.get("discovered"))
        return d is not None and a <= d <= b

    sem = [v for v in uniques if dans(v, debut, fin)]
    prec = [v for v in uniques if dans(v, debut - dt.timedelta(7), debut - dt.timedelta(1))]
    etat.append({"nom": "ransomware.live", "ok": True, "n": len(uniques)})

    par_jour = collections.Counter(jour(v["discovered"]).isoformat() for v in sem)
    jours = [(debut + dt.timedelta(i)).isoformat() for i in range(7)]
    groupes = collections.Counter(v.get("group") or "?" for v in sem)
    groupes_prec = collections.Counter(v.get("group") or "?" for v in prec)
    pays = collections.Counter((v.get("country") or "").upper() for v in sem)
    pays.pop("", None)
    secteurs = collections.Counter(SECTEURS.get(v.get("activity") or "", v.get("activity")) for v in sem)
    fr = [v for v in sem if (v.get("country") or "").upper() == "FR"]
    return {
        "semaine": len(sem),
        "semaine_prec": len(prec),
        "sans_pays": sum(1 for v in sem if not v.get("country")),
        "par_jour": [{"date": j, "n": par_jour.get(j, 0)} for j in jours],
        "par_pays": top(pays, cle="cc"),
        "par_groupe": [{"nom": g, "n": n, "prec": groupes_prec.get(g, 0)} for g, n in groupes.most_common(15)],
        "nb_groupes": len(groupes),
        "nouveaux_groupes": sorted(g for g in groupes if g not in groupes_prec),
        "par_secteur": top(secteurs, 12),
        "france": {
            "n": len(fr),
            "prec": sum(1 for v in prec if (v.get("country") or "").upper() == "FR"),
            "secteurs": top(collections.Counter(SECTEURS.get(v.get("activity") or "", v.get("activity")) for v in fr)),
            "groupes": top(collections.Counter(v.get("group") for v in fr)),
        },
    }


def collecte_presse(debut, fin, etat, sortie):
    """L'API ne renvoie que les 100 dernières attaques : on les garde dans un
    cache (data/cache-presse.json) pour que les lancements quotidiens
    reconstituent la semaine complète."""
    cache_ch = os.path.join(sortie, "cache-presse.json")
    cache = json.load(open(cache_ch, encoding="utf-8")) if os.path.exists(cache_ch) else []
    try:
        d = json_de(SOURCES["rw_presse"])
        etat.append({"nom": "ransomware.live (presse)", "ok": True, "n": len(d)})
    except Exception as e:  # noqa: BLE001
        log("  presse ->", e)
        etat.append({"nom": "ransomware.live (presse)", "ok": False})
        d = []
    if not d and not cache:
        return None
    tout = {}
    for x in cache + d:
        tout[(x.get("domain"), x.get("added"))] = x
    limite = (fin - dt.timedelta(days=60)).isoformat()
    cache = sorted((x for x in tout.values() if (x.get("added") or "") >= limite), key=lambda x: x.get("added") or "")
    os.makedirs(sortie, exist_ok=True)
    with open(cache_ch, "w", encoding="utf-8") as f:
        json.dump(cache, f, ensure_ascii=False)
    plus_ancien = min((jour(x.get("added")) for x in cache if jour(x.get("added"))), default=fin)
    sem = [x for x in cache if debut <= (jour(x.get("added")) or dt.date.min) <= fin]
    out = []
    for x in sem:
        info = x.get("infostealer_data") or {}
        out.append({
            "date": x.get("added"), "date_attaque": x.get("date"), "pays": (x.get("country") or "").upper(),
            "domaine": x.get("domain") or "", "groupe": x.get("claim_gang") or None,
            "resume": (x.get("summary") or x.get("description") or "").strip(),
            "lien": x.get("link") or x.get("url") or "",
            "infostealer_employes": info.get("employees"), "infostealer_utilisateurs": info.get("users"),
        })
    out.sort(key=lambda x: x["date"] or "", reverse=True)
    return {"semaine": len(out), "incomplet": plus_ancien > debut, "depuis": plus_ancien.isoformat(),
            "par_pays": top(collections.Counter(x["pays"] for x in out if x["pays"]), cle="cc"), "liste": out}


def collecte_feodo(etat):
    try:
        d = json_de(SOURCES["feodo"])
    except Exception as e:  # noqa: BLE001
        log("  feodo ->", e)
        etat.append({"nom": "abuse.ch Feodo Tracker", "ok": False})
        return None
    etat.append({"nom": "abuse.ch Feodo Tracker", "ok": True, "n": len(d)})
    return {
        "total": len(d), "en_ligne": sum(1 for x in d if x.get("status") == "online"),
        "malwares": top(collections.Counter(x.get("malware") for x in d)),
        "liste": [{"ip": x["ip_address"], "port": x.get("port"), "pays": x.get("country"), "malware": x.get("malware"),
                   "hebergeur": x.get("as_name"), "statut": x.get("status"), "vu": x.get("last_online")} for x in d],
    }


class Geo:
    """IP -> pays, base IPtoASN (domaine public) téléchargée depuis npm."""

    def __init__(self):
        meta = json_de(SOURCES["geo_npm"])
        tgz = telecharger(meta["dist"]["tarball"], timeout=180)
        with tarfile.open(fileobj=io.BytesIO(tgz)) as t:
            f = t.extractfile("package/iptoasn-country-ipv4-num.csv")
            lignes = csv.reader(io.TextIOWrapper(f, "utf-8"))
            self.debuts, self.fins, self.cc = [], [], []
            for a, b, c in lignes:
                self.debuts.append(int(a)); self.fins.append(int(b)); self.cc.append(c)
        self.version = meta.get("version")

    def pays(self, ip):
        try:
            n = int(ipaddress.IPv4Address(ip))
        except ValueError:
            return None
        i = bisect.bisect_right(self.debuts, n) - 1
        return self.cc[i] if i >= 0 and n <= self.fins[i] else None


def collecte_ipsum(etat, geo):
    try:
        txt = telecharger(SOURCES["ipsum"]).decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        log("  ipsum ->", e)
        etat.append({"nom": "IPsum", "ok": False})
        return None
    ips = []
    for l in txt.splitlines():
        if l.startswith("#") or not l.strip():
            continue
        p = l.split()
        if len(p) >= 2 and p[1].isdigit():
            ips.append((p[0], int(p[1])))
    fiables = [(ip, n) for ip, n in ips if n >= 3]  # signalée par au moins 3 listes
    m = re.search(r"Last update: (.+)", txt)
    etat.append({"nom": "IPsum", "ok": True, "n": len(ips), "maj": m.group(1).strip() if m else None})
    pays = collections.Counter()
    if geo:
        for ip, _ in fiables:
            cc = geo.pays(ip)
            if cc:
                pays[cc] += 1
    return {
        "total": len(ips), "fiables": len(fiables),
        "par_pays": top(pays, 40, cle="cc"),
        "pire": [{"ip": ip, "listes": n, "pays": geo.pays(ip) if geo else None} for ip, n in ips[:10]],
    }


def collecte_threatfox(etat):
    cle = os.environ.get("ABUSECH_AUTH_KEY", "").strip()
    if not cle:
        return None
    try:
        r = json.loads(telecharger(SOURCES["threatfox"], donnees=json.dumps({"query": "get_iocs", "days": 7}).encode(),
                                   entetes={"Auth-Key": cle, "Content-Type": "application/json"}))
        iocs = r.get("data") or []
        if not isinstance(iocs, list):
            raise ValueError(r.get("query_status"))
    except Exception as e:  # noqa: BLE001
        log("  threatfox ->", e)
        etat.append({"nom": "abuse.ch ThreatFox", "ok": False})
        return None
    etat.append({"nom": "abuse.ch ThreatFox", "ok": True, "n": len(iocs)})
    return {"total": len(iocs),
            "malwares": top(collections.Counter(x.get("malware_printable") or "?" for x in iocs), 12),
            "types": top(collections.Counter(x.get("ioc_type") or "?" for x in iocs))}


# ---------------------------------------------------------------- histoire

NOMS_PAYS = {"US": "les États-Unis", "GB": "le Royaume-Uni", "FR": "la France", "DE": "l'Allemagne", "CA": "le Canada",
             "IT": "l'Italie", "ES": "l'Espagne", "BR": "le Brésil", "CH": "la Suisse", "AU": "l'Australie",
             "IN": "l'Inde", "JP": "le Japon", "BE": "la Belgique", "NL": "les Pays-Bas", "MX": "le Mexique",
             "CN": "la Chine", "RU": "la Russie", "KR": "la Corée du Sud", "AE": "les Émirats arabes unis"}


def evolution(a, b):
    if not b:
        return ""
    p = round((a - b) / b * 100)
    return f" ({'+' if p >= 0 else ''}{p} % par rapport à la semaine d'avant)"


def ecrire_histoire(d):
    """Histoire de la semaine générée à partir des chiffres (modifiable dans histoire.json)."""
    r, k, p = d.get("rancon"), d.get("failles"), d.get("presse")
    paras, titre = [], "La semaine cyber en chiffres"
    if r and r["semaine"]:
        g = r["par_groupe"][0]
        part = round(g["n"] / r["semaine"] * 100)
        pays1 = r["par_pays"][0]["cc"] if r["par_pays"] else None
        titre = f"{r['semaine']} victimes de rançongiciels revendiquées en 7 jours"
        paras.append(
            f"Entre le {fr_date(d['periode']['debut'])} et le {fr_date(d['periode']['fin'])}, "
            f"{r['nb_groupes']} groupes de rançongiciels ont publié {r['semaine']} nouvelles victimes sur leurs sites de fuite"
            f"{evolution(r['semaine'], r['semaine_prec'])}. Le plus actif, {g['nom']}, en revendique {g['n']} à lui seul ({part} %).")
        if pays1:
            n1 = r["par_pays"][0]["n"]
            phrase = f"{NOMS_PAYS.get(pays1, pays1)[0].upper() + NOMS_PAYS.get(pays1, pays1)[1:]} reste{'nt' if NOMS_PAYS.get(pays1, '').startswith('les') else ''} la cible n°1 avec {n1} victimes"
            fr = r["france"]
            if fr["n"]:
                rang = next((i + 1 for i, x in enumerate(r["par_pays"]) if x["cc"] == "FR"), None)
                phrase += f", et la France arrive {rang}e avec {fr['n']} organisations touchées"
                if fr["prec"] and fr["n"] >= 2 * fr["prec"]:
                    phrase += f" (contre {fr['prec']} la semaine d'avant)"
                sect = [x['nom'].lower() for x in fr["secteurs"] if x["nom"] not in ("Non précisé", "Autre")][:3]
                if sect:
                    phrase += f". En France, les secteurs touchés : {', '.join(sect)}"
            paras.append(phrase + ".")
        if r["par_secteur"]:
            s = [x for x in r["par_secteur"] if x["nom"] not in ("Non précisé", "Autre")][:2]
            if s:
                paras.append(f"Secteurs les plus visés : {s[0]['nom'].lower()} ({s[0]['n']})" + (f" et {s[1]['nom'].lower()} ({s[1]['n']})." if len(s) > 1 else "."))
    if k and k["semaine"]:
        e = k["par_editeur"][0]
        t = f"Côté failles, la CISA a ajouté {k['semaine']} vulnérabilités activement exploitées à son catalogue"
        t += f" ({k['annee']} depuis janvier). {e['nom']} en concentre {e['n']}" if e["n"] > 1 else f" ({k['annee']} depuis janvier)"
        if k["rancon"]:
            t += f", et {k['rancon']} sont déjà utilisées par des rançongiciels"
        paras.append(t + ".")
    if p and p["semaine"]:
        n = f"au moins {p['semaine']}" if p.get("incomplet") else str(p["semaine"])
        paras.append(f"Enfin, {n} cyberattaques ont été confirmées publiquement (presse, communiqués) cette semaine.")
    return {"titre": titre, "texte": paras, "auto": True}


MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]


def fr_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d.day} {MOIS[d.month - 1]}"


# ---------------------------------------------------------------- main

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--fin", help="dernier jour de la semaine (AAAA-MM-JJ), défaut : dimanche dernier")
    ap.add_argument("--sortie", default=os.path.join(RACINE, "data"))
    a = ap.parse_args()

    aujourdhui = dt.datetime.now(dt.timezone.utc).date()
    if a.fin:
        fin = dt.date.fromisoformat(a.fin)
    else:  # dernier dimanche terminé
        fin = aujourdhui - dt.timedelta(days=(aujourdhui.weekday() + 1) % 7 or 7)
    debut = fin - dt.timedelta(days=6)
    iso = debut.isocalendar()
    sem_id = f"{iso[0]}-W{iso[1]:02d}"
    log(f"Semaine {sem_id} : du {debut} au {fin}")

    etat = []
    log("- failles CISA…");            kev = collecte_kev(debut, fin, etat)
    log("- rançongiciels…");           rw = collecte_rancon(debut, fin, etat)
    log("- attaques confirmées…");     presse = collecte_presse(debut, fin, etat, a.sortie)
    log("- botnets (Feodo)…");         feodo = collecte_feodo(etat)
    log("- base IP -> pays…")
    try:
        geo = Geo()
    except Exception as e:  # noqa: BLE001
        log("  géoloc indisponible ->", e); geo = None
    log("- IP malveillantes (IPsum)…"); ipsum = collecte_ipsum(etat, geo)
    log("- ThreatFox (si clé)…");       tfox = collecte_threatfox(etat)

    d = {
        "semaine": sem_id,
        "periode": {"debut": debut.isoformat(), "fin": fin.isoformat()},
        "genere_le": dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat(),
        "sources": etat,
        "failles": kev, "rancon": rw, "presse": presse, "botnets": feodo, "ip": ipsum, "threatfox": tfox,
    }
    d["histoire"] = ecrire_histoire(d)

    os.makedirs(os.path.join(a.sortie, "archives"), exist_ok=True)
    texte = json.dumps(d, ensure_ascii=False, indent=1)
    # .json pour les curieux / autres outils, .js pour que le site marche
    # aussi en double-cliquant sur index.html (sans serveur)
    def ecrire(base, contenu):
        with open(base + ".json", "w", encoding="utf-8") as f:
            f.write(contenu)
        with open(base + ".js", "w", encoding="utf-8") as f:
            f.write("window.ATTAQUES_DATA = window.ATTAQUES_DATA || {};\n"
                    f"window.ATTAQUES_DATA[{json.dumps(base.rsplit(os.sep, 1)[-1])}] = {contenu};\n")

    archives = os.path.join(a.sortie, "archives")
    idx_ch = os.path.join(archives, "index.json")
    idx = json.load(open(idx_ch, encoding="utf-8")) if os.path.exists(idx_ch) else []
    idx = [x for x in idx if x["semaine"] != sem_id] + [{"semaine": sem_id, **d["periode"], "titre": d["histoire"]["titre"]}]
    idx.sort(key=lambda x: x["semaine"], reverse=True)
    ecrire(os.path.join(archives, sem_id), texte)
    ecrire(os.path.join(archives, "index"), json.dumps(idx, ensure_ascii=False, indent=1))
    # « semaine » = la plus récente de l'historique (relancer une vieille semaine ne l'écrase pas)
    if idx[0]["semaine"] == sem_id:
        ecrire(os.path.join(a.sortie, "semaine"), texte)

    ok = sum(1 for s in etat if s["ok"])
    log(f"OK : {ok}/{len(etat)} sources. Fichier écrit : {os.path.join(a.sortie, 'semaine.json')}")
    log("Histoire :", d["histoire"]["titre"])
    if not ok:
        sys.exit(1)


if __name__ == "__main__":
    main()
