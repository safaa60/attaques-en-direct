window.ATTAQUES_DATA = window.ATTAQUES_DATA || {};
window.ATTAQUES_DATA["2026-W50"] = {
 "semaine": "2026-W50",
 "periode": {
  "debut": "2026-12-07",
  "fin": "2026-12-13"
 },
 "genere_le": "2026-12-21T10:57:12+00:00",
 "sources": [
  {
   "nom": "CISA KEV",
   "ok": true,
   "n": 1861,
   "version": "2026.12.18"
  },
  {
   "nom": "ransomware.live",
   "ok": true,
   "n": 2380
  },
  {
   "nom": "ransomware.live (presse)",
   "ok": true,
   "n": 100
  },
  {
   "nom": "abuse.ch Feodo Tracker",
   "ok": true,
   "n": 5
  },
  {
   "nom": "IPsum",
   "ok": true,
   "n": 155242,
   "maj": "Mon, 21 Dec 2026 03:00:05 +0100"
  }
 ],
 "failles": {
  "total_catalogue": 1861,
  "annee": 377,
  "semaine": 12,
  "semaine_prec": 4,
  "rancon": 1,
  "par_editeur": [
   {
    "nom": "Microsoft",
    "n": 3
   },
   {
    "nom": "F5",
    "n": 2
   },
   {
    "nom": "Vite",
    "n": 1
   },
   {
    "nom": "Fortinet",
    "n": 1
   },
   {
    "nom": "JetBrains",
    "n": 1
   },
   {
    "nom": "Palo Alto Networks",
    "n": 1
   },
   {
    "nom": "Linux",
    "n": 1
   },
   {
    "nom": "Meta Platforms",
    "n": 1
   },
   {
    "nom": "Cisco",
    "n": 1
   }
  ],
  "liste": [
   {
    "cve": "CVE-2026-140097",
    "editeur": "Vite",
    "produit": "Vite",
    "nom": "Vite Improper Encoding or Escaping of Output Vulnerability",
    "ajout": "2026-12-11",
    "echeance": "2026-12-14",
    "rancon": false,
    "description": "Vite contains an improper encoding or escaping of output vulnerability that allows an unauthenticated remote attacker to inject code through crafted module identifiers. Successful exploitation can result in arbitrary code execution."
   },
   {
    "cve": "CVE-2026-147577",
    "editeur": "Fortinet",
    "produit": "FortiAnalyzer and FortiManager",
    "nom": "Fortinet FortiAnalyzer and FortiManager Improper Authentication Vulnerability",
    "ajout": "2026-12-10",
    "echeance": "2026-12-13",
    "rancon": false,
    "description": "Fortinet FortiAnalyzer and FortiManager contain an improper authentication vulnerability that allows an unauthenticated attacker to execute administrative commands on the affected device via crafted HTTP or HTTPS requests."
   },
   {
    "cve": "CVE-2026-136858",
    "editeur": "JetBrains",
    "produit": "TeamCity",
    "nom": "JetBrains TeamCity Authorization Bypass Through User-Controlled Key Vulnerability",
    "ajout": "2026-12-10",
    "echeance": "2026-12-13",
    "rancon": false,
    "description": "JetBrains TeamCity On-Premises contains an authorization bypass through user-controlled key vulnerability in build-agent registration that allows an unauthenticated remote attacker to impersonate and take over an authorized build agent. Successful exploitation may allow an attacker to intercept builds, access build secrets, and tamper with build results and artifacts."
   },
   {
    "cve": "CVE-2026-105519",
    "editeur": "Microsoft",
    "produit": "Windows",
    "nom": "Microsoft Windows Improper Resolution of Path Equivalence Vulnerability",
    "ajout": "2026-12-10",
    "echeance": "2026-12-13",
    "rancon": false,
    "description": "Microsoft Windows Internet Information Services (IIS) contains an improper resolution of path equivalence vulnerability that allows an unauthenticated attacker to execute code over a network. Successful exploitation requires an affected application to use ASP.NET Forms authentication and configuration-based access restrictions on a protected endpoint."
   },
   {
    "cve": "CVE-2026-0342",
    "editeur": "Palo Alto Networks",
    "produit": "PAN-OS",
    "nom": "Palo Alto PAN-OS Improper Verification of Cryptographic Signature Vulnerability",
    "ajout": "2026-12-10",
    "echeance": "2026-12-24",
    "rancon": false,
    "description": "Palo Alto Networks PAN-OS contains an improper verification of cryptographic signature vulnerability in SAML authentication that allows an unauthenticated attacker to cause a denial of service or cause the affected firewall to make unauthorized requests to internal services."
   },
   {
    "cve": "CVE-2026-52910",
    "editeur": "Linux",
    "produit": "Kernel",
    "nom": "Linux Kernel BPF Reuseport Race Condition Vulnerability",
    "ajout": "2026-12-09",
    "echeance": "2026-12-12",
    "rancon": false,
    "description": "Linux Kernel contains a race condition in the BPF reuseport mechanism due to improper synchronization when a cBPF program is detached while existing readers may still access it. This condition can result in use-after-free and memory corruption. An attacker with local access may exploit the vulnerability to escalate privileges and potentially obtain root-level execution."
   },
   {
    "cve": "CVE-2026-23871",
    "editeur": "Meta Platforms",
    "produit": "WhatsApp",
    "nom": "Meta Platforms WhatsApp Improper Input Validation Vulnerability",
    "ajout": "2026-12-09",
    "echeance": "2026-12-23",
    "rancon": false,
    "description": "Meta Platforms WhatsApp contains an improper input validation that could have caused a target's device to reveal its IP information to an attacker if an attacker sent media from an attacker-controlled URL when a crafted Click to WhatsApp ad-reply message was rendered and displayed in a message thread."
   },
   {
    "cve": "CVE-2026-145717",
    "editeur": "F5",
    "produit": "BIG-IP APM",
    "nom": "F5 BIG-IP APM Improper Neutralization of Directives in Dynamically Evaluated Code ('Eval Injection') Vulnerability",
    "ajout": "2026-12-09",
    "echeance": "2026-12-12",
    "rancon": false,
    "description": "F5 BIG-IP Access Policy Manager (APM) contains an improper neutralization of directives in dynamically evaluated code vulnerability when APM is provisioned and a Virtual Desktop Infrastructure (VDI) profile is configured. An unauthenticated remote attacker can send crafted requests that cause the Traffic Management Microkernel (TMM) to execute attacker-supplied code."
   },
   {
    "cve": "CVE-2026-144435",
    "editeur": "F5",
    "produit": "AI Guardrails and Red Team",
    "nom": "F5 AI Guardrails and Red Team Server-Side Request Forgery Vulnerability",
    "ajout": "2026-12-09",
    "echeance": "2026-12-23",
    "rancon": false,
    "description": "F5 AI Guardrails and F5 AI Red Team contains a server-side request forgery vulnerability. When configured with the non-default CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL setting enabled, an authenticated attacker with high-level administrative access may cause the affected system to send HTTP requests to services on the local network."
   },
   {
    "cve": "CVE-2026-142748",
    "editeur": "Microsoft",
    "produit": ".NET Framework",
    "nom": "Microsoft .NET Framework Code Injection Vulnerability",
    "ajout": "2026-12-09",
    "echeance": "2026-12-12",
    "rancon": true,
    "description": "Microsoft .NET Framework contains a code injection vulnerability in the ASP.NET dynamic compilation pipeline that allows an unauthenticated attacker to execute arbitrary code via a specially crafted HTTP request path processed by an affected application."
   },
   {
    "cve": "CVE-2026-131530",
    "editeur": "Cisco",
    "produit": "Secure Email Gateway",
    "nom": "Cisco Secure Email Gateway Improper Neutralization of Directives in Dynamically Evaluated Code Vulnerability",
    "ajout": "2026-12-09",
    "echeance": "2026-12-12",
    "rancon": false,
    "description": "Cisco AsyncOS Software for Cisco Secure Email Gateway contains an improper neutralization of directives in dynamically evaluated code vulnerability in the Anti-Spam engine's email-header parsing logic. An unauthenticated remote attacker can send a crafted email containing arbitrary code in certain SMTP headers, which may result in root-level command execution on the underlying operating system."
   },
   {
    "cve": "CVE-2026-145693",
    "editeur": "Microsoft",
    "produit": "Exchange Server",
    "nom": "Microsoft Exchange Server Improper Neutralization of Input During Web Page Generation (Cross-site Scripting) Vulnerability",
    "ajout": "2026-12-07",
    "echeance": "2026-12-10",
    "rancon": false,
    "description": "Microsoft Exchange Server contains an improper neutralization of input during web page generation vulnerability in Outlook on the web. An unauthenticated attacker can send a specially crafted email that, when viewed by a user in OWA, can execute attacker-controlled script in the user's session, allowing the attacker to read or send mail as that user."
   }
  ]
 },
 "rancon": {
  "semaine": 430,
  "semaine_prec": 429,
  "sans_pays": 32,
  "par_jour": [
   {
    "date": "2026-12-07",
    "n": 68
   },
   {
    "date": "2026-12-08",
    "n": 43
   },
   {
    "date": "2026-12-09",
    "n": 99
   },
   {
    "date": "2026-12-10",
    "n": 77
   },
   {
    "date": "2026-12-11",
    "n": 55
   },
   {
    "date": "2026-12-12",
    "n": 52
   },
   {
    "date": "2026-12-13",
    "n": 36
   }
  ],
  "par_pays": [
   {
    "cc": "US",
    "n": 156
   },
   {
    "cc": "GB",
    "n": 63
   },
   {
    "cc": "DE",
    "n": 24
   },
   {
    "cc": "CH",
    "n": 20
   },
   {
    "cc": "CA",
    "n": 18
   },
   {
    "cc": "AU",
    "n": 10
   },
   {
    "cc": "IT",
    "n": 9
   },
   {
    "cc": "AE",
    "n": 8
   },
   {
    "cc": "RU",
    "n": 8
   },
   {
    "cc": "BR",
    "n": 7
   },
   {
    "cc": "IN",
    "n": 6
   },
   {
    "cc": "TR",
    "n": 6
   },
   {
    "cc": "FR",
    "n": 4
   },
   {
    "cc": "MX",
    "n": 4
   },
   {
    "cc": "TH",
    "n": 4
   },
   {
    "cc": "JP",
    "n": 3
   },
   {
    "cc": "CN",
    "n": 3
   },
   {
    "cc": "PH",
    "n": 3
   },
   {
    "cc": "SG",
    "n": 3
   },
   {
    "cc": "VN",
    "n": 3
   },
   {
    "cc": "NL",
    "n": 3
   },
   {
    "cc": "KR",
    "n": 3
   },
   {
    "cc": "ZA",
    "n": 2
   },
   {
    "cc": "FI",
    "n": 2
   },
   {
    "cc": "MY",
    "n": 2
   },
   {
    "cc": "TW",
    "n": 2
   },
   {
    "cc": "NO",
    "n": 2
   },
   {
    "cc": "KE",
    "n": 2
   },
   {
    "cc": "LU",
    "n": 1
   },
   {
    "cc": "BB",
    "n": 1
   },
   {
    "cc": "IE",
    "n": 1
   },
   {
    "cc": "PA",
    "n": 1
   },
   {
    "cc": "EC",
    "n": 1
   },
   {
    "cc": "AT",
    "n": 1
   },
   {
    "cc": "SA",
    "n": 1
   },
   {
    "cc": "CD",
    "n": 1
   },
   {
    "cc": "HN",
    "n": 1
   },
   {
    "cc": "DO",
    "n": 1
   },
   {
    "cc": "CZ",
    "n": 1
   },
   {
    "cc": "ID",
    "n": 1
   },
   {
    "cc": "CO",
    "n": 1
   },
   {
    "cc": "BD",
    "n": 1
   },
   {
    "cc": "IR",
    "n": 1
   },
   {
    "cc": "ES",
    "n": 1
   },
   {
    "cc": "IL",
    "n": 1
   },
   {
    "cc": "RO",
    "n": 1
   }
  ],
  "par_groupe": [
   {
    "nom": "N0n",
    "n": 70,
    "prec": 58
   },
   {
    "nom": "thegentlemen",
    "n": 44,
    "prec": 71
   },
   {
    "nom": "BrainCipher",
    "n": 23,
    "prec": 0
   },
   {
    "nom": "qilin",
    "n": 22,
    "prec": 40
   },
   {
    "nom": "2027 Dataleaks",
    "n": 22,
    "prec": 8
   },
   {
    "nom": "Orova",
    "n": 15,
    "prec": 0
   },
   {
    "nom": "Shard",
    "n": 13,
    "prec": 0
   },
   {
    "nom": "ven0m",
    "n": 13,
    "prec": 0
   },
   {
    "nom": "rhysida",
    "n": 12,
    "prec": 1
   },
   {
    "nom": "Booba Project",
    "n": 12,
    "prec": 13
   },
   {
    "nom": "SilentVault",
    "n": 11,
    "prec": 0
   },
   {
    "nom": "incransom",
    "n": 10,
    "prec": 19
   },
   {
    "nom": "pear",
    "n": 9,
    "prec": 5
   },
   {
    "nom": "safepay",
    "n": 9,
    "prec": 0
   },
   {
    "nom": "Gorgona",
    "n": 8,
    "prec": 0
   }
  ],
  "nb_groupes": 62,
  "nouveaux_groupes": [
   "AiLock",
   "BrainCipher",
   "Gorgona",
   "Onslaught",
   "Orova",
   "Shard",
   "SilentVault",
   "Syntax",
   "TheCabal",
   "azur",
   "blacknevas",
   "genesis",
   "iah6477",
   "insomnia",
   "metaencryptor",
   "morpheus",
   "payload",
   "safepay",
   "ven0m"
  ],
  "par_secteur": [
   {
    "nom": "Commerce",
    "n": 78
   },
   {
    "nom": "Santé",
    "n": 56
   },
   {
    "nom": "Services aux entreprises",
    "n": 52
   },
   {
    "nom": "Industrie",
    "n": 48
   },
   {
    "nom": "Tech & informatique",
    "n": 40
   },
   {
    "nom": "Non précisé",
    "n": 37
   },
   {
    "nom": "Autre",
    "n": 29
   },
   {
    "nom": "Finance & assurance",
    "n": 22
   },
   {
    "nom": "Administrations & défense",
    "n": 16
   },
   {
    "nom": "Transport",
    "n": 14
   },
   {
    "nom": "Éducation",
    "n": 12
   },
   {
    "nom": "Agriculture & agroalimentaire",
    "n": 11
   }
  ],
  "france": {
   "n": 4,
   "prec": 11,
   "secteurs": [
    {
     "nom": "Santé",
     "n": 2
    },
    {
     "nom": "Industrie",
     "n": 1
    },
    {
     "nom": "Commerce",
     "n": 1
    }
   ],
   "groupes": [
    {
     "nom": "Alduin",
     "n": 2
    },
    {
     "nom": "Scarlettgroup",
     "n": 1
    },
    {
     "nom": "2027 Dataleaks",
     "n": 1
    }
   ]
  }
 },
 "presse": {
  "semaine": 0,
  "incomplet": true,
  "depuis": "2026-12-16",
  "par_pays": [],
  "liste": []
 },
 "botnets": {
  "total": 5,
  "en_ligne": 1,
  "malwares": [
   {
    "nom": "QakBot",
    "n": 4
   },
   {
    "nom": "Emotet",
    "n": 1
   }
  ],
  "liste": [
   {
    "ip": "162.243.103.246",
    "port": 8080,
    "pays": "US",
    "malware": "Emotet",
    "hebergeur": "DIGITALOCEAN-ASN",
    "statut": "offline",
    "vu": "2026-03-07"
   },
   {
    "ip": "50.16.16.211",
    "port": 443,
    "pays": "US",
    "malware": "QakBot",
    "hebergeur": "AMAZON-AES",
    "statut": "online",
    "vu": "2026-03-12"
   },
   {
    "ip": "34.204.119.63",
    "port": 443,
    "pays": "US",
    "malware": "QakBot",
    "hebergeur": "AMAZON-AES",
    "statut": "offline",
    "vu": "2026-03-01"
   },
   {
    "ip": "178.62.3.223",
    "port": 443,
    "pays": "GB",
    "malware": "QakBot",
    "hebergeur": "DIGITALOCEAN-ASN - DigitalOcean, LLC",
    "statut": "offline",
    "vu": "2026-02-18"
   },
   {
    "ip": "27.133.154.218",
    "port": 443,
    "pays": "JP",
    "malware": "QakBot",
    "hebergeur": "SAKURA-B SAKURA Internet Inc.",
    "statut": "offline",
    "vu": "2026-03-05"
   }
  ]
 },
 "ip": {
  "total": 155242,
  "fiables": 19439,
  "par_pays": [
   {
    "cc": "US",
    "n": 8399
   },
   {
    "cc": "CN",
    "n": 2208
   },
   {
    "cc": "GB",
    "n": 1366
   },
   {
    "cc": "HK",
    "n": 825
   },
   {
    "cc": "FR",
    "n": 638
   },
   {
    "cc": "KR",
    "n": 472
   },
   {
    "cc": "IN",
    "n": 427
   },
   {
    "cc": "SG",
    "n": 404
   },
   {
    "cc": "BR",
    "n": 294
   },
   {
    "cc": "RU",
    "n": 281
   },
   {
    "cc": "NL",
    "n": 240
   },
   {
    "cc": "PT",
    "n": 231
   },
   {
    "cc": "VN",
    "n": 214
   },
   {
    "cc": "DE",
    "n": 199
   },
   {
    "cc": "TW",
    "n": 151
   },
   {
    "cc": "SE",
    "n": 134
   },
   {
    "cc": "MY",
    "n": 129
   },
   {
    "cc": "UA",
    "n": 121
   },
   {
    "cc": "ID",
    "n": 120
   },
   {
    "cc": "GE",
    "n": 114
   },
   {
    "cc": "PK",
    "n": 74
   },
   {
    "cc": "SC",
    "n": 73
   },
   {
    "cc": "AU",
    "n": 62
   },
   {
    "cc": "BD",
    "n": 60
   },
   {
    "cc": "MX",
    "n": 56
   },
   {
    "cc": "TH",
    "n": 55
   },
   {
    "cc": "AR",
    "n": 54
   },
   {
    "cc": "IE",
    "n": 53
   },
   {
    "cc": "IR",
    "n": 48
   },
   {
    "cc": "JP",
    "n": 47
   },
   {
    "cc": "IT",
    "n": 47
   },
   {
    "cc": "IQ",
    "n": 42
   },
   {
    "cc": "CA",
    "n": 39
   },
   {
    "cc": "CO",
    "n": 39
   },
   {
    "cc": "RO",
    "n": 39
   },
   {
    "cc": "BG",
    "n": 37
   },
   {
    "cc": "TR",
    "n": 37
   },
   {
    "cc": "KZ",
    "n": 36
   },
   {
    "cc": "IL",
    "n": 33
   },
   {
    "cc": "ES",
    "n": 32
   }
  ],
  "pire": [
   {
    "ip": "35.210.93.49",
    "listes": 9,
    "pays": "US"
   },
   {
    "ip": "66.132.172.140",
    "listes": 9,
    "pays": "US"
   },
   {
    "ip": "66.132.172.186",
    "listes": 9,
    "pays": "US"
   },
   {
    "ip": "85.217.140.36",
    "listes": 9,
    "pays": "NL"
   },
   {
    "ip": "85.217.149.36",
    "listes": 9,
    "pays": "NL"
   },
   {
    "ip": "85.217.149.61",
    "listes": 9,
    "pays": "NL"
   },
   {
    "ip": "125.134.167.124",
    "listes": 9,
    "pays": "KR"
   },
   {
    "ip": "151.243.11.39",
    "listes": 9,
    "pays": "UA"
   },
   {
    "ip": "151.243.11.40",
    "listes": 9,
    "pays": "UA"
   },
   {
    "ip": "193.47.62.149",
    "listes": 9,
    "pays": "GB"
   }
  ]
 },
 "threatfox": null,
 "histoire": {
  "titre": "430 victimes de rançongiciels revendiquées en 7 jours",
  "texte": [
   "Entre le 7 décembre et le 13 décembre, 62 groupes de rançongiciels ont publié 430 nouvelles victimes sur leurs sites de fuite (+0 % par rapport à la semaine d'avant). Le plus actif, N0n, en revendique 70 à lui seul (16 %).",
   "Les États-Unis restent la cible n°1 avec 156 victimes, et la France arrive 13e avec 4 organisations touchées. En France, les secteurs touchés : santé, industrie, commerce.",
   "Secteurs les plus visés : commerce (78) et santé (56).",
   "Côté failles, la CISA a ajouté 12 vulnérabilités activement exploitées à son catalogue (377 depuis janvier). Microsoft en concentre 3, et 1 sont déjà utilisées par des rançongiciels."
  ],
  "auto": true
 }
};
