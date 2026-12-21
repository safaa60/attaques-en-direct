/* Cyber-attaque en direct : affichage du tableau de bord à partir de data/semaine.js
   (généré par scripts/collecter.py). Aucune requête vers un site tiers. */
(() => {
'use strict';
const CFG = window.ATTAQUES_CONFIG || {};
const W = window.SOC_WORLD;
const STORE = window.ATTAQUES_DATA || {};
const INDEX = STORE.index || [];
const HIST = window.HISTOIRES || {};
const $ = s => document.querySelector(s);
const nf = n => (n ?? 0).toLocaleString('fr-FR');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let NOMS; try { NOMS = new Intl.DisplayNames(['fr'], { type: 'region' }); } catch (e) { NOMS = null; }
const pays = cc => { if (!cc) return 'inconnu'; try { return (NOMS && NOMS.of(cc)) || cc; } catch (e) { return cc; } };
const MOISC = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const dte = iso => { const d = new Date(iso + 'T12:00:00Z'); return { j: d.getUTCDate(), m: MOIS[d.getUTCMonth()], mc: MOISC[d.getUTCMonth()], a: d.getUTCFullYear(), s: JOURS[d.getUTCDay()] }; };
const periodeTxt = p => { const a = dte(p.debut), b = dte(p.fin); return `du ${a.j}${a.m !== b.m ? ' ' + a.m : ''} au ${b.j} ${b.m} ${b.a}`; };
const numSem = id => (id || '').split('-W')[1]?.replace(/^0/, '') || '?';
const evol = (a, b) => { if (!b) return ''; const p = Math.round((a - b) / b * 100); return `<span class="${p > 0 ? 'haut' : 'bas'}">${p > 0 ? '▲ +' : p < 0 ? '▼ ' : '= '}${p} %</span> vs semaine d'avant (${nf(b)})`; };
const COUL = { rancon: '#ff4d5e', presse: '#ff9a3c', ip: '#4cc9f0' };

/* ------------------------------------------------------------------ carte */
let POINTS_TERRE = null;
function terre() {
  if (POINTS_TERRE) return POINTS_TERRE;
  POINTS_TERRE = [];
  W.rows.forEach((hex, ri) => {
    const lat = W.lat0 - ri * W.step;
    for (let j = 0; j < hex.length; j += 8) {
      const v = parseInt(hex.slice(j, j + 8), 16);
      for (let k = 0; k < 32; k++) if (v & (2 ** (31 - k))) {
        const col = j / 8 * 32 + k; if (col >= W.cols) break;
        POINTS_TERRE.push([-180 + W.step / 2 + col * W.step, lat]);
      }
    }
  });
  return POINTS_TERRE;
}
// Dessine la carte. t (0..1) fait « pousser » les bulles (pour la vidéo).
function dessinerCarte(cv, liste, couleur, opt = {}) {
  const dpr = opt.dpr || window.devicePixelRatio || 1;
  const w = opt.w || cv.clientWidth, h = opt.h || Math.round(w / 2.1);
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  if (opt.w) { cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
  const LATS = W.rows.length * W.step, P = (lon, lat) => [(lon + 180) / 360 * w, (W.lat0 - lat) / LATS * h];
  const r = Math.max(0.8, w / W.cols * 0.27);
  x.fillStyle = opt.terre || '#1c2a3a';
  for (const [lo, la] of terre()) { const [px, py] = P(lo, la); x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
  const max = Math.max(1, ...liste.map(p => p.n)), t = opt.t ?? 1, zones = [];
  const rmax = opt.rmax || w / 22;
  [...liste].reverse().forEach((p, i, arr) => {
    const c = W.c[p.cc]; if (!c) return;
    const rang = arr.length - 1 - i; // 0 = le plus gros
    const tl = Math.min(1, Math.max(0, (t * 1.25) - rang * 0.02));
    if (tl <= 0) return;
    const [px, py] = P(c[0], c[1]);
    const rad = Math.max(3, Math.sqrt(p.n / max) * rmax) * (tl < 1 ? 1 - Math.pow(1 - tl, 3) : 1);
    const g = x.createRadialGradient(px, py, 0, px, py, rad * 1.9);
    g.addColorStop(0, couleur + '55'); g.addColorStop(1, couleur + '00');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad * 1.9, 0, 7); x.fill();
    x.fillStyle = couleur + 'cc'; x.strokeStyle = couleur; x.lineWidth = 1.2;
    x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill(); x.stroke();
    zones.push({ cc: p.cc, n: p.n, px, py, rad });
  });
  if (opt.etiquettes) {
    x.font = `700 ${opt.etiquettes}px Inter, system-ui, sans-serif`; x.textAlign = 'center';
    zones.filter(z => z.rad > opt.etiquettes * 1.1).forEach(z => { x.fillStyle = '#fff'; x.fillText(nf(z.n), z.px, z.py + opt.etiquettes * 0.36); });
  }
  return zones;
}

/* ------------------------------------------------------------------ rendu */
let D = null, calque = 'rancon', zones = [];

function histoire(d) {
  const h = HIST[d.semaine];
  return h && h.texte ? { titre: h.titre || d.histoire.titre, texte: h.texte, auto: false } : d.histoire;
}

function kpis(d) {
  const r = d.rancon || {}, k = d.failles || {}, p = d.presse || {}, ip = d.ip || {};
  const t = [
    { v: r.semaine, l: 'victimes de rançongiciels revendiquées', d: evol(r.semaine, r.semaine_prec), c: COUL.rancon },
    { v: k.semaine, l: 'failles activement exploitées ajoutées par la CISA', d: evol(k.semaine, k.semaine_prec), c: '#ffd166' },
    { v: (p.incomplet ? '≥ ' : '') + nf(p.semaine), l: 'cyberattaques confirmées publiquement', d: `dans ${p.par_pays?.length || 0} pays`, c: COUL.presse },
    { v: ip.fiables, l: 'IP malveillantes signalées aujourd\'hui', d: `${nf(ip.total)} au total dans IPsum`, c: COUL.ip },
  ];
  $('#kpis').innerHTML = t.map(x => `<div class="kpi" style="--c:${x.c}"><div class="v">${typeof x.v === 'number' ? nf(x.v) : esc(x.v ?? '–')}</div><div class="l">${x.l}</div><div class="d">${x.d || '&nbsp;'}</div></div>`).join('');
}

function donneesCalque(d, c) {
  if (c === 'rancon') return { l: d.rancon?.par_pays || [], note: `Pays de l'organisation revendiquée. ${nf(d.rancon?.sans_pays)} victimes sans pays connu ne sont pas sur la carte.` };
  if (c === 'presse') return { l: d.presse?.par_pays || [], note: 'Attaques reconnues publiquement (presse, communiqués), par pays de l\'organisation touchée.' };
  return { l: d.ip?.par_pays || [], note: 'Pays d\'hébergement des IP signalées par au moins 3 listes noires publiques. Souvent des serveurs cloud loués, pas le pays de l\'attaquant.' };
}

function carte() {
  const { l, note } = donneesCalque(D, calque);
  zones = dessinerCarte($('#carte'), l, COUL[calque]);
  $('#classement').innerHTML = l.slice(0, 10).map(p => `<li style="--c:${COUL[calque]}"><span>${esc(pays(p.cc))}</span><b>${nf(p.n)}</b></li>`).join('') || '<li><span>Aucune donnée</span></li>';
  $('#noteCarte').textContent = note;
}

function barres(el, liste, c, avant) {
  const max = Math.max(1, ...liste.map(x => Math.max(x.n, x.prec || 0)));
  el.innerHTML = liste.map(x => `<div class="ligne" style="--c:${c}"><span class="nom" title="${esc(x.nom)}">${esc(x.nom)}${x.tag ? `<span class="tag">${x.tag}</span>` : ''}</span><span class="piste"><span class="rempli" style="width:${x.n / max * 100}%"></span>${avant && x.prec ? `<span class="avant" style="left:${x.prec / max * 100}%" title="semaine d'avant : ${x.prec}"></span>` : ''}</span><span class="n">${nf(x.n)}</span></div>`).join('');
}

function rendre(d) {
  D = d;
  const h = histoire(d), r = d.rancon || {};
  document.title = `${h.titre} · Cyber-attaque en direct`;
  $('#periode').textContent = `Semaine ${numSem(d.semaine)} · ${periodeTxt(d.periode)}`;
  $('#titre').textContent = h.titre;
  kpis(d); carte();
  $('#histoire').innerHTML = h.texte.map(p => `<p>${esc(p)}</p>`).join('');
  $('#histoireAuto').textContent = h.auto ? 'texte généré à partir des chiffres' : '';

  barres($('#groupes'), (r.par_groupe || []).slice(0, 10).map(g => ({ ...g, tag: g.prec === 0 ? 'NOUVEAU' : '' })), COUL.rancon, true);
  const nv = r.nouveaux_groupes || [];
  $('#nouveaux').innerHTML = `${nf(r.nb_groupes)} groupes actifs cette semaine. Le trait blanc = la semaine d'avant.` + (nv.length ? ` <b>${nv.length}</b> n'avaient rien publié la semaine précédente.` : '');
  barres($('#secteurs'), (r.par_secteur || []).filter(x => !['Non précisé', 'Autre'].includes(x.nom)).slice(0, 10), '#b18cff');

  const pj = r.par_jour || [], mx = Math.max(1, ...pj.map(x => x.n));
  $('#jours').innerHTML = pj.map(x => { const t = dte(x.date); return `<div class="jour"><span class="n">${x.n}</span><span class="b" style="height:${x.n / mx * 75}%"></span><span class="j">${t.s} ${t.j}</span></div>`; }).join('');

  const fp = CFG.focusPays || 'FR', fr = r.france || {};
  const frPresse = (d.presse?.liste || []).filter(a => a.pays === fp);
  const rang = (r.par_pays || []).findIndex(p => p.cc === fp) + 1;
  document.querySelector('.france h2').textContent = 'Focus ' + pays(fp);
  $('#france').innerHTML = fp !== 'FR' ? '<p class="note">Le focus détaillé est calculé pour la France (focusPays dans config.js ne change que la carte).</p>' :
    `<div class="gros"><b>${nf(fr.n)}</b><span>organisations françaises revendiquées${rang ? ` (${rang}<sup>e</sup> pays le plus touché)` : ''}<br><span class="petit">${evol(fr.n, fr.prec)}</span></span></div>
     ${fr.secteurs?.length ? `<p class="note">Secteurs : ${fr.secteurs.filter(s => s.nom !== 'Non précisé').map(s => `${esc(s.nom.toLowerCase())} (${s.n})`).join(', ')}</p>` : ''}
     ${frPresse.length ? `<p style="margin:14px 0 4px"><b>Confirmées publiquement :</b></p><ul>${frPresse.map(a => `<li><a href="${esc(a.lien)}" target="_blank" rel="noopener">${esc(a.domaine)}</a>${a.groupe ? ` <span class="petit">revendiquée par ${esc(a.groupe)}</span>` : ''}</li>`).join('')}</ul>` : ''}`;

  const k = d.failles || {};
  $('#editeurs').innerHTML = (k.par_editeur || []).slice(0, 14).map(e => `<span>${esc(e.nom)}<b>${e.n}</b></span>`).join('');
  $('#failles').innerHTML = (k.liste || []).map(v => `<div class="faille"><div class="h"><a class="cve" href="https://nvd.nist.gov/vuln/detail/${esc(v.cve)}" target="_blank" rel="noopener">${esc(v.cve)}</a>${v.rancon ? '<span class="r">RANÇONGICIEL</span>' : `<span class="petit">${dte(v.ajout).j} ${dte(v.ajout).mc}</span>`}</div><div class="p">${esc(v.editeur)} · ${esc(v.produit)}</div><div class="x" title="${esc(v.description)}">${esc(v.nom)}</div></div>`).join('') || '<p class="note">Aucune faille ajoutée cette semaine.</p>';

  const sel = $('#filtrePays'), cur = sel.value;
  sel.innerHTML = '<option value="">tous</option>' + (d.presse?.par_pays || []).map(p => `<option value="${p.cc}">${esc(pays(p.cc))} (${p.n})</option>`).join('');
  sel.value = (d.presse?.par_pays || []).some(p => p.cc === cur) ? cur : '';
  presse();

  const ip = d.ip || {};
  $('#ip').innerHTML = `<p style="margin:0 0 10px"><b style="font-size:28px;color:var(--cyan)">${nf(ip.fiables)}</b> IP signalées par 3 listes noires ou plus, sur ${nf(ip.total)} au total.</p>
    <table class="tableau"><tr><th>IP la plus signalée</th><th>listes</th><th>pays d'hébergement</th></tr>${(ip.pire || []).slice(0, 6).map(i => `<tr><td class="m">${esc(i.ip)}</td><td class="m">${i.listes}</td><td>${esc(pays(i.pays))}</td></tr>`).join('')}</table>`;
  const b = d.botnets;
  $('#botnets').innerHTML = !b ? '<p class="note">Source indisponible cette semaine.</p>' :
    `<p style="margin:0 0 10px"><b style="font-size:28px;color:var(--rouge)">${b.en_ligne}</b> serveur(s) de commande en ligne sur ${b.total} suivis. Ces serveurs pilotent des machines infectées (botnets bancaires type QakBot, Emotet).</p>
    <table class="tableau"><tr><th>IP:port</th><th>malware</th><th>hébergeur</th><th>statut</th></tr>${b.liste.slice(0, 8).map(x => `<tr><td class="m">${esc(x.ip)}:${x.port}</td><td>${esc(x.malware)}</td><td>${esc((x.hebergeur || '').split(/[ -]/)[0])} (${esc(x.pays)})</td><td class="${x.statut === 'online' ? 'on-line' : ''}">${x.statut === 'online' ? 'en ligne' : 'hors ligne'}</td></tr>`).join('')}</table>`
    + (d.threatfox ? `<p class="note">ThreatFox : ${nf(d.threatfox.total)} indicateurs cette semaine. Familles : ${d.threatfox.malwares.slice(0, 6).map(m => esc(m.nom)).join(', ')}.</p>` : '');

  $('#sources').innerHTML = (d.sources || []).map(s => `<li><span class="${s.ok ? 'ok' : 'ko'}">${s.ok ? '●' : '○'}</span> ${esc(s.nom)}${s.ok ? ` · ${nf(s.n)} entrées lues` : ' · indisponible lors de la mise à jour'}</li>`).join('')
    + '<li>Pays des IP : base IPtoASN (domaine public) · Carte : Natural Earth (domaine public)</li>';
  const g = new Date(d.genere_le);
  $('#genere').textContent = `Données générées le ${g.toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })} par scripts/collecter.py.`;
}

function presse() {
  const f = $('#filtrePays').value, l = (D.presse?.liste || []).filter(a => !f || a.pays === f);
  $('#presse').innerHTML = l.map(a => `<div class="article"><div class="h"><a class="dom" href="${esc(a.lien)}" target="_blank" rel="noopener">${esc(a.domaine || 'organisation non précisée')}</a><span class="m">${esc(pays(a.pays))} · ${dte(a.date).j} ${dte(a.date).mc}</span></div>${a.groupe ? `<div class="petit g">revendiquée par ${esc(a.groupe)}</div>` : ''}<p>${esc(a.resume || 'Pas de résumé.')}</p></div>`).join('') || '<p class="note">Aucune attaque confirmée pour ce filtre.</p>';
}

function charger(id) {
  if (STORE[id]) return Promise.resolve(STORE[id]);
  return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = `data/archives/${id}.js`; s.onload = () => ok(STORE[id]); s.onerror = ko; document.head.appendChild(s); });
}

function initPage() {
  const d = STORE.semaine;
  if (!d) { $('#titre').textContent = 'Pas encore de données : lance « python3 scripts/collecter.py ».'; return; }
  const sel = $('#choixSemaine');
  const liste = INDEX.length ? INDEX : [{ semaine: d.semaine, ...d.periode }];
  sel.innerHTML = liste.map(s => `<option value="${s.semaine}">${numSem(s.semaine)} · ${periodeTxt(s)}</option>`).join('');
  sel.value = d.semaine;
  sel.onchange = () => charger(sel.value).then(rendre).catch(() => alert('Semaine introuvable'));
  document.querySelectorAll('#calques button').forEach(b => b.onclick = () => {
    calque = b.dataset.c; document.querySelectorAll('#calques button').forEach(x => x.classList.toggle('on', x === b)); carte();
  });
  $('#filtrePays').onchange = presse;
  const cv = $('#carte'), bulle = $('#bulle');
  cv.onmousemove = e => {
    const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    const z = zones.slice().reverse().find(z => Math.hypot(z.px - mx, z.py - my) <= Math.max(z.rad, 6));
    if (!z) { bulle.hidden = true; return; }
    bulle.hidden = false; bulle.style.left = z.px + 'px'; bulle.style.top = z.py - z.rad + 'px';
    bulle.innerHTML = `<b>${esc(pays(z.cc))}</b> · ${nf(z.n)}`;
  };
  cv.onmouseleave = () => { bulle.hidden = true; };
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(carte, 120); });
  $('#pied').innerHTML = `<span>Cyber-attaque en direct · par <a href="${esc(CFG.authorUrl || '#')}">${esc(CFG.auteur || '')}</a> · mis à jour automatiquement chaque lundi</span><a href="${esc(CFG.sourceUrl || '#')}">Code source et méthode</a>`;
  rendre(d);
}

/* ------------------------------------------------------------------ visuels LinkedIn et vidéo
   ?carte=1 … ?carte=6 : un visuel 1080×1350 (capture d'écran)
   ?film               : les 6 scènes animées à la suite (pour filmer la vidéo) */
const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
function compte(el, v, t) { el.textContent = nf(Math.round(v * ease(t))); }

function scenes(d) {
  const r = d.rancon, k = d.failles, p = d.presse, h = histoire(d), fr = r.france;
  const tete = `<div class="haut"><span class="live"><i></i>EN DIRECT</span><span class="sem">SEMAINE ${numSem(d.semaine)} · ${periodeTxt(d.periode).toUpperCase()}</span></div>`;
  const pied = n => `<div class="bas"><span>Sources : CISA · ransomware.live · abuse.ch</span><b>${n}/6</b></div>`;
  const top5 = r.par_pays.slice(0, 5);
  const grp = r.par_groupe.slice(0, 6);
  const sect = r.par_secteur.filter(s => !['Non précisé', 'Autre'].includes(s.nom)).slice(0, 5);
  const mxp = Math.max(...top5.map(x => x.n)), mxg = Math.max(...grp.map(x => x.n)), mxs = Math.max(...sect.map(x => x.n));
  const ligne = (nom, n, max, c, i) => `<div class="lg apparait" data-i="${i}" style="--c:${c}"><span class="nm">${esc(nom)}</span><span class="piste"><span class="rempli" data-w="${n / max * 100}"></span></span><span class="n" data-v="${n}">0</span></div>`;
  const fx = (k.par_editeur[0] || {});
  const frP = (p.liste || []).filter(a => a.pays === 'FR');
  return [
    { // 1. couverture
      html: `${tete}<div class="corps"><div class="sur">La semaine cyber en vrai</div><div class="geant" data-v="${r.semaine}">0</div>
        <div class="sous">organisations revendiquées par <b>${r.nb_groupes} groupes de rançongiciels</b> en 7 jours.</div>
        <canvas id="sc-carte" style="margin-top:44px"></canvas></div>${pied(1)}`,
      carte: { l: r.par_pays, c: COUL.rancon, w: 936 },
    },
    { // 2. pays
      html: `${tete}<div class="corps"><div class="sur">Où ça frappe</div><h1>Les pays les plus touchés</h1><div class="liste">${top5.map((x, i) => ligne(pays(x.cc), x.n, mxp, x.cc === 'FR' ? COUL.ip : COUL.rancon, i)).join('')}</div>
        <canvas id="sc-carte" style="margin-top:56px"></canvas></div>${pied(2)}`,
      carte: { l: r.par_pays, c: COUL.rancon, w: 936, etiq: 20 },
    },
    { // 3. groupes
      html: `${tete}<div class="corps"><div class="sur">Qui attaque</div><h1>${grp[0] ? `<em>${esc(grp[0].nom)}</em> a publié ${grp[0].n} victimes` : ''}</h1><div class="sous">Les groupes les plus actifs cette semaine :</div>
        <div class="liste">${grp.map((x, i) => ligne(x.nom, x.n, mxg, i ? '#ff9a3c' : COUL.rancon, i)).join('')}</div>
        <div class="cartes3"><div class="c3"><div class="v" data-v="${r.nb_groupes}">0</div><div class="l">groupes actifs en une semaine</div></div><div class="c3" style="--c:#ffd166"><div class="v" data-v="${r.nouveaux_groupes.length}">0</div><div class="l">n'avaient rien publié la semaine d'avant</div></div></div></div>${pied(3)}`,
    },
    { // 4. France
      html: `${tete}<div class="corps"><div class="sur">Focus France</div><div class="geant" style="color:var(--cyan);font-size:200px" data-v="${fr.n}">0</div>
        <div class="sous">organisations françaises revendiquées par des rançongiciels${fr.prec ? `, contre <b>${fr.prec}</b> la semaine d'avant` : ''}.</div>
        ${frP.length ? `<div class="sous" style="margin-top:40px">Attaques <b>confirmées publiquement</b> en France cette semaine :</div>
        <div class="puces">${frP.slice(0, 8).map((a, i) => `<span class="apparait" data-i="${i}">${esc(a.domaine)}</span>`).join('')}</div>` : ''}</div>${pied(4)}`,
    },
    { // 5. failles
      html: `${tete}<div class="corps"><div class="sur">Failles exploitées</div><div class="geant" style="color:var(--jaune)" data-v="${k.semaine}">0</div>
        <div class="sous">failles <b>déjà exploitées par des attaquants</b> ajoutées par la CISA cette semaine${fx.n > 1 ? `, dont <b>${fx.n} chez ${esc(fx.nom)}</b>` : ''}.</div>
        <div style="margin-top:34px">${k.liste.filter((v, i, a) => a.findIndex(z => z.editeur === v.editeur) === i).slice(0, 8).map((v, i) => `<div class="cve apparait" data-i="${i}"><span>${esc(v.cve)}</span><span>${esc(v.editeur)} · ${esc(v.produit)}</span></div>`).join('')}</div></div>${pied(5)}`,
    },
    { // 6. conclusion
      html: `${tete}<div class="corps"><div class="sur">Ce qu'il faut retenir</div><h1>${esc(h.titre)}</h1>
        <div class="cartes3"><div class="c3"><div class="v" data-v="${r.semaine}">0</div><div class="l">victimes revendiquées</div></div><div class="c3" style="--c:var(--jaune)"><div class="v" data-v="${k.semaine}">0</div><div class="l">failles exploitées ajoutées</div></div><div class="c3" style="--c:var(--orange)"><div class="v">${p.incomplet ? '≥' : ''}<span data-v="${p.semaine}">0</span></div><div class="l">attaques confirmées publiquement</div></div><div class="c3" style="--c:var(--cyan)"><div class="v" data-v="${fr.n}">0</div><div class="l">victimes en France</div></div></div>
        <div class="sous" style="margin-top:40px">Tableau de bord mis à jour <b>automatiquement</b> chaque lundi, 100 % données publiques.</div>
        </div><div class="bas"><span style="color:var(--cyan)">${esc((CFG.siteUrl || '').replace(/^https?:\/\//, ''))}</span><b>6/6</b></div>`,
    },
  ];
}

function jouerScene(sc, t) { // t en secondes depuis le début de la scène
  const el = document.querySelector('.scene');
  el.querySelectorAll('[data-v]').forEach(e => compte(e, +e.dataset.v, (t - 0.3) / 1.4));
  el.querySelectorAll('.apparait').forEach(e => { const i = +e.dataset.i || 0, a = ease((t - 0.4 - i * 0.18) / 0.5); e.style.opacity = a; e.style.transform = `translateX(${(1 - a) * -30}px)`; });
  el.querySelectorAll('.lg').forEach(e => { const i = +e.dataset.i || 0, a = ease((t - 0.5 - i * 0.18) / 1.1); const f = e.querySelector('.rempli'); f.style.width = (+f.dataset.w * a) + '%'; compte(e.querySelector('.n'), +e.querySelector('.n').dataset.v, (t - 0.5 - i * 0.18) / 1.1); });
  if (sc.carte) { const cv = el.querySelector('#sc-carte'); dessinerCarte(cv, sc.carte.l, sc.carte.c, { w: sc.carte.w, h: Math.round(sc.carte.w / 2.1), dpr: 2, t: ease((t - 0.6) / 1.8), etiquettes: sc.carte.etiq, terre: '#1f3042', rmax: 46 }); }
}

function modeVisuel(q) {
  const d = STORE.semaine, liste = scenes(d);
  document.body.classList.add('mode-carte');
  const sc = document.createElement('div'); sc.className = 'scene'; document.body.appendChild(sc);
  if (q.has('carte')) {
    const n = Math.min(6, Math.max(1, +q.get('carte') || 1)) - 1;
    sc.innerHTML = liste[n].html; jouerScene(liste[n], 99); document.body.dataset.pret = '1'; return;
  }
  const DUREE = +(q.get('duree') || 6.2), ATT = +(q.get('attente') || 0), t0 = Date.now(); let cur = -1;
  (function boucle() {
    const t = Math.max(0, (Date.now() - t0) / 1000 - ATT), n = Math.min(liste.length - 1, Math.floor(t / DUREE));
    if (n !== cur) { cur = n; sc.innerHTML = liste[n].html; }
    jouerScene(liste[n], t - n * DUREE);
    const ft = t - n * DUREE; sc.style.opacity = n > 0 && ft < 0.25 ? ft / 0.25 : 1;
    requestAnimationFrame(boucle);
  })();
  document.body.dataset.pret = '1';
}

const q = new URLSearchParams(location.search);
if (q.has('carte') || q.has('film')) modeVisuel(q); else initPage();
})();
