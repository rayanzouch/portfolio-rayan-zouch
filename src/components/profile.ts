export type LanguageProps = { fr: boolean }

export const profile = {
  email: 'rayan.zouch12@gmail.com',
  phone: '+33 6 47 07 46 42',
  github: 'https://github.com/rayanzouch',
  linkedin: 'https://www.linkedin.com/in/rayan-zouch/',
  resume: '/Resume_Rayan_ZOUCH.pdf',
  city: 'Paris, France',
  name: 'Rayan Zouch',
}

export function introduction(fr: boolean) {
  return {
    title: fr ? 'Ingénieur Cloud & Infrastructure' : 'Cloud & Infrastructure Engineer',
    status: fr ? 'Ouvert aux opportunités' : 'Open to work',
    bio: fr
      ? 'Chez Amazon, j’ai géré les réseaux de deux centres logistiques et développé un outil de supervision sur AWS.'
      : 'At Amazon, I managed networks for two fulfillment centers and built a printer monitoring tool on AWS.',
  }
}

export function positions(fr: boolean) {
  return [
    {
      company: 'Amazon', city: 'Lyon', role: 'IT Support Engineer',
      period: fr ? 'Juin 2026 – Sept. 2026' : 'Jun 2026 – Sep 2026',
      summary: fr
        ? 'Exploitation des réseaux et des systèmes de deux centres logistiques en activité 24 h/24.'
        : 'Managed network and IT operations across two fulfillment centers running 24/7.',
      details: fr ? [
        'Pour les ouvertures de sites, j’ai vérifié le réseau de bout en bout, du câblage et des points d’accès Wi-Fi aux commutateurs et routeurs SD-WAN.',
        'En astreinte, j’ai diagnostiqué des incidents critiques avec les équipes réseau et production, rétabli le service et recherché les causes des pannes.',
      ] : [
        'Helped bring new sites online by configuring and testing routers, SD-WAN links, switches, wireless access points and structured cabling.',
        'Joined the on-call rotation for critical incidents, working with network engineers and operations teams to restore service and identify root causes.',
      ],
    },
    {
      company: 'Amazon', city: 'Augny', role: 'IT Support Engineer Intern',
      period: fr ? 'Mai 2025 – Nov. 2025' : 'May 2025 – Nov 2025',
      summary: fr
        ? 'Déploiement de réseaux industriels et développement d’un outil de supervision sur AWS.'
        : 'Deployed industrial networks and built an AWS monitoring tool for production printers.',
      details: fr ? [
        'J’ai conçu la topologie réseau et coordonné le câblage et la configuration des commutateurs pour huit machines automatisées.',
        'J’ai piloté le déploiement de 42 stations de production sur trois étages. La capacité du site est passée de 550 000 à 625 000 unités par jour.',
        'Sur une ligne d’emballage automatisée, j’ai configuré les pare-feu industriels et les commutateurs qui relient les machines.',
      ] : [
        'Designed the network topology for eight automated machines and coordinated cabling and switch configuration with vendors and operations teams.',
        'Led the rollout of 42 production stations across three floors as the site expanded capacity from 550,000 to 625,000 units per day.',
        'Configured industrial firewalls and switches to connect machines on an automated packaging line.',
      ],
    },
    {
      company: 'PwC', city: 'Neuilly-sur-Seine', role: 'Cyber Threat Analyst Intern',
      period: fr ? 'Avr. 2024 – Sept. 2024' : 'Apr 2024 – Sep 2024',
      summary: fr
        ? 'Veille quotidienne sur les cybermenaces et présentation des risques aux équipes de sécurité.'
        : 'Analyzed emerging cyber threats and briefed security teams on what to prioritize.',
      details: fr ? [
        'Dans ThreatQ, j’ai recoupé les informations sur les campagnes de logiciels malveillants, les vulnérabilités et les groupes qui les exploitent.',
        'Chaque semaine, j’ai rédigé une synthèse et présenté mes conclusions à la direction sécurité de PwC et aux membres du CIX-A.',
      ] : [
        'Used ThreatQ to connect malware campaigns, vulnerabilities and threat actors in daily intelligence updates.',
        'Wrote weekly reports and presented findings to PwC security leadership and members of the CIX-A association.',
      ],
    },
  ]
}

export function projects(fr: boolean) {
  return [
    {
      id: 'monitoring', title: 'AWS Printer Monitoring',
      category: fr ? 'Supervision IoT' : 'IoT monitoring',
      description: fr
        ? 'Repérer les signes de défaillance des imprimantes industrielles avant un arrêt de production.'
        : 'A dashboard that helps operators spot printer faults before they interrupt a production line.',
      stack: ['Python', 'AWS IoT Core', 'Lambda', 'DynamoDB'],
      story: fr
        ? 'Dans un centre logistique, une imprimante en panne peut bloquer tout un poste. Chez Amazon, j’ai développé un prototype pour centraliser l’état du parc et aider les équipes à intervenir plus tôt.'
        : 'A single failed label printer can stall a packing station. At Amazon, I built a prototype that gave the team a single view of printer health so they could intervene earlier.',
      steps: fr ? [
        ['Collecte', 'Un agent Python relève les métriques et les transmet à AWS IoT Core via MQTT sur TLS.'],
        ['Traitement', 'Une fonction Lambda traite les messages et enregistre les données des imprimantes dans DynamoDB.'],
        ['Supervision', 'Le tableau de bord distribué via CloudFront permet à l’équipe de repérer les anomalies.'],
      ] : [
        ['Collection', 'A Python agent collects device telemetry and publishes it to AWS IoT Core using MQTT over TLS.'],
        ['Processing', 'A Lambda function processes incoming messages and writes device readings to DynamoDB.'],
        ['Monitoring', 'The team can spot anomalies across devices in a dashboard served through CloudFront.'],
      ],
    },
    {
      id: 'autoclipper', title: 'AutoClipper',
      category: fr ? 'Vision par ordinateur' : 'Computer vision',
      description: fr
        ? 'Un bot Discord qui transforme des clips Twitch en vidéos verticales sous-titrées.'
        : 'A Discord bot that turns Twitch clips into vertical videos with synchronized captions.',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'FFmpeg'],
      story: fr
        ? 'Pour passer d’un stream horizontal à une vidéo verticale, il faut retrouver la webcam du streamer, recadrer le jeu puis caler les sous-titres. J’ai automatisé ces trois étapes à partir d’un lien Twitch envoyé dans Discord.'
        : 'Turning a stream into a short video means locating the webcam, reframing the game and timing subtitles. I automated those steps so a creator can start with a Twitch link in Discord.',
      steps: fr ? [
        ['Détection', 'YOLOv8 repère la webcam sur plusieurs images. Le bot compare les résultats pour stabiliser le cadrage.'],
        ['Montage', 'OpenCV et FFmpeg placent la webcam au-dessus du jeu dans un cadre vertical au format 9:16.'],
        ['Sous-titrage', 'AssemblyAI transcrit la voix, avec Whisper en secours. Le bot synchronise les mots puis renvoie la vidéo.'],
      ] : [
        ['Detection', 'YOLOv8 locates the webcam across multiple frames. The bot compares detections to choose a stable crop.'],
        ['Composition', 'OpenCV and FFmpeg arrange the webcam above the game footage in a vertical 9:16 frame.'],
        ['Captions', 'AssemblyAI transcribes the audio, with Whisper as a fallback. The bot syncs captions word by word and returns the video.'],
      ],
    },
  ]
}

export function skillGroups(fr: boolean) {
  return [
    { title: fr ? 'Cloud et systèmes' : 'Cloud & systems', tools: ['AWS', 'Linux', 'Docker', 'Terraform', 'Kubernetes'] },
    { title: fr ? 'Réseaux' : 'Networking', tools: ['TCP/IP', 'DNS', 'DHCP', 'VLANs', 'SD-WAN', 'Cisco IOS'] },
    { title: fr ? 'Automatisation' : 'Automation', tools: ['Python', 'Bash', 'SQL', 'Git', 'CI/CD'] },
    { title: fr ? 'Sécurité' : 'Security', tools: ['IAM', fr ? 'Pare-feu' : 'Firewalls', 'ThreatQ', fr ? 'Réponse aux incidents' : 'Incident response'] },
  ]
}

export function qualifications(fr: boolean) {
  return [
    { title: 'AWS Certified Solutions Architect – Associate', date: fr ? 'Oct. 2026' : 'Oct 2026' },
    { title: 'AWS Certified Cloud Practitioner', date: fr ? 'Nov. 2025' : 'Nov 2025' },
    {
      title: 'AWS Academy', date: '',
      detail: 'Cloud Architecting · Cloud Foundations',
    },
    {
      title: 'ECE Paris', date: '2020 – 2025',
      detail: fr ? 'Diplôme d’ingénieur en systèmes d’information et cybersécurité' : 'Engineering degree in Information Systems and Cybersecurity',
    },
  ]
}
