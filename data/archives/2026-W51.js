window.ATTAQUES_DATA = window.ATTAQUES_DATA || {};
window.ATTAQUES_DATA["2026-W51"] = {
 "semaine": "2026-W51",
 "periode": {
  "debut": "2026-12-14",
  "fin": "2026-12-20"
 },
 "genere_le": "2026-12-21T10:57:36+00:00",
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
  "semaine": 37,
  "semaine_prec": 12,
  "rancon": 0,
  "par_editeur": [
   {
    "nom": "Mitel",
    "n": 8
   },
   {
    "nom": "Liferay",
    "n": 3
   },
   {
    "nom": "Acronis",
    "n": 2
   },
   {
    "nom": "Veeam",
    "n": 2
   },
   {
    "nom": "Apache",
    "n": 2
   },
   {
    "nom": "Apple",
    "n": 2
   },
   {
    "nom": "Drupal",
    "n": 1
   },
   {
    "nom": "Barracuda Networks",
    "n": 1
   },
   {
    "nom": "Ping Identity",
    "n": 1
   },
   {
    "nom": "Claris",
    "n": 1
   },
   {
    "nom": "F5",
    "n": 1
   },
   {
    "nom": "Microsoft",
    "n": 1
   },
   {
    "nom": "Fortinet",
    "n": 1
   },
   {
    "nom": "Cisco",
    "n": 1
   },
   {
    "nom": "SAP",
    "n": 1
   },
   {
    "nom": "Adobe",
    "n": 1
   },
   {
    "nom": "ADOdb",
    "n": 1
   },
   {
    "nom": "Grafana",
    "n": 1
   },
   {
    "nom": "Vercel",
    "n": 1
   },
   {
    "nom": "Argo Project",
    "n": 1
   },
   {
    "nom": "Google",
    "n": 1
   },
   {
    "nom": "Zyxel",
    "n": 1
   },
   {
    "nom": "ONLYOFFICE",
    "n": 1
   },
   {
    "nom": "Broadcom",
    "n": 1
   }
  ],
  "liste": [
   {
    "cve": "CVE-2026-155117",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab Untrusted Search Path Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains an untrusted search path vulnerability in the NuPoint Unified Messaging (NPM) component that could allow an authenticated local attacker to execute arbitrary commands with elevated privileges due to improper validation of externally supplied configuration files."
   },
   {
    "cve": "CVE-2026-155112",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab OS Command Injection Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains an OS command injection vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an authenticated attacker to execute arbitrary commands within the context of the system due to insufficient parameter sanitization. Successful exploitation could allow the attacker to achieve remote code execution, impacting the confidentiality, integrity, and availability of the system."
   },
   {
    "cve": "CVE-2026-155111",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab Initialization of a Resource with an Insecure Default Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains an initialization of a resource with an insecure default vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an unauthenticated attacker to execute pre-staged malicious content due to an insecure web server configuration. Successful exploitation could allow arbitrary code execution in the context of the web server, potentially resulting in access to sensitive information, modification of system configuration and application data, and disruption of services."
   },
   {
    "cve": "CVE-2026-152079",
    "editeur": "Acronis",
    "produit": "Acronis Backup",
    "nom": "Acronis Backup OS Command Injection Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2027-01-01",
    "rancon": false,
    "description": "Acronis Backup plugin for cPanel & WHM contains an OS command injection vulnerability that allows for local privilege escalation."
   },
   {
    "cve": "CVE-2026-152070",
    "editeur": "Acronis",
    "produit": "Acronis Backup",
    "nom": "Acronis Backup Improper Authorization Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2027-01-01",
    "rancon": false,
    "description": "Acronis Backup plugin for cPanel & WHM contains an improper authorization vulnerability in the system log collectioon that allows for local privilege escalation."
   },
   {
    "cve": "CVE-2026-146888",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab OS Command Injection Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains an OS command injection vulnerability that could allow an unauthenticated remote attacker to execute arbitrary commands on the affected system due to insufficient validation of attacker-controlled input."
   },
   {
    "cve": "CVE-2026-146879",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab Use of Hard-coded Credentials Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains a use of hard-coded credentials vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an unauthenticated remote attacker to gain unauthorized access to conferencing functionality due to embedded service account credentials. Successful exploitation could allow an attacker to create and schedule conferences, resulting in unauthorized use of conferencing resources and access to conference metadata."
   },
   {
    "cve": "CVE-2026-146868",
    "editeur": "Mitel",
    "produit": "MiCollab and MiVoice",
    "nom": "Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) contain an unrestricted upload of file with dangerous type vulnerability in the MiCollab Client Service component that could allow an authenticated remote attacker to upload a specially crafted file due to insufficient validation of uploaded content. Successful exploitation could allow arbitrary code execution in the context of the web server, potentially resulting in unauthorized access to sensitive information, modification of system configuration and application data, and disruption of services."
   },
   {
    "cve": "CVE-2026-146859",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab OS Command Injection Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains an OS command injection vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an authenticated remote attacker with administrative privileges to execute arbitrary commands within the context of the system due to improper handling of user-controlled input. Successful exploitation could allow remote code execution, potentially impacting the confidentiality, integrity, and availability of the system."
   },
   {
    "cve": "CVE-2026-146857",
    "editeur": "Mitel",
    "produit": "MiCollab",
    "nom": "Mitel MiCollab SQL Injection Vulnerability",
    "ajout": "2026-12-18",
    "echeance": "2026-12-21",
    "rancon": false,
    "description": "Mitel MiCollab contains a SQL injection vulnerability in the Audio, Web and Video Conferencing (AWV) component that could allow an authenticated remote attacker with administrative privileges to conduct a SQL injection attack due to insufficient input validation. Successful exploitation could allow an attacker to execute arbitrary operating system commands, potentially impacting the confidentiality, integrity, and availability of the system."
   },
   {
    "cve": "CVE-2026-154269",
    "editeur": "Drupal",
    "produit": "Core",
    "nom": "Drupal Core Missing Authorization Vulnerability",
    "ajout": "2026-12-17",
    "echeance": "2026-12-20",
    "rancon": false,
    "description": "Drupal Core contains a missing authorization vulnerability in the JSON:API component that does not sufficiently enforce access restrictions on certain data and values. An unauthenticated remote attacker could exploit this vulnerability to access and disclose information that should otherwise be restricted."
   },
   {
    "cve": "CVE-2026-151754",
    "editeur": "Barracuda Networks",
    "produit": "Email Security Gateway (ESG)",
    "nom": "Barracuda Email Security Gateway OS Command Injection Vulnerability",
    "ajout": "2026-12-17",
    "echeance": "2026-12-20",
    "rancon": false,
    "description": "Barracuda Email Security Gateway (ESG) contains an OS command injection vulnerability that allows an unauthenticated remote attacker with access to the web interface to execute arbitrary operating system commands. Successful exploitation may result in root-level access to the appliance."
   },
   {
    "cve": "CVE-2026-133146",
    "editeur": "Ping Identity",
    "produit": "PingAM",
    "nom": "Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability",
    "ajout": "2026-12-17",
    "echeance": "2026-12-20",
    "rancon": false,
    "description": "Ping Identity PingAM contains an incomplete list of disallowed inputs vulnerability that could allow an attacker to register a username matching a reserved identity and gain temporary, unintended elevated access. The issue affects default, unhardened self-hosted deployments when self-service registration is exposed in the top-level realm, including certain deployments using PingIDM or ForgeOps."
   },
   {
    "cve": "CVE-2026-86934",
    "editeur": "Claris",
    "produit": "FileMaker Server",
    "nom": "Claris FileMaker Server Authorization Bypass Through User-Controlled Key Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Claris FileMaker Server contains an authorization bypass vulnerability that could allow a request containing an extended privilege header to bypass the disabled Custom Web Publishing with XML setting and access the XML Web Publishing interface."
   },
   {
    "cve": "CVE-2026-58073",
    "editeur": "Veeam",
    "produit": "Service Provider Console",
    "nom": "Veeam Service Provider Console Authentication Bypass Using an Alternate Path or Channel Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Veeam Service Provider Console contains an authentication bypass using an alternate path or channel vulnerability that could allow an unauthenticated attacker to impersonate a managed agent and obtain that agent’s credentials."
   },
   {
    "cve": "CVE-2026-58072",
    "editeur": "Veeam",
    "produit": "Service Provider Console",
    "nom": "Veeam Service Provider Console Path Traversal Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Veeam Service Provider Console contains a path traversal vulnerability that could allow an attacker to write arbitrary files to the management server, potentially resulting in remote code execution."
   },
   {
    "cve": "CVE-2026-41225",
    "editeur": "F5",
    "produit": "BIG-IP",
    "nom": "F5 BIG-IP Incorrect Use of Privileged APIs Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "F5 BIG-IP contains an incorrect use of privileged APIs vulnerability in iControl REST that could allow a highly privileged, authenticated attacker with at least the Manager role to create configuration objects that run arbitrary commands."
   },
   {
    "cve": "CVE-2026-145705",
    "editeur": "Microsoft",
    "produit": "Windows",
    "nom": "Microsoft Windows Out-of-bounds Read Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Microsoft Windows contains an out-of-bounds read vulnerability in HTTP.sys that allows an unauthenticated remote attacker to disclose sensitive memory by sending crafted HTTP requests."
   },
   {
    "cve": "CVE-2026-142383",
    "editeur": "Fortinet",
    "produit": "FortiWeb",
    "nom": "Fortinet FortiWeb Path Traversal Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Fortinet FortiWeb contains a path traversal vulnerability in the GUI that may allow an unauthenticated remote attacker to bypass authentication and execute requests as an administrator."
   },
   {
    "cve": "CVE-2026-131524",
    "editeur": "Cisco",
    "produit": "Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software",
    "nom": "Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software Heap-based Buffer Overflow Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Cisco Secure Firewall ASA Software and Secure Firewall FTD Software contain a heap-based buffer overflow vulnerability that could allow an unauthenticated, remote attacker to execute arbitrary code on an affected device."
   },
   {
    "cve": "CVE-2026-120017",
    "editeur": "SAP",
    "produit": "NetWeaver AS ABAP and ABAP Platform",
    "nom": "SAP NetWeaver AS ABAP and ABAP Platform Improper Verification of Cryptographic Signature Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "SAP NetWeaver AS ABAP and ABAP Platform contain an improper verification of cryptographic signature vulnerability that, under certain configurations, could allow an unauthenticated attacker to bypass authentication and impersonate users, including privileged accounts. Successful exploitation could result in full system compromise, potentially affecting connected systems."
   },
   {
    "cve": "CVE-2025-54249",
    "editeur": "Adobe",
    "produit": "Experience Manager",
    "nom": "Adobe Experience Manager Server-Side Request Forgery Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-30",
    "rancon": false,
    "description": "Adobe Experience Manager contains a server-side request forgery vulnerability that could allow a low-privileged attacker to manipulate server-side requests, bypass security controls, and obtain unauthorized read access"
   },
   {
    "cve": "CVE-2025-46337",
    "editeur": "ADOdb",
    "produit": "ADOdb",
    "nom": "ADOdb SQL Injection Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "ADOdb contains an SQL injection vulnerability that could allow an attacker to execute arbitrary SQL statements when an application connects to a PostgreSQL database and passes user-supplied data to the affected pg_insert_id() method."
   },
   {
    "cve": "CVE-2025-4576",
    "editeur": "Liferay",
    "produit": "Portal and DXP",
    "nom": "Liferay Portal and DXP Cross-Site Scripting Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Liferay Portal and Liferay DXP contain a reflected cross-site scripting vulnerability in the blogs component that could allow an unauthenticated remote attacker to inject JavaScript into a blog entry’s cover image caption. The script could execute in a user’s browser."
   },
   {
    "cve": "CVE-2025-4388",
    "editeur": "Liferay",
    "produit": "Portal and DXP",
    "nom": "Liferay Portal and DXP Cross-Site Scripting Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Liferay Portal and Liferay DXP contain a reflected cross-site scripting vulnerability in the Marketplace App Manager component that could allow an unauthenticated remote attacker to inject JavaScript that executes in a user’s browser."
   },
   {
    "cve": "CVE-2025-4123",
    "editeur": "Grafana",
    "produit": "Grafana",
    "nom": "Grafana Cross-Site Scripting and Open Redirect Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-30",
    "rancon": false,
    "description": "Grafana contains a cross-site scripting involving client-side path traversal and an open redirect vulnerability where an attacker could redirect a user to a site hosting a malicious frontend plugin, resulting in arbitrary JavaScript execution in the user’s browser. If the Grafana Image Renderer plugin is installed, the open redirect could also enable server-side request forgery and unauthorized reading of resources."
   },
   {
    "cve": "CVE-2025-29927",
    "editeur": "Vercel",
    "produit": "Next.js",
    "nom": "Vercel Next.js Improper Authorization Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "\"Vercel Next.js contains an improper authorization vulnerability that could allow an attacker to bypass authorization checks when an application relies on Next.js middleware to enforce them. This could allow unauthorized access to protected application resources."
   },
   {
    "cve": "CVE-2024-38474",
    "editeur": "Apache",
    "produit": "HTTP Server",
    "nom": "Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Apache HTTP Server contains an improper encoding or escaping of output vulnerability in mod_rewrite that could allow an attacker to execute scripts in directories permitted by the server configuration but not directly reachable by a URL, or disclose the source of scripts intended to execute as CGI. Exploitability depends on the server’s rewrite rules and configuration."
   },
   {
    "cve": "CVE-2024-37152",
    "editeur": "Argo Project",
    "produit": "Argo CD",
    "nom": "Argo Project Argo CD Improper Authentication Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Argo CD contains an improper authentication vulnerability that could allow an unauthenticated attacker to access settings through the /api/v1/settings endpoint. The affected response hides other sensitive settings but exposes the passwordPattern setting."
   },
   {
    "cve": "CVE-2024-3157",
    "editeur": "Google",
    "produit": "Chromium",
    "nom": "Google Chromium Out-of-Bounds Write Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-30",
    "rancon": false,
    "description": "Google Chromium contains an out-of-bounds write vulnerability in the Compositing component that may allow a remote attacker who has compromised the GPU process to potentially perform a sandbox escape via specific UI gestures. This vulnerability could affect multiple web browsers that utilize Chromium, including, but not limited to, Google Chrome, Microsoft Edge, and Opera."
   },
   {
    "cve": "CVE-2024-25608",
    "editeur": "Liferay",
    "produit": "Portal and DXP",
    "nom": "Liferay Portal and DXP Open Redirect Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-30",
    "rancon": false,
    "description": "Liferay Portal and Liferay DXP contain an open redirect vulnerability that could allow a remote attacker to bypass redirect validation and send users to an arbitrary external URL."
   },
   {
    "cve": "CVE-2023-45648",
    "editeur": "Apache",
    "produit": "Tomcat",
    "nom": "Apache Tomcat Improper Input Validation Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Apache Tomcat contains an improper input validation vulnerability in the parsing of HTTP trailer headers. An unauthenticated remote attacker can submit a specially crafted invalid trailer header that may cause Tomcat to treat a single request as multiple requests, potentially enabling HTTP request smuggling when Tomcat is deployed behind a reverse proxy."
   },
   {
    "cve": "CVE-2022-32793",
    "editeur": "Apple",
    "produit": "Multiple Products",
    "nom": "Apple Multiple Products Out-of-Bounds Write Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Apple iOS, iPadOS, macOS, tvOS, and watchOS contain an out-of-bounds write vulnerability in the GPU Drivers component that may allow an application to disclose kernel memory."
   },
   {
    "cve": "CVE-2022-26771",
    "editeur": "Apple",
    "produit": "Multiple Products",
    "nom": "Apple Multiple Products Out-of-Bounds Write Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Apple iOS, iPadOS, watchOS, and tvOS contain a memory corruption vulnerability that could allow a malicious application to execute arbitrary code with kernel privileges. Apple identifies the affected component as IOSurfaceAccelerator."
   },
   {
    "cve": "CVE-2022-0342",
    "editeur": "Zyxel",
    "produit": "Multiple Firewalls",
    "nom": "Zyxel Multiple Firewalls Improper Authentication Vulnerability",
    "ajout": "2026-12-16",
    "echeance": "2026-12-19",
    "rancon": false,
    "description": "Zyxel USG/ZyWALL, USG FLEX, ATP, VPN, and NSG series firewalls contain an improper authentication vulnerability in the CGI program due to a lack of a proper access control mechanism. An unauthenticated remote attacker could exploit this vulnerability to bypass web authentication and obtain administrative access to an affected device."
   },
   {
    "cve": "CVE-2026-142119",
    "editeur": "ONLYOFFICE",
    "produit": "Workspace",
    "nom": "ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability",
    "ajout": "2026-12-15",
    "echeance": "2026-12-18",
    "rancon": false,
    "description": "ONLYOFFICE Workspace contains an insufficient verification of data authenticity vulnerability in Linux deployments running on Mono. The affected authentication page does not validate the integrity of ViewState data, allowing an unauthenticated remote attacker to execute arbitrary commands with the privileges of the ONLYOFFICE service account."
   },
   {
    "cve": "CVE-2026-123903",
    "editeur": "Broadcom",
    "produit": "VMware vCenter Server",
    "nom": "Broadcom VMware vCenter Server Improper Authentication Vulnerability",
    "ajout": "2026-12-15",
    "echeance": "2026-12-18",
    "rancon": false,
    "description": "Broadcom VMware vCenter Server contains an improper authentication vulnerability in VMware Directory Service (vmdir). An unauthenticated remote attacker with network access to the affected service can bypass authentication and perform unauthorized privileged directory operations, potentially allowing administrator account creation and access to sensitive vCenter SSO information."
   }
  ]
 },
 "rancon": {
  "semaine": 456,
  "semaine_prec": 430,
  "sans_pays": 59,
  "par_jour": [
   {
    "date": "2026-12-14",
    "n": 59
   },
   {
    "date": "2026-12-15",
    "n": 60
   },
   {
    "date": "2026-12-16",
    "n": 158
   },
   {
    "date": "2026-12-17",
    "n": 96
   },
   {
    "date": "2026-12-18",
    "n": 37
   },
   {
    "date": "2026-12-19",
    "n": 27
   },
   {
    "date": "2026-12-20",
    "n": 19
   }
  ],
  "par_pays": [
   {
    "cc": "US",
    "n": 188
   },
   {
    "cc": "GB",
    "n": 27
   },
   {
    "cc": "CH",
    "n": 16
   },
   {
    "cc": "CA",
    "n": 15
   },
   {
    "cc": "FR",
    "n": 13
   },
   {
    "cc": "BR",
    "n": 13
   },
   {
    "cc": "AU",
    "n": 9
   },
   {
    "cc": "IT",
    "n": 9
   },
   {
    "cc": "AE",
    "n": 9
   },
   {
    "cc": "ES",
    "n": 8
   },
   {
    "cc": "DE",
    "n": 8
   },
   {
    "cc": "KR",
    "n": 7
   },
   {
    "cc": "MX",
    "n": 6
   },
   {
    "cc": "PH",
    "n": 5
   },
   {
    "cc": "IN",
    "n": 5
   },
   {
    "cc": "RU",
    "n": 5
   },
   {
    "cc": "JP",
    "n": 4
   },
   {
    "cc": "IL",
    "n": 4
   },
   {
    "cc": "TR",
    "n": 3
   },
   {
    "cc": "TW",
    "n": 3
   },
   {
    "cc": "SG",
    "n": 3
   },
   {
    "cc": "FI",
    "n": 3
   },
   {
    "cc": "DK",
    "n": 3
   },
   {
    "cc": "SA",
    "n": 3
   },
   {
    "cc": "PL",
    "n": 2
   },
   {
    "cc": "NZ",
    "n": 2
   },
   {
    "cc": "GR",
    "n": 2
   },
   {
    "cc": "SE",
    "n": 2
   },
   {
    "cc": "PT",
    "n": 2
   },
   {
    "cc": "JO",
    "n": 2
   },
   {
    "cc": "NL",
    "n": 2
   },
   {
    "cc": "AT",
    "n": 1
   },
   {
    "cc": "BE",
    "n": 1
   },
   {
    "cc": "CY",
    "n": 1
   },
   {
    "cc": "CO",
    "n": 1
   },
   {
    "cc": "KW",
    "n": 1
   },
   {
    "cc": "AD",
    "n": 1
   },
   {
    "cc": "CL",
    "n": 1
   },
   {
    "cc": "TH",
    "n": 1
   },
   {
    "cc": "CU",
    "n": 1
   },
   {
    "cc": "RW",
    "n": 1
   },
   {
    "cc": "MA",
    "n": 1
   },
   {
    "cc": "ID",
    "n": 1
   },
   {
    "cc": "BH",
    "n": 1
   },
   {
    "cc": "IE",
    "n": 1
   }
  ],
  "par_groupe": [
   {
    "nom": "2027 Dataleaks",
    "n": 86,
    "prec": 22
   },
   {
    "nom": "N0n",
    "n": 48,
    "prec": 70
   },
   {
    "nom": "thegentlemen",
    "n": 31,
    "prec": 44
   },
   {
    "nom": "BrainCipher",
    "n": 22,
    "prec": 23
   },
   {
    "nom": "medusalocker",
    "n": 16,
    "prec": 0
   },
   {
    "nom": "Memory Hole",
    "n": 14,
    "prec": 0
   },
   {
    "nom": "qilin",
    "n": 14,
    "prec": 22
   },
   {
    "nom": "Sanguis",
    "n": 14,
    "prec": 0
   },
   {
    "nom": "rhysida",
    "n": 13,
    "prec": 12
   },
   {
    "nom": "Tempest",
    "n": 12,
    "prec": 0
   },
   {
    "nom": "ven0m",
    "n": 12,
    "prec": 13
   },
   {
    "nom": "metaencryptor",
    "n": 12,
    "prec": 4
   },
   {
    "nom": "emperador",
    "n": 10,
    "prec": 4
   },
   {
    "nom": "genesis",
    "n": 10,
    "prec": 2
   },
   {
    "nom": "Vortex",
    "n": 9,
    "prec": 8
   }
  ],
  "nb_groupes": 63,
  "nouveaux_groupes": [
   "BYOD",
   "Climax Inc",
   "EndZone",
   "Handsome Boy Hacking Club",
   "Memory Hole",
   "Panzer",
   "RunSomeWares",
   "Sanguis",
   "Shiba",
   "Sub-Rosa",
   "TakeOver",
   "Tempest",
   "kazu",
   "medusalocker",
   "netrunner",
   "nightspire",
   "osiris"
  ],
  "par_secteur": [
   {
    "nom": "Services aux entreprises",
    "n": 75
   },
   {
    "nom": "Non précisé",
    "n": 66
   },
   {
    "nom": "Santé",
    "n": 55
   },
   {
    "nom": "Tech & informatique",
    "n": 53
   },
   {
    "nom": "Commerce",
    "n": 38
   },
   {
    "nom": "Industrie",
    "n": 36
   },
   {
    "nom": "Finance & assurance",
    "n": 34
   },
   {
    "nom": "Autre",
    "n": 26
   },
   {
    "nom": "Administrations & défense",
    "n": 17
   },
   {
    "nom": "Énergie",
    "n": 14
   },
   {
    "nom": "Transport",
    "n": 12
   },
   {
    "nom": "Éducation",
    "n": 11
   }
  ],
  "france": {
   "n": 13,
   "prec": 4,
   "secteurs": [
    {
     "nom": "Commerce",
     "n": 3
    },
    {
     "nom": "Industrie",
     "n": 2
    },
    {
     "nom": "Finance & assurance",
     "n": 2
    },
    {
     "nom": "Non précisé",
     "n": 2
    },
    {
     "nom": "Autre",
     "n": 1
    },
    {
     "nom": "Services aux entreprises",
     "n": 1
    },
    {
     "nom": "Tech & informatique",
     "n": 1
    },
    {
     "nom": "Éducation",
     "n": 1
    }
   ],
   "groupes": [
    {
     "nom": "Alduin",
     "n": 2
    },
    {
     "nom": "qilin",
     "n": 2
    },
    {
     "nom": "N0n",
     "n": 2
    },
    {
     "nom": "thegentlemen",
     "n": 1
    },
    {
     "nom": "Whitearmor",
     "n": 1
    },
    {
     "nom": "rhysida",
     "n": 1
    },
    {
     "nom": "takahashi",
     "n": 1
    },
    {
     "nom": "Memory Hole",
     "n": 1
    },
    {
     "nom": "Booba Project",
     "n": 1
    },
    {
     "nom": "medusalocker",
     "n": 1
    }
   ]
  }
 },
 "presse": {
  "semaine": 100,
  "incomplet": true,
  "depuis": "2026-12-16",
  "par_pays": [
   {
    "cc": "US",
    "n": 21
   },
   {
    "cc": "CH",
    "n": 10
   },
   {
    "cc": "AU",
    "n": 8
   },
   {
    "cc": "DE",
    "n": 7
   },
   {
    "cc": "FR",
    "n": 6
   },
   {
    "cc": "ES",
    "n": 5
   },
   {
    "cc": "CA",
    "n": 4
   },
   {
    "cc": "GB",
    "n": 3
   },
   {
    "cc": "IN",
    "n": 3
   },
   {
    "cc": "HK",
    "n": 3
   },
   {
    "cc": "PR",
    "n": 3
   },
   {
    "cc": "PO",
    "n": 3
   },
   {
    "cc": "BE",
    "n": 2
   },
   {
    "cc": "LT",
    "n": 2
   },
   {
    "cc": "FI",
    "n": 2
   },
   {
    "cc": "IT",
    "n": 2
   },
   {
    "cc": "KO",
    "n": 2
   },
   {
    "cc": "TW",
    "n": 1
   },
   {
    "cc": "GR",
    "n": 1
   },
   {
    "cc": "KA",
    "n": 1
   },
   {
    "cc": "IS",
    "n": 1
   },
   {
    "cc": "SW",
    "n": 1
   },
   {
    "cc": "NL",
    "n": 1
   },
   {
    "cc": "RU",
    "n": 1
   },
   {
    "cc": "JP",
    "n": 1
   },
   {
    "cc": "ZA",
    "n": 1
   },
   {
    "cc": "NZ",
    "n": 1
   },
   {
    "cc": "ID",
    "n": 1
   },
   {
    "cc": "LU",
    "n": 1
   },
   {
    "cc": "AR",
    "n": 1
   },
   {
    "cc": "SG",
    "n": 1
   }
  ],
  "liste": [
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-09",
    "pays": "CH",
    "domaine": "jm-contactless.ch",
    "groupe": "ven0m",
    "resume": "Une cyberattaque a permis le vol de données personnelles de milliers de fonctionnaires valaisans via le prestataire informatique JMCO. La Fédération des magistrats, des enseignants et du personnel de l’Etat du Valais (FMEP) a été ciblée, avec le dérobement de près de 20 000 adresses e-mail, dont plus de 10 000 professionnelles. La FMEP a été informée de l'attaque le 9 décembre. D'autres entités cantonales, dont la commune de Liddes et le tunnel du Grand-Saint-Bernard, ont également été visées. La commune de Liddes a confirmé le vol de données personnelles non sensibles.",
    "lien": "https://www.ransomware.live/id/am0tY29udGFjdGxlc3MuY2hAMjAyNi0xMi0wOQ==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-17",
    "pays": "US",
    "domaine": "advancedmd.com",
    "groupe": null,
    "resume": "AdvancedMD est temporairement hors ligne suite à une investigation concernant une préoccupation de sécurité. Les connexions sont suspendues par mesure de précaution pour protéger les comptes des utilisateurs. L'incident affecte de nombreux services, notamment l'engagement des patients (portail, kiosque, planification en ligne, messagerie), les rapports (généraux, analytiques, qualité clinique), la gestion de la pratique (PM), les dossiers de santé électroniques (DSE), l'IA clinique, la téléconsultation, et diverses intégrations tierces (Availity, Optum/Change Healthcare, Waystar).",
    "lien": "https://www.ransomware.live/id/YWR2YW5jZWRtZC5jb21AMjAyNi0xMi0xNw==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 5796
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-07",
    "pays": "US",
    "domaine": "parchment.com",
    "groupe": null,
    "resume": "Une cyberattaque a affecté Parchment, perturbant le service de commande de relevés de notes et forçant l'arrêt de deux plateformes éducatives pendant un week-end. L'incident a été découvert par Instructure, la société mère, le 7 décembre, suite à la découverte d'une vulnérabilité dans la configuration de connexion unique (single sign-on). Un intrus a exploité cette faiblesse avec des identifiants compromis pour accéder à des données institutionnelles. Parchment a temporairement suspendu l'enregistrement de nouveaux comptes et a mis hors ligne ses plateformes Award et Course Sharing du 11 au 14 décembre pour appliquer des mesures de sécurité. Les services ont été rétablis le 14 décembre. Le district scolaire de Boise a signalé le 13 décembre un accès non autorisé à 85 relevés de notes. Instructure a informé les individus concernés pour leur offrir une surveillance de crédit et une protection d'identité sans frais.",
    "lien": "https://www.ransomware.live/id/cGFyY2htZW50LmNvbUAyMDI2LTEyLTA3",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 32580
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-08",
    "pays": "US",
    "domaine": "michigan.gov",
    "groupe": null,
    "resume": "L'agence de l'éducation du Michigan a mis hors ligne certains de ses systèmes informatiques le 8 décembre en précaution suite à une activité suspecte. Cet incident a perturbé les préparatifs des tests scolaires et le système d'examen des subventions de l'État. Le département n'a pas précisé la nature de l'activité suspecte ni si un accès non autorisé a eu lieu. La restauration des systèmes est attendue début janvier pour le système de suivi des subventions.",
    "lien": "https://www.ransomware.live/id/bWljaGlnYW4uZ292QDIwMjYtMTItMDg=",
    "infostealer_employes": 50,
    "infostealer_utilisateurs": 11330
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-18",
    "pays": "US",
    "domaine": "whitecountysheriff.org",
    "groupe": null,
    "resume": "Le bureau du shérif du comté de White, situé dans le sud-est de l'Illinois, a subi un incident de cybersécurité qui a perturbé les notifications par courriel et les alertes automatiques destinées aux victimes d'infractions concernant le statut de détention des contrevenants et les audiences judiciaires. Les services d'urgence 911 n'ont pas été affectés. Les autorités travaillent à la restauration des services, mais la nature exacte de l'incident n'a pas été divulguée.",
    "lien": "https://www.ransomware.live/id/d2hpdGVjb3VudHlzaGVyaWZmLm9yZ0AyMDI2LTEyLTE4",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-10",
    "pays": "GB",
    "domaine": "ofgem.gov.uk",
    "groupe": null,
    "resume": "L'organisme de réglementation énergétique britannique, Ofgem, a dû mettre hors ligne une base de données utilisée par les fournisseurs pour enregistrer les paiements aux propriétaires de panneaux solaires suite à une tentative de cyberattaque. Cette perturbation, survenue le 10 décembre, a entraîné un retard dans le traitement des demandes de paiement du système Smart Export Guarantee, ce qui pourrait laisser des milliers de ménages sans revenu. L'attaque visait à exploiter une vulnérabilité dans un logiciel Microsoft. Les experts en cybersécurité alertent sur l'augmentation du volume et de la sophistication des attaques, facilitée par l'intelligence artificielle.",
    "lien": "https://www.ransomware.live/id/b2ZnZW0uZ292LnVrQDIwMjYtMTItMTA=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 89
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-18",
    "pays": "BE",
    "domaine": "bpost.be",
    "groupe": "tridentlocker",
    "resume": "Bpost a été victime d'une cyberattaque, dont les activités suspectes ont été découvertes la veille au soir. Des personnes non autorisées ont accédé à certains systèmes de l'entreprise, ce qui affecte le fonctionnement de plusieurs services en ligne, y compris l'application permettant aux points de dépôt et aux boutiques en ligne (comme Bol) de créer leurs envois. Bpost enquête actuellement pour déterminer si des données ont été exfiltrées.",
    "lien": "https://www.ransomware.live/id/YnBvc3QuYmVAMjAyNi0xMi0xOA==",
    "infostealer_employes": 431,
    "infostealer_utilisateurs": 10176
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-19",
    "pays": "TW",
    "domaine": "fenghsin.com.tw",
    "groupe": null,
    "resume": "Feng Hsin Steel a découvert une attaque par cybercriminels sur son système d'information vers 8h00 le jour de l'incident. Des serveurs et ordinateurs ont été infectés par un virus. L'équipe de cybersécurité a immédiatement activé les mécanismes de défense et les opérations de sauvegarde. Après évaluation, aucune fuite de données ni impact opérationnel majeur n'a été détecté, bien que certaines opérations nécessitent actuellement un traitement manuel, ce qui ralentit le travail.",
    "lien": "https://www.ransomware.live/id/ZmVuZ2hzaW4uY29tLnR3QDIwMjYtMTItMTk=",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 46
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-17",
    "pays": "DE",
    "domaine": "shelly.cloud",
    "groupe": null,
    "resume": "Le fabricant d'équipement d'automatisation domestique Shelly a subi des accès non autorisés à une partie de son infrastructure informatique hébergeant la Shelly Cloud. Suite à cet incident, les utilisateurs doivent mettre à jour vers la version 4.1.15 et changer leur mot de passe, ce qui nécessitera également de réassocier les intégrations cloud (comme Amazon Alexa ou Google Home) en raison d'un nouveau jeton API. Les attaquants ont accédé à des sauvegardes de la base de données des comptes Shelly Cloud, contenant des adresses e-mail et des adresses IP des appareils. Shelly a bloqué l'accès et révoqué les identifiants compromis. L'entreprise recommande aux utilisateurs de changer leur mot de passe via l'application Shelly et de rester vigilants face aux tentatives de phishing.",
    "lien": "https://www.ransomware.live/id/c2hlbGx5LmNsb3VkQDIwMjYtMTItMTc=",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 5047
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-19",
    "pays": "AU",
    "domaine": "homeaffairs.gov.au",
    "groupe": null,
    "resume": "Plusieurs incidents de cybersécurité ont touché des entités australiennes. Le Département des Affaires Intérieures (Department of Home Affairs) a été affecté, forçant la mise hors ligne de certains services en ligne non essentiels, comme confirmé dimanche. Parallèlement, Woolworths continue de subir des perturbations de sa chaîne d'approvisionnement suite à un incident survenu le 8 décembre, qui a exposé jusqu'à 14 millions de dossiers clients. Aldi a également signalé un incident de sécurité affectant ses applications internes et systèmes fournisseurs, sans impact sur la chaîne d'approvisionnement ou les données clients. De plus, des fuites de données ont été signalées impliquant la plateforme Yotpo, affectant des détaillants comme Kmart et Patagonia. D'autres entreprises, dont Bunnings, Australia Post, Boost Juice et 4WD Supacentre, ont rapporté des incidents distincts. Monash IVF a été ciblé, avec des pirates affirmant avoir obtenu les dossiers de plus de 18 000 clients.",
    "lien": "https://www.ransomware.live/id/aG9tZWFmZmFpcnMuZ292LmF1QDIwMjYtMTItMTk=",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 3162
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-18",
    "pays": "GR",
    "domaine": "sklavenitis.gr",
    "groupe": null,
    "resume": "Le groupe Skalavenitis, une grande chaîne de supermarchés en Grèce, a été victime d'une cyberattaque le vendredi 18 décembre. Les attaquants auraient accédé aux données personnelles d'environ 700 employés, incluant des numéros d'assurance sociale (AMKA) et des numéros d'identification fiscale (AFM). Les services de l'entreprise ont détecté la violation et ont activé les mesures de sécurité. Il a été confirmé que les données des clients n'ont pas été affectées et que les opérations commerciales se poursuivent normalement. L'incident survient dans un contexte de multiples cyberattaques ciblant le secteur de la distribution en Europe.",
    "lien": "https://www.ransomware.live/id/c2tsYXZlbml0aXMuZ3JAMjAyNi0xMi0xOA==",
    "infostealer_employes": 18,
    "infostealer_utilisateurs": 1891
   },
   {
    "date": "2026-12-20",
    "date_attaque": "2026-12-18",
    "pays": "DE",
    "domaine": "retro-gamer.de",
    "groupe": null,
    "resume": "Le site web de l'édition allemande de la revue de jeux vidéo classiques, Retro Gamer, a été victime d'une cyberattaque. L'attaquant a pris le contrôle d'un compte administrateur le 18 décembre 2026, a modifié le mot de passe et a établi un accès caché au serveur. Bien que les données complètes de paiement ne semblent pas avoir été volées, certains détails des clients et de leurs transactions pourraient être utilisés pour des fraudes en ligne. L'attaque a été détectée après près de 15 heures et s'est arrêtée le 19 décembre 2026. Les utilisateurs sont fortement invités à changer leurs mots de passe et à être vigilants face aux tentatives de phishing, car la combinaison de données personnelles et de détails de paiement partiels augmente ce risque. L'éditeur prévient que les données de paiement complètes sont gérées par des fournisseurs externes.",
    "lien": "https://www.ransomware.live/id/cmV0cm8tZ2FtZXIuZGVAMjAyNi0xMi0xOA==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 6
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-09",
    "pays": "ES",
    "domaine": "red.es",
    "groupe": null,
    "resume": "Une vague de cyberattaques affecte le secteur public espagnol. L'organisme Red.es, responsable de la gestion des noms de domaine .es, a été touché. L'attaque initiale, survenue le 9 décembre, a débuté à l'Agence d'Administration Numérique et s'est propagée au réseau SARA, reliant les administrations espagnoles et européennes. Le Ministère de l'Intérieur, notamment son Centre de Technologies de Sécurité (CETSE), a également été compromis. Renfe, dépendante du Ministère des Transports et de la Mobilité Durable, a reconnu une infiltration le 11 décembre, et l'Agence Fiscale et AENA ont également été victimes de piratages. Ces incidents surviennent alors que le gouvernement espagnol n'a pas transposé la directive européenne de cybersécurité dans les délais impartis.",
    "lien": "https://www.ransomware.live/id/cmVkLmVzQDIwMjYtMTItMDk=",
    "infostealer_employes": 6,
    "infostealer_utilisateurs": 44
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-15",
    "pays": "FR",
    "domaine": "alwaysdata.fr",
    "groupe": null,
    "resume": "L'hébergeur français alwaysdata a confirmé avoir subi une cyberattaque majeure, permettant à un attaquant d'accéder à l'intégralité de ses données d'infrastructure, y compris celles de ses clients. L'attaquant a ciblé et extrait des secrets informatiques tels que des mots de passe, des clés SSH, des clés API et des jetons d'accès. L'intrusion a débuté le 15 décembre et a été neutralisée vers le 16 décembre. L'entreprise demande à tous ses clients de renouveler immédiatement tous leurs identifiants et clés d'accès en raison du risque de compromission des services externes. Les notifications à la CNIL et au CERT-FR sont en cours.",
    "lien": "https://www.ransomware.live/id/YWx3YXlzZGF0YS5mckAyMDI2LTEyLTE1",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-19",
    "pays": "IN",
    "domaine": "bankofmaharashtra.bank.in",
    "groupe": null,
    "resume": "Bank of Maharashtra, une banque gouvernementale, a signalé un incident de cybersécurité à la Bourse de Bombay (BSE) et à la Bourse Nationale (NSE) le 19 décembre 2026. Bien que des mesures aient été prises et qu'aucun impact majeur sur les opérations quotidiennes ne soit anticipé, la banque n'a pas précisé la nature exacte de l'incident ni quels systèmes ont été affectés. La banque n'a pas non plus confirmé si les informations personnelles des clients ou les données des comptes bancaires ont été compromises. Une enquête est en cours pour clarifier la situation.",
    "lien": "https://www.ransomware.live/id/YmFua29mbWFoYXJhc2h0cmEuYmFuay5pbkAyMDI2LTEyLTE5",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 115
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-17",
    "pays": "US",
    "domaine": "forte.net",
    "groupe": null,
    "resume": "Les résidents de Southold ne peuvent plus effectuer de paiements en ligne pour les impôts fonciers ou les cours de loisirs hivernaux suite à un incident de sécurité qui a perturbé le processeur de paiement de la ville. Ce problème est lié à une cyberattaque apparemment subie par le fournisseur tiers, CSG Forte. L'incident a été annoncé vendredi matin. Il est à noter que cet incident survient plus d'un an après une attaque par ransomware qui avait mis hors ligne les systèmes informatiques de la ville elle-même.",
    "lien": "https://www.ransomware.live/id/Zm9ydGUubmV0QDIwMjYtMTItMTc=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 127
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-16",
    "pays": "LT",
    "domaine": "karpol.lt",
    "groupe": null,
    "resume": "La clinique de Karoliniškiai a subi un incident de cybersécurité suite à l'exploitation d'une vulnérabilité de Microsoft (CVE-2026-142748). Les autorités ont découvert que l'attaquant avait accédé à un serveur en utilisant une faille logicielle, et deux modules malveillants de contrôle à distance ont été détectés. Les systèmes de sécurité de la clinique ont bloqué 185 tentatives d'attaque et supprimé 113 fichiers malveillants. Bien que des perturbations temporaires aient eu lieu, l'incident est considéré comme mineur. Le Centre national de cybersécurité (NKSC) a signalé 15 incidents de cybersécurité en Lituanie, dont neuf dans le secteur public.",
    "lien": "https://www.ransomware.live/id/a2FycG9sLmx0QDIwMjYtMTItMTY=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 18
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-18",
    "pays": "LT",
    "domaine": "vmkl.lt",
    "groupe": null,
    "resume": "Quinze incidents de cybersécurité ont été enregistrés en Lituanie en raison d'une vulnérabilité Microsoft. La clinique centrale de Vilnius a été touchée, et il est actuellement en cours d'évaluation l'étendue des données affectées. Le serveur a été immédiatement isolé, et les autorités nationales de cybersécurité, l'inspection de protection des données et la police ont été contactées. La clinique a prévenu les patients de rester vigilants, notamment contre les demandes d'informations bancaires par téléphone. Le Département du patrimoine culturel a subi les plus grands dommages parmi les institutions concernées.",
    "lien": "https://www.ransomware.live/id/dm1rbC5sdEAyMDI2LTEyLTE4",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 0
   },
   {
    "date": "2026-12-19",
    "date_attaque": "2026-12-13",
    "pays": "IN",
    "domaine": "tgswc.telangana.gov.in",
    "groupe": null,
    "resume": "La société d'entrepôt de l'État du Telangana a été victime d'une intrusion par des cybercriminels, suspectée d'être une attaque par rançongiciel (ransomware). Suite à une plainte déposée par S.E. Srinivas, le Bureau de cybersécurité du Telangana (TGCSB) a enregistré une affaire. L'attaque a affecté le logiciel ERP utilisé pour la gestion et le suivi des transactions financières. Les systèmes ont montré une erreur de serveur le 14 du mois, et l'accès aux dossiers financiers, aux lecteurs D et E, ainsi qu'à Google Chrome, était impossible. L'analyse des sauvegardes a révélé que les extensions des fichiers avaient été modifiées, et les modifications ont été détectées entre 18h53 et 19h46 le 13, indiquant un chiffrement non autorisé des fichiers par rançongiciel.",
    "lien": "https://www.ransomware.live/id/dGdzd2MudGVsYW5nYW5hLmdvdi5pbkAyMDI2LTEyLTEz",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-08",
    "pays": "US",
    "domaine": "ocfa.org",
    "groupe": null,
    "resume": "L'Autorité des pompiers du comté d'Orange en Californie a dû remplacer son site web suite à une cyberattaque. L'activité suspecte a été détectée le 8 décembre, et l'autorité a confirmé l'incident le 17 décembre. Les services d'urgence, y compris le dispatch 911, n'ont pas été affectés, et aucune information personnelle n'a été compromise. Une enquête est en cours avec le Centre d'évaluation de renseignement du comté d'Orange.",
    "lien": "https://www.ransomware.live/id/b2NmYS5vcmdAMjAyNi0xMi0wOA==",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 5
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-13",
    "pays": "AU",
    "domaine": "dsn.gv.at",
    "groupe": null,
    "resume": "Une cyberattaque ciblant les services de sécurité nationaux (Staatsschutz) semble être plus grave que ce qui était initialement rapporté. L'attaque, qui a exploité des vulnérabilités dans les technologies Microsoft via une méthode générée par IA, a touché une direction importante de l'agence, selon le ministère de l'Intérieur.",
    "lien": "https://www.ransomware.live/id/ZHNuLmd2LmF0QDIwMjYtMTItMTM=",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-16",
    "pays": "CH",
    "domaine": "aleno.me",
    "groupe": null,
    "resume": "Le système de réservation en ligne suisse Aleno a été victime d'une cyberattaque basée sur l'IA, entraînant une fuite de données. Des cybercriminels exploitent ces informations pour envoyer des messages de phishing frauduleux, se faisant passer pour les restaurants partenaires, afin d'inciter les clients à vérifier leur réservation ou à effectuer un paiement via un lien malveillant. Les données compromises incluent des informations de réservation et des adresses e-mail des clients. Aleno a corrigé la faille de sécurité et informé les autorités compétentes. Les restaurants affectés, notamment en Suisse et en Allemagne, ont alerté leurs clients. Les utilisateurs sont fortement conseillés de ne jamais cliquer sur les liens suspects et de vérifier l'authenticité des communications par téléphone.",
    "lien": "https://www.ransomware.live/id/YWxlbm8ubWVAMjAyNi0xMi0xNg==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 27
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-01",
    "pays": "KA",
    "domaine": "platonus.kz",
    "groupe": null,
    "resume": "Le Ministère de la Science et de l'Enseignement Supérieur n'a pas confirmé de fuite de données personnelles de la part de Platonus, un système électronique utilisé par les universités et collèges. Un accès non autorisé a été enregistré le 1er décembre. L'incident a affecté les systèmes de huit établissements sur les 118 utilisateurs. La plateforme a été temporairement déconnectée pour des raisons de sécurité avant d'être rétablie. Les données de réussite des étudiants ont été restaurées à partir de sauvegardes. Le développeur a publié une mise à jour et renforcé les mesures de protection. Une vérification inopinée a été lancée par le Comité de sécurité de l'information le 10 décembre, et la police a précédemment détenu un élève en lien avec des attaques contre des plateformes éducatives.",
    "lien": "https://www.ransomware.live/id/cGxhdG9udXMua3pAMjAyNi0xMi0wMQ==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 23
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-11-15",
    "pays": "FI",
    "domaine": "tulli.fi",
    "groupe": null,
    "resume": "En novembre, les systèmes des douanes de Finlande ont été la cible d'une cyberattaque assistée par IA. L'attaquant a réussi à pénétrer deux banques d'images, téléchargeant des photos et des informations d'utilisateurs.",
    "lien": "https://www.ransomware.live/id/dHVsbGkuZmlAMjAyNi0xMS0xNQ==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-11-18",
    "pays": "DE",
    "domaine": "happe.de",
    "groupe": null,
    "resume": "Le groupe d'entreprises Happe, basé à Rheda, a été victime d'une cyberattaque le 18 novembre. Les attaquants ont chiffré les systèmes informatiques centraux et ont tenté d'extorquer de l'argent. L'entreprise est en train de reconstruire son infrastructure informatique avec des mesures de sécurité renforcées. Il reste à déterminer si des données clients ont été exfiltrées, et la police enquête sur l'incident.",
    "lien": "https://www.ransomware.live/id/aGFwcGUuZGVAMjAyNi0xMS0xOA==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-16",
    "pays": "US",
    "domaine": "moraine.oh.us",
    "groupe": null,
    "resume": "La ville de Moraine, en Ohio, enquête sur un incident de cybersécurité. La ville a déconnecté les systèmes affectés, engagé des spécialistes externes en cybersécurité et notifié les autorités réglementaires après avoir identifié l'activité. Il n'a pas encore été déterminé si des informations sensibles ou personnelles ont été consultées. Les services essentiels de la ville continuent de fonctionner.",
    "lien": "https://www.ransomware.live/id/bW9yYWluZS5vaC51c0AyMDI2LTEyLTE2",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-11-30",
    "pays": "CA",
    "domaine": "novascotia.ca",
    "groupe": null,
    "resume": "Un incident de cybersécurité a affecté 17 007 fichiers gouvernementaux, de Nova Scotia Health et de l'IWK. L'accès aux données a eu lieu le 30 novembre suite à une erreur humaine et une ingénierie sociale, où un employé a cliqué sur un lien envoyé par une personne se faisant passer pour un support informatique. Les autorités ont confirmé que les fichiers gouvernementaux prélevés ne contenaient pas d'informations personnelles, mais des documents opérationnels. Nova Scotia Health affirme que ses systèmes cliniques n'ont pas été compromis. Bien qu'un groupe de ransomware ait prétendu détenir des informations de santé d'un million de patients, cette affirmation n'a pas été vérifiée. L'incident a été contenu, et aucune perturbation de service n'a été signalée.",
    "lien": "https://www.ransomware.live/id/bm92YXNjb3RpYS5jYUAyMDI2LTExLTMw",
    "infostealer_employes": 12,
    "infostealer_utilisateurs": 3654
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-16",
    "pays": "HK",
    "domaine": "bluecross.com.hk",
    "groupe": null,
    "resume": "La compagnie d'assurance Blue Cross a subi une cyberattaque, entraînant la suspension de tous ses plateformes et applications électroniques. L'incident a été découvert le mercredi. La compagnie assure qu'aucune donnée client n'a été accédée sans autorisation et travaille actuellement à renforcer ses mesures de sécurité pour rétablir les services dès que la sécurité sera confirmée.",
    "lien": "https://www.ransomware.live/id/Ymx1ZWNyb3NzLmNvbS5oa0AyMDI2LTEyLTE2",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 445
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-17",
    "pays": "IT",
    "domaine": "aircampania.it",
    "groupe": null,
    "resume": "Le système informatique d'Air Campania a été compromis par des pirates informatiques, entraînant une perturbation de la gestion interne pendant plusieurs heures. Les employés de bureau ont été affectés, et des perturbations ont également touché les navetteurs, notamment l'annulation de certaines liaisons dans le bassin de Caserta. L'incident s'est produit entre la nuit dernière et les premières heures de ce matin. Bien que l'urgence soit passée, les techniciens travaillent toujours à rétablir la situation et à sécuriser les systèmes contre de futures vulnérabilités.",
    "lien": "https://www.ransomware.live/id/YWlyY2FtcGFuaWEuaXRAMjAyNi0xMi0xNw==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 8
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-11-27",
    "pays": "CA",
    "domaine": "leons.ca",
    "groupe": null,
    "resume": "Leon's Furniture Limited a détecté une activité informatique non autorisée le 27 novembre 2026. Les systèmes ont été entièrement rétablis au 1er décembre. Bien que les ventes prévues pour le week-end du Black Friday aient été impactées, l'effet sur les résultats de 2026 reste incertain.",
    "lien": "https://www.ransomware.live/id/bGVvbnMuY2FAMjAyNi0xMS0yNw==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 494
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-11-25",
    "pays": "IS",
    "domaine": "au10tix.com",
    "groupe": null,
    "resume": "Booking a été impliquée dans une fuite de données suite à une cyberattaque sur un prestataire de vérification d'identité indépendant, AU10TIX. Des informations contenues dans les documents d'identité des utilisateurs, y compris des images, ont été compromises. Booking assure que ses propres systèmes sont sécurisés et que les clients concernés ont été notifiés. L'incident a été confirmé début décembre.",
    "lien": "https://www.ransomware.live/id/YXUxMHRpeC5jb21AMjAyNi0xMS0yNQ==",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 8
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-03",
    "pays": "CA",
    "domaine": "energir.com",
    "groupe": null,
    "resume": "Énergir, une société de distribution de gaz naturel au Québec, a annoncé avoir été affectée par un incident de cybersécurité survenu début décembre. Environ 100 000 de ses clients ont été impactés par cette cyberattaque.",
    "lien": "https://www.ransomware.live/id/ZW5lcmdpci5jb21AMjAyNi0xMi0wMw==",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 401
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-17",
    "pays": "AU",
    "domaine": "simpology.com.au",
    "groupe": null,
    "resume": "Simpology a suspendu l'accès à sa plateforme d'origination de prêts suite à la détection d'un accès non autorisé à une partie de ses systèmes. L'incident a été identifié le 17 décembre 2026, et l'enquête est toujours en cours. Simpology affirme n'avoir détecté aucune exfiltration de données. Plusieurs prêteurs importants sont potentiellement affectés par cette suspension, notamment AMP Bank, Athena et Granite Home Loans.",
    "lien": "https://www.ransomware.live/id/c2ltcG9sb2d5LmNvbS5hdUAyMDI2LTEyLTE3",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 24
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-17",
    "pays": "HK",
    "domaine": "feversocial.com",
    "groupe": null,
    "resume": "Le 17 décembre 2026, Hotai Motor Co., Ltd. a été informée par son prestataire, Feversocial Ltd., qu'une vulnérabilité sur la plateforme d'un événement marketing avait été exploitée. L'incident a permis l'accès potentiel aux données d'environ 3 117 participants, incluant leurs noms, numéros de téléphone et plaques d'immatriculation. L'entreprise précise qu'aucune adresse ni information de paiement n'a été compromise, et que ses propres systèmes internes n'ont pas été affectés. Le prestataire a corrigé la faille et renforcé sa surveillance, et l'entreprise prévoit d'informer les personnes concernées par SMS.",
    "lien": "https://www.ransomware.live/id/ZmV2ZXJzb2NpYWwuY29tQDIwMjYtMTItMTc=",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-10",
    "pays": "SW",
    "domaine": "polisen.se",
    "groupe": null,
    "resume": "Un fournisseur de systèmes de la police suédoise a été victime d'une cyberattaque présumée par ransomware. La vulnérabilité a été découverte dans le système gérant le registre national des chasseurs recherchés. Bien qu'il n'y ait pas de preuve actuelle de vol de données, la police a signalé l'incident à l'autorité de protection des données (IMY) par précaution, car des fichiers chiffrés ont été trouvés lors de la correction de la faille.",
    "lien": "https://www.ransomware.live/id/cG9saXNlbi5zZUAyMDI2LTEyLTEw",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 33
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-10-15",
    "pays": "NL",
    "domaine": "tudelft.nl",
    "groupe": null,
    "resume": "La Technische Universiteit Delft a été piratée en octobre. Des données de recherche ont été volées, et il est suspecté que l'attaquant agissait pour le compte d'un État étranger. L'université n'a rendu cette information publique que récemment pour des raisons de sécurité.",
    "lien": "https://www.ransomware.live/id/dHVkZWxmdC5ubEAyMDI2LTEwLTE1",
    "infostealer_employes": 710,
    "infostealer_utilisateurs": 1738
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-14",
    "pays": "BE",
    "domaine": "solidaris-brabant.be",
    "groupe": null,
    "resume": "Le fonds de santé socialiste Solidaris Brabant a été victime d'une cyberattaque qui a entraîné le vol de certaines données personnelles des membres. L'incident a été détecté au plus tard le 14 décembre, mais l'organisation n'a pas informé ses clients personnellement avant que cela ne soit révélé par une cliente. Les services en ligne, y compris le portail client 'Mijn e-Mut', ont été mis hors ligne. Solidaris Brabant enquête sur l'ampleur de l'attaque et conseille aux membres de rester vigilants face aux tentatives de phishing et de ne jamais partager de mots de passe ou de codes bancaires.",
    "lien": "https://www.ransomware.live/id/c29saWRhcmlzLWJyYWJhbnQuYmVAMjAyNi0xMi0xNA==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 57
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-17",
    "pays": "ES",
    "domaine": "grifols.com",
    "groupe": null,
    "resume": "Grifols a identifié un incident de cybersécurité. Suite à la détection, des procédures de réponse ont été activées et une enquête est en cours avec l'aide de spécialistes externes. L'évaluation initiale suggère une exposition limitée des données, sans impact sur des informations sensibles. L'entreprise affirme que ses opérations ne sont pas perturbées et collabore avec les autorités compétentes.",
    "lien": "https://www.ransomware.live/id/Z3JpZm9scy5jb21AMjAyNi0xMi0xNw==",
    "infostealer_employes": 141,
    "infostealer_utilisateurs": 199
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-09",
    "pays": "ES",
    "domaine": "agenciatributaria.gob.es",
    "groupe": null,
    "resume": "L'Agence Tributaire espagnole (AEAT) a subi, entre le 4 et le 9 décembre, des « requêtes massives non autorisées » sur son site web. Des attaquants ont utilisé des certificats électroniques volés pour exploiter un système d'aide à la déclaration, leur permettant d'associer des noms et prénoms à des numéros d'identification fiscale (NIF). L'administration précise que les données sensibles, telles que les déclarations fiscales, les comptes bancaires ou les mots de passe, n'ont pas été compromise.",
    "lien": "https://www.ransomware.live/id/YWdlbmNpYXRyaWJ1dGFyaWEuZ29iLmVzQDIwMjYtMTItMDk=",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 54499
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-13",
    "pays": "US",
    "domaine": "mrisoftware.com",
    "groupe": null,
    "resume": "MRI Software a signalé un incident de cybersécurité ayant rendu le service CTM eContracts inaccessible le 17 décembre, perturbant les transactions immobilières dans le Colorado. Les utilisateurs n'ont pas pu accéder ni exporter les documents existants. MRI Software a détecté une activité suspecte lors de l'installation de mises à jour de sécurité Microsoft, a isolé les systèmes affectés et fait appel à des experts en criminalistique. L'entreprise n'a trouvé aucune preuve de rançongiciel ou d'accès aux données clients, mais les enquêtes se poursuivent. D'autres services de MRI, tels qu'Insurent et SecureSign, ont également connu des perturbations.",
    "lien": "https://www.ransomware.live/id/bXJpc29mdHdhcmUuY29tQDIwMjYtMTItMTM=",
    "infostealer_employes": 58,
    "infostealer_utilisateurs": 349
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-09",
    "pays": "US",
    "domaine": "mcpsmt.org",
    "groupe": null,
    "resume": "Les écoles publiques du comté de Missoula (MCPS) gèrent un incident de cybersécurité qui a affecté les systèmes à l'échelle du district depuis le 9 décembre. L'incident a principalement impacté les appareils du personnel enseignant, qui sont temporairement mis hors service. Cependant, l'enseignement en classe se poursuit normalement et aucun équipement étudiant n'a été affecté. Les autorités ont précisé que cet incident est distinct d'une fuite de données survenue en octobre impliquant un logiciel éducatif tiers.",
    "lien": "https://www.ransomware.live/id/bWNwc210Lm9yZ0AyMDI2LTEyLTA5",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 3
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-17",
    "pays": "RU",
    "domaine": "AdminVPS.ru",
    "groupe": null,
    "resume": "Le fournisseur d'hébergement russe AdminVPS a été victime d'une cyberattaque qui a entraîné la compromission d'un composant interne gérant l'installation et l'ajout de clés SSH. Suite à cette attaque, le port 22 a été temporairement bloqué. Les développeurs ont précisé que seuls un nombre limité de VPS ont été affectés, sans compromission massive. L'intrusion a été réalisée en exploitant une vulnérabilité dans le module du compte client, permettant à l'attaquant de soumettre des requêtes de substitution de clés SSH. AdminVPS a recommandé à ses utilisateurs de vérifier leurs journaux d'automatisation, de changer tous les mots de passe et de remplacer les clés SSH.",
    "lien": "https://www.ransomware.live/id/QWRtaW5WUFMucnVAMjAyNi0xMi0xNw==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-18",
    "date_attaque": "2026-12-17",
    "pays": "PR",
    "domaine": "vorwerk.com",
    "groupe": null,
    "resume": "Vorwerk Portugal a confirmé que des données personnelles de clients et d'agents ont été accédées et copiées illicitement suite à un incident de sécurité informatique. L'accès non autorisé concernerait une application informatique locale au Portugal. Les données potentiellement compromises incluent des noms, adresses, adresses e-mail et numéros de téléphone. La société a désactivé l'application affectée et recommande aux clients de se méfier des communications frauduleuses, de ne pas cliquer sur des liens suspects et de changer leurs mots de passe. L'enquête est en cours.",
    "lien": "https://www.ransomware.live/id/dm9yd2Vyay5jb21AMjAyNi0xMi0xNw==",
    "infostealer_employes": 21,
    "infostealer_utilisateurs": 38376
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-17",
    "pays": "PO",
    "domaine": "tauron.pl",
    "groupe": null,
    "resume": "TAURON Sprzedaż a été informé d'un possible accès non autorisé aux données traitées dans ses systèmes informatiques, ce qui pourrait inclure des données personnelles d'une grande partie de leur clientèle. L'entreprise mène une analyse technique approfondie pour déterminer l'étendue exacte de l'incident. Des mesures de sécurité supplémentaires ont été mises en place et l'incident a été signalé au CSIRT national et au Bureau de la Protection des Données Personnelles. Les clients sont invités à prendre des précautions, notamment en étant vigilants face aux communications suspectes et en ne partageant aucune information sensible.",
    "lien": "https://www.ransomware.live/id/dGF1cm9uLnBsQDIwMjYtMTItMTc=",
    "infostealer_employes": 21,
    "infostealer_utilisateurs": 14826
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-17",
    "pays": "PO",
    "domaine": "orlen.pl",
    "groupe": null,
    "resume": "Le géant polonais de l'énergie Orlen a été frappé par une cyberattaque majeure, entraînant la fermeture temporaire de certains systèmes informatiques et perturbant le commerce du gaz, notamment à la raffinerie de Płock. L'attaque a également menacé le fonctionnement des paiements par carte dans ses stations-service, mobilisant une cellule de crise gouvernementale pour contrer l'offensive. L'entreprise et les autorités polonaises soupçonnent fortement que l'attaque provienne de « l'est », pointant du doigt des hackers russes dans un contexte de tensions géopolitiques.",
    "lien": "https://www.ransomware.live/id/b3JsZW4ucGxAMjAyNi0xMi0xNw==",
    "infostealer_employes": 8,
    "infostealer_utilisateurs": 1558
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-17",
    "pays": "CA",
    "domaine": "alberta.ca",
    "groupe": "azur",
    "resume": "Le gouvernement provincial de l'Alberta, au Canada, réagit à une cyberattaque qui a entraîné un accès non autorisé à des informations personnelles appartenant à certains de ses résidents et la divulgation de ces données. Le gouvernement, par la voix du ministre de la Technologie et de l'Innovation, Nate Glubish, a confirmé cette fuite de données et a déclaré que la priorité était désormais d'évaluer l'ampleur totale de l'incident et de corriger immédiatement les failles du système. Le gouvernement s'est engagé à contacter les résidents concernés pour leur fournir davantage d'informations.",
    "lien": "https://www.ransomware.live/id/YWxiZXJ0YS5jYUAyMDI2LTEyLTE3",
    "infostealer_employes": 1352,
    "infostealer_utilisateurs": 14669
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-14",
    "pays": "FR",
    "domaine": "linxo.com",
    "groupe": null,
    "resume": "Les données d'environ 400 000 utilisateurs de l'application Linxo, dont la maison-mère est le Crédit Agricole, ont été dérobées lors d'une cyberattaque survenue le 14 décembre 2026. Les informations compromises incluent les noms, prénoms, adresses e-mail, numéros IBAN, soldes bancaires et relevés de transactions. Cette fuite est jugée particulièrement préoccupante car elle expose la situation financière et les habitudes de consommation des utilisateurs, augmentant le risque d'arnaques, notamment par hameçonnage ciblé se faisant passer pour un conseiller bancaire.",
    "lien": "https://www.ransomware.live/id/bGlueG8uY29tQDIwMjYtMTItMTQ=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 1682
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-10",
    "pays": "DE",
    "domaine": "apotheken-aerzte.de",
    "groupe": null,
    "resume": "Le centre de facturation pour pharmacies et médecins Dr. Güldener (AÄA) a été victime d'un incident de cybersécurité. Des inconnus ont obtenu un accès non autorisé à l'un de ses systèmes, entraînant une fuite de données personnelles. L'incident a été découvert le 10 décembre. Les données affectées comprennent des informations sur les patients et les facturations telles que le nom, l'adresse, la date de naissance et les détails des prestations facturées, mais aucune donnée bancaire n'a été compromise. Le centre a informé les autorités compétentes et travaille avec des experts externes pour enquêter. Les personnes concernées seront informées individuellement, et il est conseillé aux pharmacies et cabinets médicaux d'être vigilants face aux tentatives de phishing.",
    "lien": "https://www.ransomware.live/id/YXBvdGhla2VuLWFlcnp0ZS5kZUAyMDI2LTEyLTEw",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-16",
    "pays": "CH",
    "domaine": "axpo.com",
    "groupe": null,
    "resume": "L'énergéticien Axpo, faisant partie d'un groupe de sociétés visées par une cyberattaque internationale, a assuré mercredi que son réseau et ses centrales n'étaient pas affectés et que ses opérations se déroulaient normalement. Les autorités compétentes ont été informées, et Axpo promet de fournir plus de détails ultérieurement. Parallèlement, l'Office fédéral de la cybersécurité (OFCS) a alerté sur l'augmentation des incidents due à l'utilisation accrue de l'intelligence artificielle par les cybercriminels.",
    "lien": "https://www.ransomware.live/id/YXhwby5jb21AMjAyNi0xMi0xNg==",
    "infostealer_employes": 15,
    "infostealer_utilisateurs": 50
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-05",
    "pays": "PO",
    "domaine": "viennalife.pl",
    "groupe": null,
    "resume": "Vienna Life Towarzystwo Ubezpieczeń na Życie S.A. a annoncé qu'une cyberattaque a potentiellement exposé les données personnelles de certains clients polonais. L'incident a été détecté le 5 décembre et l'attaque confirmée trois jours plus tard. Les informations compromises peuvent inclure des noms, des numéros PESEL, des dates de naissance, des numéros d'identification, des numéros de téléphone et des adresses e-mail. L'entreprise a isolé les systèmes affectés et a notifié les autorités polonaises. Les clients sont invités à prendre des mesures de protection, notamment le gel de leur numéro PESEL et la vigilance accrue face aux tentatives de fraude.",
    "lien": "https://www.ransomware.live/id/dmllbm5hbGlmZS5wbEAyMDI2LTEyLTA1",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 175
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-14",
    "pays": "ES",
    "domaine": "aena.es",
    "groupe": null,
    "resume": "Aena, gestionnaire de 46 aéroports en Espagne, a détecté une faille de sécurité dans ses données le lundi 14 décembre, suite à un accès non autorisé par un agent externe, entraînant une fuite d'informations stockées dans des référentiels documentaires. Bien que les opérations des terminaux aériens en Espagne n'aient pas été affectées, l'entreprise a notifié l'incident aux autorités compétentes (dont la Police Nationale et l'AEPD) et a activé des mesures de confinement. Les enquêtes sont en cours pour déterminer l'étendue exacte de la violation et les données compromises.",
    "lien": "https://www.ransomware.live/id/YWVuYS5lc0AyMDI2LTEyLTE0",
    "infostealer_employes": 78,
    "infostealer_utilisateurs": 10394
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-13",
    "pays": "KO",
    "domaine": "wjrehab.or.kr",
    "groupe": null,
    "resume": "Le Centre de Bien-être Complet de Wonju pour les Personnes Handicapées a signalé avoir été infecté par un rançongiciel (ransomware) sur son serveur le 13 décembre. Le centre est actuellement en train de restaurer ses systèmes informatiques et d'évaluer les dégâts. Bien qu'aucune fuite de données personnelles n'ait été confirmée à ce jour, la possibilité d'une telle fuite n'est pas écartée.",
    "lien": "https://www.ransomware.live/id/d2pyZWhhYi5vci5rckAyMDI2LTEyLTEz",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 1
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-11-29",
    "pays": "US",
    "domaine": "mercor.com",
    "groupe": null,
    "resume": "Anthropic a suspendu sa collaboration avec la startup de données Mercor suite à une cyberattaque qui a touché cette dernière. La startup fournit des données utilisées pour entraîner les modèles d'IA d'Anthropic. Anthropic n'a pas encore confirmé de preuves que ses modèles ou données clients aient été affectés.",
    "lien": "https://www.ransomware.live/id/bWVyY29yLmNvbUAyMDI2LTExLTI5",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 17
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-11",
    "pays": "FR",
    "domaine": "gesbac.fr",
    "groupe": null,
    "resume": "Le prestataire Gesbac, qui héberge le logiciel de gestion de la collecte des déchets pour Dieppe-Maritime (Seine-Maritime), a été victime d'une cyberattaque les 10 et 11 décembre 2026. Bien qu'aucune extraction de données personnelles n'ait été confirmée par Gesbac, il est possible que des informations telles que nom, prénom, adresse postale, numéro de téléphone, adresse électronique et données de collecte aient été consultées ou copiées. Dieppe-Maritime a saisi la CNIL et recommande aux usagers de se méfier des tentatives de hameçonnage.",
    "lien": "https://www.ransomware.live/id/Z2VzYmFjLmZyQDIwMjYtMTItMTE=",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-11-23",
    "pays": "KO",
    "domaine": "techinspirit.co.kr",
    "groupe": null,
    "resume": "La filiale de Pamtek, TIS Co., Ltd., a été victime d'une cyberattaque par rançongiciel sur son serveur de système d'exploitation, soulevant la possibilité d'une fuite de données personnelles d'anciens employés. L'attaque a été détectée le 23 novembre, et la société a informé les parties prenantes de cette possibilité de fuite de données le 25 du même mois. Les informations potentiellement compromises incluent le nom, le numéro d'employé, le numéro de sécurité sociale, l'adresse, le numéro de téléphone portable et l'e-mail des anciens employés. Bien qu'aucune fuite réelle n'ait été confirmée à ce jour, TIS a pris des mesures immédiates pour bloquer l'accès des attaquants et renforcer la sécurité, et a signalé l'incident aux autorités compétentes.",
    "lien": "https://www.ransomware.live/id/dGVjaGluc3Bpcml0LmNvLmtyQDIwMjYtMTEtMjM=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 2
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-15",
    "pays": "JP",
    "domaine": "sanuki.kagawa.jp",
    "groupe": null,
    "resume": "La ville de Sanuki, préfecture de Kagawa, a annoncé des soupçons d'infection par un rançongiciel. Un opérateur, lors d'une maintenance système, a remarqué un changement de nom de fichiers sur le serveur dans la soirée du 15. Les informations de prévention des catastrophes sont actuellement hors service, et les autorités enquêtent sur l'étendue de l'infection et la possibilité d'une fuite de données.",
    "lien": "https://www.ransomware.live/id/c2FudWtpLmthZ2F3YS5qcEAyMDI2LTEyLTE1",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-15",
    "pays": "FR",
    "domaine": "asnieressurseine.fr",
    "groupe": null,
    "resume": "Le site internet officiel de la commune d'Asnières-sur-Seine a été mis hors ligne suite à un incident de cybersécurité détecté le 15 décembre 2026. La municipalité enquête actuellement pour identifier l'origine de l'incident et déterminer si des données personnelles ont été compromises. Elle recommande aux administrés de modifier leurs mots de passe, surtout s'ils utilisent le même identifiant sur d'autres services, et les met en garde contre les tentatives de phishing.",
    "lien": "https://www.ransomware.live/id/YXNuaWVyZXNzdXJzZWluZS5mckAyMDI2LTEyLTE1",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-05",
    "pays": "IT",
    "domaine": "mondoconv.it",
    "groupe": null,
    "resume": "Mondo Convenienza, un centre de vente de meubles à Mestre a subi une intrusion informatique le 29 novembre 2026, qui a été détectée le 5 décembre 2026. Des données personnelles liées aux commandes des clients ont été volées, incluant noms, prénoms, numéros de téléphone, adresses e-mail et détails des commandes. L'entreprise confirme que les données bancaires et les mots de passe n'ont pas été compromis. Le risque principal identifié est le phishing, les fraudeurs pouvant utiliser ces informations pour des tentatives d'escroquerie ciblées. L'entreprise a informé les autorités compétentes et conseille aux clients de rester vigilants face aux communications suspectes.",
    "lien": "https://www.ransomware.live/id/bW9uZG9jb252Lml0QDIwMjYtMTItMDU=",
    "infostealer_employes": 27,
    "infostealer_utilisateurs": 7012
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-16",
    "pays": "ZA",
    "domaine": "psg.co.za",
    "groupe": null,
    "resume": "La société d'investissement PSG a mis son site web hors ligne pour enquêter sur un incident de cybersécurité. L'entreprise a indiqué avoir détecté une activité inhabituelle et prévoit que la fermeture durera environ 48 heures. Cet incident survient peu de temps après une cyberattaque majeure contre EasyEquities et après que Pick n Pay ait également suspendu son application et son site web suite à une activité suspecte.",
    "lien": "https://www.ransomware.live/id/cHNnLmNvLnphQDIwMjYtMTItMTY=",
    "infostealer_employes": 146,
    "infostealer_utilisateurs": 1113
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-11",
    "pays": "CH",
    "domaine": "tdh.org",
    "groupe": null,
    "resume": "Terre des hommes (Tdh), une organisation d'aide à l'enfance basée à Lausanne, a été victime d'une cyberattaque qui a permis le vol de données personnelles de donateurs. Les pirates ont accédé aux informations via le fournisseur d'un prestataire externe, et non directement aux systèmes de Tdh. Les données compromises incluent le numéro d'identification Tdh, le prénom, le nom et l'adresse postale. Pour environ la moitié des personnes concernées, la date de naissance et le numéro de téléphone fixe ont également été volés, avec des cas plus rares incluant des numéros de téléphone portable et des adresses e-mail. Aucune donnée bancaire, carte de crédit ou mot de passe n'a été affectée. Tdh met en garde contre les tentatives d'hameçonnage (phishing) et recommande aux personnes touchées de rester vigilantes.",
    "lien": "https://www.ransomware.live/id/dGRoLm9yZ0AyMDI2LTEyLTEx",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 0
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-14",
    "pays": "GB",
    "domaine": "therange.co.uk",
    "groupe": null,
    "resume": "Trois détaillants britanniques, The Range, Wilko et Homebase, tous appartenant à CDS Superstore, ont été victimes d'une cyberattaque. Il est craindre que des informations de paiement de certains clients aient été consultées par un tiers non autorisé. Bien que CDS Superstore affirme que les numéros complets de carte, les codes de sécurité (CVV) ou les coordonnées bancaires n'ont pas été compromis, l'entreprise a pris des mesures pour sécuriser les systèmes et a informé les autorités.",
    "lien": "https://www.ransomware.live/id/dGhlcmFuZ2UuY28udWtAMjAyNi0xMi0xNA==",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 3877
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-15",
    "pays": "CH",
    "domaine": "t-l.ch",
    "groupe": null,
    "resume": "Les Transports publics lausannois (TL) ont été victimes d'une cyberattaque qui a ciblé plusieurs serveurs. Cette attaque a entraîné des perturbations sur les écrans d'information, le site internet et la vente de billets. Bien que les bus et les trains circulent normalement, les outils de communication du Lausanne-Echallens-Bercher (LEB) sont hors service. Les TL ont déployé du personnel supplémentaire aux arrêts principaux pour pallier les dysfonctionnements.",
    "lien": "https://www.ransomware.live/id/dC1sLmNoQDIwMjYtMTItMTU=",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 260
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-14",
    "pays": "PR",
    "domaine": "uma.pt",
    "groupe": null,
    "resume": "L'Université de Madeira (UMa) a été victime d'une cyberattaque récente qui a entraîné l'extraction et la divulgation de données personnelles de sa communauté académique. L'université a activé son plan de réponse aux incidents, pris des mesures de confinement et informé les autorités compétentes. Elle met en garde les utilisateurs contre les tentatives de fraude par email, SMS ou téléphone, et recommande de changer les mots de passe institutionnels. L'accès aux plateformes académiques et administratives est temporairement limité.",
    "lien": "https://www.ransomware.live/id/dW1hLnB0QDIwMjYtMTItMTQ=",
    "infostealer_employes": 76,
    "infostealer_utilisateurs": 285
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-11",
    "pays": "PR",
    "domaine": "bancobaieuropa.pt",
    "groupe": null,
    "resume": "Le Banco BAI Europa, une institution financière angolaise basée au Portugal, a suspendu ses canaux numériques suite à une cyberattaque survenue durant le week-end. Le banquier a activé ses protocoles de sécurité et travaille avec les autorités compétentes pour restaurer les services. L'institution assure que les clients n'ont subi aucun préjudice, mais recommande de changer leurs mots de passe une fois les services rétablis. La taille et l'origine de l'attaque n'ont pas été divulguées.",
    "lien": "https://www.ransomware.live/id/YmFuY29iYWlldXJvcGEucHRAMjAyNi0xMi0xMQ==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 99
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-15",
    "pays": "CH",
    "domaine": "titlis.ch",
    "groupe": null,
    "resume": "Les Titlisbahnen d'Engelberg ont confirmé avoir été victimes d'une cyberattaque. Leurs ventes de billets en ligne sont actuellement indisponibles, et l'entreprise est uniquement joignable par e-mail en raison de problèmes avec son système téléphonique. Les Titlisbahnen ont assuré que les installations de téléphérique et de remontées mécaniques ne sont pas affectées et fonctionnent normalement. L'article note également une augmentation significative des cyberattaques en Suisse récemment, avec de nombreuses entreprises touchées.",
    "lien": "https://www.ransomware.live/id/dGl0bGlzLmNoQDIwMjYtMTItMTU=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 1
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-16",
    "pays": "AU",
    "domaine": "doppelmayr.com",
    "groupe": null,
    "resume": "Doppelmayr a confirmé avoir subi une cyberattaque, ce qui a entraîné la mise hors ligne de son site web. Les détails précis de l'incident et de ses conséquences sont en cours d'établissement.",
    "lien": "https://www.ransomware.live/id/ZG9wcGVsbWF5ci5jb21AMjAyNi0xMi0xNg==",
    "infostealer_employes": 4,
    "infostealer_utilisateurs": 39
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-13",
    "pays": "DE",
    "domaine": "matrix42.com",
    "groupe": null,
    "resume": "La société Matrix42, un fournisseur de services informatiques basé à Francfort-sur-le-Main, a confirmé avoir subi une cyberattaque sur certains de ses systèmes informatiques internes le dimanche 13 décembre 2026. L'attaque a été repoussée le jour même, et des enquêtes forensiques sont en cours avec l'aide d'experts externes. Bien qu'il n'y ait actuellement aucune indication que les données des clients aient été compromises, il a été établi qu'une partie de la communication par e-mail entre Matrix42 et un sous-groupe de ses clients a pu être compromise. Matrix42 recommande préventivement à ses clients de changer tous leurs mots de passe et de mettre à jour régulièrement les clés d'accès liées à leur environnement Matrix42.",
    "lien": "https://www.ransomware.live/id/bWF0cml4NDIuY29tQDIwMjYtMTItMTM=",
    "infostealer_employes": 5,
    "infostealer_utilisateurs": 42
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-14",
    "pays": "AU",
    "domaine": "allianceairlines.com.au",
    "groupe": null,
    "resume": "Le 14 décembre 2026, la compagnie aérienne australienne Alliance Airlines a détecté une violation de données concernant des informations commerciales et des données personnelles d'employés, d'anciens employés et de prestataires. L'entreprise a immédiatement fait appel à des experts en cybersécurité et a informé le Centre australien de cybersécurité. L'incident n'a affecté aucune donnée client ni passager, et la compagnie a confirmé que les opérations de vol ainsi que les systèmes de sécurité aérienne sont restés totalement sécurisés et opérationnels.",
    "lien": "https://www.ransomware.live/id/YWxsaWFuY2VhaXJsaW5lcy5jb20uYXVAMjAyNi0xMi0xNA==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 5
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-11",
    "pays": "FI",
    "domaine": "callwaves.fi",
    "groupe": null,
    "resume": "Plusieurs entreprises énergétiques finlandaises (Helen, Oulun Energia, Keravan Energia et PKS Sähkönsiirto) ont été affectées par une violation de données ciblant un sous-traitant de services clients externalisés, Call Waves Solutions Finland. Helen indique que les coordonnées de ses clients pourraient avoir été divulguées, concernant des interactions par téléphone ou e-mail en 2025 et 2026. L'incident a eu lieu le vendredi 11 décembre. Les autres entreprises n'ont pas confirmé de risque pour les données de leurs clients, et VSP, la société mère, a indiqué que les services ont été majoritairement rétablis.",
    "lien": "https://www.ransomware.live/id/Y2FsbHdhdmVzLmZpQDIwMjYtMTItMTE=",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-17",
    "date_attaque": "2026-12-14",
    "pays": "IN",
    "domaine": "cinestarmultiplex.in",
    "groupe": null,
    "resume": "Le cinéma CineStar, situé à Vidhyadhar Nagar, Jaipur, a subi une cyberattaque par rançongiciel (ransomware) lundi matin. Les pirates ont verrouillé le serveur principal et le système de fonctionnement du cinéma, et ont également supprimé les fichiers de projection de films ainsi que les données de réservation. Une rançon en cryptomonnaie a été exigée pour déverrouiller le système et récupérer les données. Cet incident a entraîné l'annulation de tous les 8 spectacles sur deux écrans pour la journée.",
    "lien": "https://www.ransomware.live/id/Y2luZXN0YXJtdWx0aXBsZXguaW5AMjAyNi0xMi0xNA==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-11-18",
    "pays": "US",
    "domaine": "allstate.com",
    "groupe": "ExfilSquad",
    "resume": "Allstate a confirmé auprès de la SEC que la panne de ses systèmes aux États-Unis a été causée par des cyberattaques, qu'elle pense avoir été menées avec l'aide de l'intelligence artificielle. Bien que l'entreprise affirme que l'incident n'aura pas d'impact matériel sur sa situation financière, les systèmes ont été mis hors service. Les activités suspectes ont été identifiées le 18 novembre 2026, et la panne est devenue publique juste avant Thanksgiving. L'entreprise propose une aide financière allant jusqu'à 15 000 dollars par agent pour compenser les pertes opérationnelles, mais d'autres acteurs du secteur, comme Athene et MetLife, ont également signalé des incidents de sécurité similaires.",
    "lien": "https://www.ransomware.live/id/YWxsc3RhdGUuY29tQDIwMjYtMTEtMTg=",
    "infostealer_employes": 122,
    "infostealer_utilisateurs": 19972
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-08",
    "pays": "AU",
    "domaine": "health.vic.gov.au",
    "groupe": null,
    "resume": "Six services de santé de Victoria ont été victimes d'une cyberattaque utilisant l'ingénierie sociale. Les pirates ont accédé aux systèmes d'Austin Health en se faisant passer pour du personnel informatique et en convainquant des employés de leur fournir un accès. Cette technique, alertée par l'Australian Signals Directorate (ASD) une semaine auparavant, implique l'usurpation d'identité via des plateformes de messagerie, des appels téléphoniques ou des outils de vidéoconférence. Austin Health a confirmé l'incident lundi, mais n'a pas signalé de perturbation des services. D'autres établissements, tels qu'Albury Wodonga Health et Latrobe Community Health, ont été touchés. Le ministère de la Santé travaille avec les autorités pour enquêter sur ces incidents.",
    "lien": "https://www.ransomware.live/id/aGVhbHRoLnZpYy5nb3YuYXVAMjAyNi0xMi0wOA==",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 66
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "US",
    "domaine": "dosher.org",
    "groupe": null,
    "resume": "L'Hôpital Dosher Memorial, situé à Southport, Caroline du Nord, a subi un incident de cybersécurité qui a entraîné la perte d'accès à ses systèmes de messagerie. L'hôpital a mis en œuvre des procédures de fonctionnement en cas d'interruption pour continuer à prendre en charge les patients. L'incident a été découvert le 14 décembre, et l'hôpital travaillait encore le 15 décembre pour déterminer l'étendue des dégâts et restaurer ses systèmes. Il n'a pas précisé si les informations des patients étaient affectées.",
    "lien": "https://www.ransomware.live/id/ZG9zaGVyLm9yZ0AyMDI2LTEyLTE0",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 0
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-01",
    "pays": "AU",
    "domaine": "awh.org.au",
    "groupe": "2027 Dataleaks",
    "resume": "Albury Wodonga Health a confirmé que les données de son personnel ont été compromises par des pirates informatiques, incluant noms, adresses et numéros de prestataire. Cependant, l'établissement n'a pas encore précisé si des informations de patients ont été exposées. Les analystes forensiques travaillent sur l'étendue de la violation, et plus d'informations sont attendues la semaine suivante. L'établissement a communiqué sur cet incident via son site web.",
    "lien": "https://www.ransomware.live/id/YXdoLm9yZy5hdUAyMDI2LTEyLTAx",
    "infostealer_employes": 1,
    "infostealer_utilisateurs": 12
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "HK",
    "domaine": "eclass.com.hk",
    "groupe": null,
    "resume": "L'application eClass, utilisée par les écoles et les parents à Hong Kong, a subi une suspension complète de son service pendant une journée suite à la détection d'une attaque malveillante. Les écoles ont émis des avis citant des préoccupations de sécurité. L'incident a été découvert le lundi, entraînant une suspension du service le mardi 15 décembre pour permettre des vérifications de sécurité approfondies.",
    "lien": "https://www.ransomware.live/id/ZWNsYXNzLmNvbS5oa0AyMDI2LTEyLTE0",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 13
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-04",
    "pays": "NZ",
    "domaine": "portnelson.co.nz",
    "groupe": null,
    "resume": "Le Port Nelson a détecté une tentative d'accès non autorisé à ses systèmes vendredi dernier et a réussi à la bloquer. Par mesure de précaution, certains services en ligne, tels que les pages sur les conditions portuaires et les horaires de navigation, ont été temporairement suspendus pendant que des vérifications de sécurité sont en cours. Le PDG du port a confirmé que, bien qu'il ait été sous attaque depuis vendredi, aucune intrusion n'a eu lieu et que les opérations portuaires se poursuivent normalement.",
    "lien": "https://www.ransomware.live/id/cG9ydG5lbHNvbi5jby5uekAyMDI2LTEyLTA0",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-15",
    "pays": "GB",
    "domaine": "sainsburys.co.uk",
    "groupe": null,
    "resume": "Sainsbury's a annoncé une violation de données sur son site de commande de repas pour les occasions spéciales. Les informations personnelles de certains clients, telles que les noms, adresses e-mail, adresses résidentielles et numéros de téléphone, ont pu être compromises. L'entreprise a souligné que les mots de passe des clients, les informations du programme de fidélité Nectar et les numéros de carte de paiement n'ont pas été affectés, et que le site principal ainsi que l'application n'ont pas été touchés.",
    "lien": "https://www.ransomware.live/id/c2FpbnNidXJ5cy5jby51a0AyMDI2LTEyLTE1",
    "infostealer_employes": 123,
    "infostealer_utilisateurs": 22449
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "ID",
    "domaine": "biznetgio.com",
    "groupe": null,
    "resume": "PT Biznet Gio Nusantara a subi une cyberattaque par ransomware le 14 décembre 2026, entraînant une panne majeure de ses infrastructures, y compris les services Biznet Gio Cloud. Les activités suspectes ont été détectées le lundi 14 décembre à 06h45 WIB sur un nœud de stockage objet. L'incident a affecté les services GIO Enterprise Cloud (GEC) et d'autres systèmes. Des mesures d'isolement et de limitation du trafic international ont été prises. Bien que certains services, comme NEO DNS et NEO Object Storage, aient été partiellement rétablis, la récupération complète a été progressive, avec des services clés étant déclarés entièrement rétablis le mardi 15 décembre à 10h55 WIB. L'entreprise a fait appel à la firme de cybersécurité indépendante Cisometric pour une enquête forensique et a mentionné une possible perte de données clients sur les services affectés.",
    "lien": "https://www.ransomware.live/id/Yml6bmV0Z2lvLmNvbUAyMDI2LTEyLTE0",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 2497
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-12",
    "pays": "FR",
    "domaine": "cegedim.com",
    "groupe": "Scarlettgroup",
    "resume": "Cegedim a confirmé avoir subi une cyberattaque ciblant un outil d'assistance informatique basé sur Ivanti, entraînant une exfiltration de données. L'incident a été détecté le samedi 12 décembre et le système a été isolé. Le groupe de pirates, ScarlettGroup, revendique l'attaque et annonce l'exfiltration de 84 Go de données contenant potentiellement des dossiers de patients, des coordonnées de professionnels de santé, des factures et des RIB. Les pirates menacent de publier ces fichiers à partir du 18 décembre. Cegedim assure que ses logiciels métiers ne sont pas affectés, mais ne précise pas le nombre de clients ou le volume exact des données.",
    "lien": "https://www.ransomware.live/id/Y2VnZWRpbS5jb21AMjAyNi0xMi0xMg==",
    "infostealer_employes": 119,
    "infostealer_utilisateurs": 685
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-09",
    "pays": "US",
    "domaine": "globecast.com",
    "groupe": "qilin",
    "resume": "Le groupe de télécommunications Orange a confirmé que sa filiale, Globecast, spécialisée dans la diffusion de contenus audiovisuels, a été la cible d'une cyberattaque visant ses systèmes d'information aux États-Unis.",
    "lien": "https://www.ransomware.live/id/Z2xvYmVjYXN0LmNvbUAyMDI2LTEyLTA5",
    "infostealer_employes": 5,
    "infostealer_utilisateurs": 29
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "US",
    "domaine": "sdcourt.ca.gov",
    "groupe": null,
    "resume": "Le tribunal supérieur de San Diego a subi une perturbation de certains services en ligne, attribuée à une vulnérabilité de serveur web Microsoft nommée NemesIIS. Le personnel informatique a stoppé l'activité et restauré plusieurs serveurs. Le tribunal a précisé que les calendriers judiciaires n'ont pas été affectés, mais a averti que certaines applications pourraient rester hors ligne pendant les réparations. Il n'y a pas eu de confirmation de compromission de données sensibles.",
    "lien": "https://www.ransomware.live/id/c2Rjb3VydC5jYS5nb3ZAMjAyNi0xMi0xNA==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "US",
    "domaine": "spokane.edu",
    "groupe": null,
    "resume": "Les collèges de Spokane, situés dans l'est de Washington, ont subi une perturbation de leurs sites web et de leurs services téléphoniques suite à un incident de sécurité réseau survenu le dernier jour du trimestre d'automne. En raison de cette panne, les enseignants ont été instruits d'imprimer les relevés de notes depuis la plateforme Canvas. L'incident a affecté les deux établissements, Spokane Community College et Spokane Falls Community College, et le district n'a pas précisé la cause, la durée de la perturbation, ni si des données d'étudiants ou d'employés ont été compromises.",
    "lien": "https://www.ransomware.live/id/c3Bva2FuZS5lZHVAMjAyNi0xMi0xNA==",
    "infostealer_employes": 103,
    "infostealer_utilisateurs": 34
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-11-18",
    "pays": "US",
    "domaine": "metlife.com",
    "groupe": "ransomhub",
    "resume": "MetLife a confirmé que des cybercriminels ont volé des données de clients particuliers aux États-Unis lors d'une cyberattaque survenue le 18 novembre. Les informations exposées concernent le portail de bénéfices de groupe utilisé par les clients américains pour gérer leurs assurances santé et dentaires. L'entreprise a déclaré que cet incident n'a pas affecté sa capacité à fournir des prestations, mais n'a pas précisé la nature des données compromises ni le nombre de personnes à notifier.",
    "lien": "https://www.ransomware.live/id/bWV0bGlmZS5jb21AMjAyNi0xMS0xOA==",
    "infostealer_employes": 215,
    "infostealer_utilisateurs": 13603
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-15",
    "pays": "CH",
    "domaine": "fenaco-gof.ch",
    "groupe": null,
    "resume": "Les filiales UFA et Melior ont subi des perturbations dans leurs services numériques suite à une cyberattaque ciblant Fenaco. Les clients n'ont pas pu accéder aux applications web, et les boutiques en ligne étaient hors service. Les attaquants auraient pénétré les systèmes informatiques en amont via des applications web accessibles au public, potentiellement en exploitant des vulnérabilités automatisées par des agents d'IA. Les systèmes affectés ont été rapidement isolés pour empêcher une propagation. Les livraisons sont assurées, mais l'impact financier et l'étendue des fuites de données sont en cours d'investigation. Les services en ligne sont en cours de remise en service.",
    "lien": "https://www.ransomware.live/id/ZmVuYWNvLWdvZi5jaEAyMDI2LTEyLTE1",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-09",
    "pays": "LU",
    "domaine": "igss.gouvernement.lu",
    "groupe": null,
    "resume": "Le gouvernement luxembourgeois a été victime d'une intrusion par des pirates informatiques via une vulnérabilité critique dans un logiciel Microsoft, nommée \"NemesIIS\". L'attaque a eu lieu le 9 décembre, exploitant une faille que Microsoft avait corrigée le 8 décembre. Les attaquants ont accédé initialement à un serveur de l'Inspection générale de la sécurité sociale (IGSS) avant de se propager à d'autres serveurs administratifs. Les systèmes affectés ont été isolés et sont en cours d'examen. Les autorités, incluant le renseignement et l'armée, mènent une enquête pour déterminer l'étendue des dégâts et si des données ont été volées.",
    "lien": "https://www.ransomware.live/id/aWdzcy5nb3V2ZXJuZW1lbnQubHVAMjAyNi0xMi0wOQ==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-11",
    "pays": "DE",
    "domaine": "peakwork.com",
    "groupe": null,
    "resume": "L'interruption du système de voyage Sabre Vacations est due à un incident de sécurité informatique chez Peakwork, prestataire de services IT pour Sabre. Des accès non autorisés ont été obtenus sur une plateforme gérée par Peakwork, affectant les données d'un cercle limité de partenaires B2B, y compris potentiellement leurs données clients et de réservation. Il n'y a pas d'indication d'accès aux données de paiement ou de passeport. Peakwork a immédiatement bloqué les systèmes, informé les partenaires concernés et déposé une plainte auprès des autorités.",
    "lien": "https://www.ransomware.live/id/cGVha3dvcmsuY29tQDIwMjYtMTItMTE=",
    "infostealer_employes": 5,
    "infostealer_utilisateurs": 27
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-13",
    "pays": "US",
    "domaine": "cityofomaha.org",
    "groupe": null,
    "resume": "Un incident de cybersécurité est en cours et affecte les systèmes informatiques de la ville d'Omaha et du comté de Douglas. Les services touchés pourraient nécessiter plusieurs semaines pour être rétablis. Les pannes ont commencé dimanche et affectent les applications informatiques et les services téléphoniques. L'enquête est active et menée en collaboration avec les agences locales et le FBI. Les systèmes de sécurité publique, y compris le 911, restent opérationnels.",
    "lien": "https://www.ransomware.live/id/Y2l0eW9mb21haGEub3JnQDIwMjYtMTItMTM=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 8
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-15",
    "pays": "US",
    "domaine": "bn.com",
    "groupe": null,
    "resume": "Barnes & Noble Press a mis son site d'auto-édition hors ligne suite à un incident de cybersécurité chez un partenaire. Les auteurs n'ont pas pu télécharger de livres, modifier des projets ou consulter les rapports de vente. Bien que les ventes et l'impression des livres existants puissent se poursuivre, les informations de compte et de paiement des auteurs n'auraient pas été compromises. Un autre incident, lié à une faille chez Yotpo, a exposé des informations de contact et de commande pour les clients de B&N. Les systèmes de Barnes & Noble Press n'ont pas précisé la cause de la compromission.",
    "lien": "https://www.ransomware.live/id/Ym4uY29tQDIwMjYtMTItMTU=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 11
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "AU",
    "domaine": "msq.qld.gov.au",
    "groupe": null,
    "resume": "Suite à plusieurs incidents de cybersécurité affectant le gouvernement du Queensland, le Système d'Information Géographique (SIG) de Maritime Safety Queensland a été mis hors ligne par mesure de précaution. L'incident a été signalé le lundi 14 décembre, et le SIG devrait rester inaccessible au moins jusqu'au mercredi 16 décembre. D'autres agences gouvernementales ont également été touchées, notamment par une tentative de hameçonnage au sein du Département de la Justice et un incident chez TAFE Queensland.",
    "lien": "https://www.ransomware.live/id/bXNxLnFsZC5nb3YuYXVAMjAyNi0xMi0xNA==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-05",
    "pays": "AR",
    "domaine": "cnrt.gob.ar",
    "groupe": null,
    "resume": "La Commission nationale de régulation des transports (CNRT) a confirmé avoir été victime d'une cyberattaque qui a entraîné la suspension de son site web. Cet incident a compliqué la gestion des billets pour les personnes en situation de handicap, entraînant de longues files d'attente dans les gares routières de Córdoba. Le service devrait être rétabli dans les 48 à 72 prochaines heures. En attendant, des solutions alternatives ont été mises en place : contact par téléphone ou accueil en personne dans les bureaux de la CNRT à Retiro et à Córdoba.",
    "lien": "https://www.ransomware.live/id/Y25ydC5nb2IuYXJAMjAyNi0xMi0wNQ==",
    "infostealer_employes": 40,
    "infostealer_utilisateurs": 381
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "US",
    "domaine": "scsc.school",
    "groupe": null,
    "resume": "La Silver Creek School Corporation, un district scolaire du sud de l'Indiana, a été victime d'une cyberattaque survenue après minuit le 14 décembre. Suite à cet incident, l'école est passée à l'apprentissage asynchrone pour le 15 décembre. Bien que les systèmes Google Cloud, y compris les informations des élèves et les systèmes téléphoniques, soient intacts, l'attaque a potentiellement infecté tous les appareils Windows du réseau et a affecté l'authentification, y compris les badges d'accès. Les administrateurs ont signalé des progrès significatifs dans la restauration des systèmes, mais certains services restent temporairement indisponibles.",
    "lien": "https://www.ransomware.live/id/c2NzYy5zY2hvb2xAMjAyNi0xMi0xNA==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-06",
    "pays": "SG",
    "domaine": "changiairport.com",
    "groupe": null,
    "resume": "Le Groupe de l'Aéroport de Changi (CAG) enquête sur une cyberattaque qui a entraîné la fuite des données de passeport d'environ 1,7 million de passagers. L'incident, découvert le 6 décembre, concernait un accès non autorisé à un environnement de calcul basé sur le cloud hébergeant des systèmes de support, sans affecter les systèmes critiques de l'aéroport. Les données extraites incluent des informations de passeport liées aux réservations de vols, mais aucune information de carte de crédit ou bancaire n'a été compromise. Le CAG a pris des mesures pour contenir la situation et a informé les autorités. Les agences gouvernementales de Singapour, telles que l'Autorité de l'aviation civile et la Commission de protection des données personnelles, ont pris connaissance de l'incident.",
    "lien": "https://www.ransomware.live/id/Y2hhbmdpYWlycG9ydC5jb21AMjAyNi0xMi0wNg==",
    "infostealer_employes": 5,
    "infostealer_utilisateurs": 1959
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-13",
    "pays": "FR",
    "domaine": "floa.com",
    "groupe": null,
    "resume": "FLOA, spécialiste du paiement fractionné et filiale du groupe BNP Paribas, a confirmé un vol de données personnelles affectant certains de ses clients. Un tiers malveillant a accédé à des informations nominatives et a extrait les coordonnées bancaires (numéros IBAN) de ces clients. FLOA a identifié l'origine de l'incident et pris des mesures de sécurité, mais le nombre de clients concernés n'a pas été communiqué. Les données compromises incluent les noms, prénoms et IBAN, mais pas les identifiants de connexion, mots de passe ou numéros de cartes bancaires. Bien qu'aucune utilisation frauduleuse n'ait été détectée à ce stade, les données volées présentent un risque d'exploitation pour des tentatives de prélèvements frauduleux, d'usurpation d'identité ou d'escroqueries au faux conseiller bancaire. Cet incident s'inscrit dans une série de cyberattaques récentes touchant des acteurs du secteur financier français.",
    "lien": "https://www.ransomware.live/id/ZmxvYS5jb21AMjAyNi0xMi0xMw==",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 519
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-12",
    "pays": "US",
    "domaine": "brhc.org",
    "groupe": null,
    "resume": "Le Bothwell Regional Health Center, situé à Sedalia, Missouri, a mis hors ligne ses systèmes, y compris le portail patient MyBothwellHealth, pour enquêter sur une possible menace de cybersécurité. L'incident a entraîné une interruption de l'accès aux résultats de tests et aux dossiers médicaux en ligne. L'hôpital a conseillé aux patients de maintenir leurs rendez-vous et de contacter le 911 en cas d'urgence. Il n'a pas précisé si des données de patients ont été compromises ni quand les systèmes seront rétablis.",
    "lien": "https://www.ransomware.live/id/YnJoYy5vcmdAMjAyNi0xMi0xMg==",
    "infostealer_employes": 2,
    "infostealer_utilisateurs": 8
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-08",
    "pays": "CH",
    "domaine": "swissgolf.ch",
    "groupe": null,
    "resume": "Swiss Golf a confirmé un cyberattaque sur sa plateforme MySwissGolf, survenue début décembre. Les données personnelles de près de 15 600 golfeurs ont été volées, incluant les coordonnées de contact ainsi que les informations sur le handicap et le jeu. Cependant, les mots de passe et les données de paiement n'ont pas été compromis. Le club travaille avec des spécialistes informatiques pour gérer l'incident et renforcer la sécurité. Swiss Golf conseille aux utilisateurs de rester vigilants face aux tentatives de phishing, car les fraudeurs peuvent utiliser les informations volées pour paraître plus crédibles.",
    "lien": "https://www.ransomware.live/id/c3dpc3Nnb2xmLmNoQDIwMjYtMTItMDg=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 13
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-11",
    "pays": "CH",
    "domaine": "ti8m.com",
    "groupe": null,
    "resume": "Suite à une cyberattaque, la plateforme numérique intercantonale eFJ2, utilisée pour la gestion de la pêche et de la chasse dans les cantons de Saint-Gall, Thurgovie, Zurich, Berne, Soleure et Schwyz, maintenue et exploitée par ti&m AG, a été mise hors service depuis le 11 décembre. La mise à l'arrêt a été prise à titre préventif le 11 décembre. L'étendue de l'attaque et si des données ont été exfiltrées font encore l'objet d'enquêtes.",
    "lien": "https://www.ransomware.live/id/dGk4bS5jb21AMjAyNi0xMi0xMQ==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-15",
    "pays": "US",
    "domaine": "mvths.org",
    "groupe": null,
    "resume": "En raison d'un incident de cybersécurité affectant son réseau, la Mount Vernon Township High School, située à Mount Vernon, Illinois, a basculé sur un mode d'apprentissage à distance pour le 15 décembre. Les élèves utiliseront leurs Chromebooks pour se connecter à Google Classroom à 8h10. Les responsables de l'école n'ont fourni aucun détail supplémentaire sur la nature ou l'étendue de cet incident.",
    "lien": "https://www.ransomware.live/id/bXZ0aHMub3JnQDIwMjYtMTItMTU=",
    "infostealer_employes": 0,
    "infostealer_utilisateurs": 4
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-15",
    "pays": "ES",
    "domaine": "nuek.com",
    "groupe": null,
    "resume": "Nuek, la société technologique de paiements de Minsait (filiale d'Indra), a enregistré un incident de cybersécurité affectant la disponibilité de son service pour certains clients. Suite à la découverte de l'incident, des protocoles de sécurité ont été activés, entraînant une interruption préventive du service. Les analyses préliminaires n'ont révélé aucune preuve d'accès non autorisé ni d'extraction d'informations sensibles, bien que l'enquête soit toujours en cours. Les équipes travaillent à la récupération progressive des services, dont certains ont déjà été rétablis.",
    "lien": "https://www.ransomware.live/id/bnVlay5jb21AMjAyNi0xMi0xNQ==",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-14",
    "pays": "CH",
    "domaine": "swica.ch",
    "groupe": null,
    "resume": "La caisse maladie Swica a été victime d'une cyberattaque exploitant une faille de sécurité chez un fournisseur de services externe. Les pirates ont accédé à des informations internes non sensibles concernant des employés et des documents internes peu confidentiels. Swica a confirmé que les données des assurés et les systèmes centraux de l'entreprise n'ont pas été affectés. Les vulnérabilités chez les fournisseurs externes ont été corrigées et les enquêtes se poursuivent.",
    "lien": "https://www.ransomware.live/id/c3dpY2EuY2hAMjAyNi0xMi0xNA==",
    "infostealer_employes": 3,
    "infostealer_utilisateurs": 315
   },
   {
    "date": "2026-12-16",
    "date_attaque": "2026-12-15",
    "pays": "DE",
    "domaine": "neukirchener.de",
    "groupe": null,
    "resume": "Le Neukirchener Erziehungsverein, situé à Neukirchen-Vluyn, a été victime d'une cyberattaque qui a touché ses systèmes téléphoniques, ses e-mails et ses réseaux internes. L'incident a eu lieu dans la nuit du mardi 15 décembre. Les autorités locales et le bureau du crime régional ont ouvert une enquête. Les services de téléphone des téléphones professionnels ne sont pas affectés, et des numéros de remplacement ont été publiés pour la centrale, les soins, l'éditeur et la librairie.",
    "lien": "https://www.ransomware.live/id/bmV1a2lyY2hlbmVyLmRlQDIwMjYtMTItMTU=",
    "infostealer_employes": null,
    "infostealer_utilisateurs": null
   }
  ]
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
  "titre": "456 victimes de rançongiciels revendiquées en 7 jours",
  "texte": [
   "Entre le 14 décembre et le 20 décembre, 63 groupes de rançongiciels ont publié 456 nouvelles victimes sur leurs sites de fuite (+6 % par rapport à la semaine d'avant). Le plus actif, 2027 Dataleaks, en revendique 86 à lui seul (19 %).",
   "Les États-Unis restent la cible n°1 avec 188 victimes, et la France arrive 5e avec 13 organisations touchées (contre 4 la semaine d'avant). En France, les secteurs touchés : commerce, industrie, finance & assurance.",
   "Secteurs les plus visés : services aux entreprises (75) et santé (55).",
   "Côté failles, la CISA a ajouté 37 vulnérabilités activement exploitées à son catalogue (377 depuis janvier). Mitel en concentre 8.",
   "Enfin, au moins 100 cyberattaques ont été confirmées publiquement (presse, communiqués) cette semaine."
  ],
  "auto": true
 }
};
