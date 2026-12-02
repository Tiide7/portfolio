// =========================================================================
// FICHIER DE TES PROJETS — MODIFIE UNIQUEMENT CE FICHIER POUR EN AJOUTER
// =========================================================================

const MES_PROJETS = [
    {
        id: "vlan",
        numero: "01",
        titreCarte: "Architecture VLAN & ACL",
        sousTitreCarte: "TP R1.03 — Réseaux locaux sur baie Cisco",
        badges: ["Switchs Cisco", "VLAN", "ACL", "Linux / Windows"],
        imageCouverture: "images/baie-brassage.jpg",

        // Contenu affiché quand on clique sur le projet
        kicker: "PROJET 01 • RESSOURCE R1.03 — RÉSEAUX LOCAUX (COMPÉTENCES ADMINISTRER & CONNECTER)",
        titreComplet: "Segmentation VLAN, lien Trunk 802.1Q et sécurisation VTY sur baie Cisco",
        badgesDetail: ["Switchs Cisco", "VLAN & Trunk", "ACL Standard", "Linux & Windows", "Travail en binôme"],

        presentation: "Réalisé en binôme directement sur <strong>matériel physique dans la baie de TP</strong> (deux commutateurs Cisco 28 ports Gigabit et 6 postes clients sous Linux et Windows), ce projet avait pour but de segmenter un réseau local en 4 VLANs distincts afin d'isoler les flux par catégories d'utilisateurs et de verrouiller l'accès d'administration des switchs.",

        tableau: {
            entetes: ["VLAN", "Nom", "Sous-réseau", "Interfaces", "Postes"],
            lignes: [
                ["VLAN 10", "personnels", "172.17.10.0/24", "Gi1/0/11 – 17", "PC1 & PC4 (Windows)"],
                ["VLAN 20", "etudiants", "172.17.20.0/24", "Gi1/0/18 – 24", "PC2 & PC5 (Linux)"],
                ["VLAN 30", "invites", "172.17.30.0/24", "Gi1/0/6 – 10", "PC3 & PC6 (Linux)"],
                ["VLAN 99", "gestion (natif)", "172.17.99.0/24", "Gi1/0/2 – 5", "Administration (.23 / .30)"]
            ]
        },

        techniqueTexte: "Après avoir vérifié que les commutateurs étaient vierges et désactivé tous les ports inutilisés par sécurité (<code>shutdown</code>), j'ai configuré les VLANs, le lien multi-VLAN <strong>IEEE 802.1Q</strong> entre SW1 et SW2 (avec le VLAN 99 comme VLAN natif), puis restreint l'accès Telnet grâce à une <strong>ACL standard</strong> :",

        code: `SW1(config)# interface gi1/0/1
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk allowed vlan 10,20,30,99
SW1(config-if)# switchport trunk native vlan 99

SW1(config)# access-list 1 permit 172.17.99.0 0.0.0.255
SW1(config)# line vty 0 15
SW1(config-line)# access-class 1 in`,

        galeres: [
            {
                titre: "1. Les commandes du sujet ne passaient pas sur les switchs",
                texte: "Le sujet indiquait des ports FastEthernet (<code>fa0/1-24</code>), mais nos vrais switchs avaient 28 ports Gigabit (<code>gi1/0/1-28</code>). J'ai diagnostiqué les interfaces avec <code>show ip interface brief</code> et transposé toute la configuration."
            },
            {
                titre: "2. Erreur d'adressage IP sous Linux",
                texte: "En configurant les cartes réseau en ligne de commande, l'oubli du mot-clé <code>dev</code> dans <code>ip addr add</code> renvoyait une erreur. J'ai corrigé avec <code>sudo ip addr add 172.17.30.23/24 dev eno1</code> et contrôlé avec <code>ip a</code>."
            },
            {
                titre: "3. Comprendre pourquoi un ping échoue après changement de VLAN",
                texte: "En basculant PC1 dans le VLAN 20 sans changer son IP (<code>172.17.10.21</code>), le ping vers PC2 (<code>172.17.20.22</code>) restait bloqué : il a fallu réaligner le niveau 2 (VLAN) et le niveau 3 (sous-réseau IP)."
            }
        ],

        appris: [
            {
                titre: "Manipuler du vrai matériel en baie",
                texte: "Câbler physiquement la baie, gérer les ports console et adapter les commandes à la réalité du matériel plutôt que de suivre aveuglément un énoncé."
            },
            {
                titre: "Distinguer Niveau 2 et Niveau 3",
                texte: "Comprendre concrètement comment les VLANs isolent les domaines de diffusion et comment l'étiquetage 802.1Q permet de faire transiter plusieurs réseaux sur un seul câble Trunk."
            },
            {
                titre: "Réflexe de sécurité réseau",
                texte: "Ne jamais laisser le VLAN 1 par défaut comme VLAN natif ou d'administration, et toujours filtrer les accès distants (VTY) par ACL."
            }
        ],

        captures: [
            {
                image: "images/baie-brassage.jpg",
                legende: "Installation physique et brassage des câbles RJ45 sur les deux commutateurs Cisco de la baie."
            },
            {
                image: "images/show-trunk.png",
                legende: "Vérification du lien multi-VLAN avec <code>show interfaces trunk</code> : Gi1/0/1 actif en 802.1Q avec VLAN natif 99."
            },
            {
                image: "images/test-acl.png",
                legende: "Test de connectivité inter-switch sur le VLAN de gestion 99 (<code>ping 172.17.99.12</code> réussi à 100 %)."
            }
        ],

        reflexivite: [
            {
                tag: "01 • Persévérance",
                titre: "Ne pas lâcher quand rien ne marche comme sur le papier",
                texte: "Au début du TP, plusieurs commandes de l'énoncé étaient rejetées par les commutateurs et certains pings échouaient sans raison évidente. J'ai dû garder mon calme, chercher l'origine de chaque blocage et persévérer jusqu'à ce que tout fonctionne."
            },
            {
                tag: "02 • Rigueur & Patience",
                titre: "Avancer étape par étape sans brûler les vérifications",
                texte: "Sur du vrai matériel, un seul câble mal placé ou une interface oubliée bloque tout le réseau. Ce projet m'a appris à être beaucoup plus méthodique et patient, en vérifiant chaque étape avant de passer à la suivante."
            },
            {
                tag: "03 • Travail d'équipe",
                titre: "S'organiser et communiquer en binôme",
                texte: "Travailler à deux sur la même baie demande de bien se répartir les tâches entre les postes et les switchs, de se synchroniser sur les adresses IP et d'expliquer clairement ce qu'on fait pour éviter les erreurs."
            },
            {
                tag: "04 • Prise de recul",
                titre: "Comprendre le sens derrière la technique",
                texte: "Avec du recul, ce TP m'a montré que l'important n'est pas de retenir des commandes par cœur, mais de comprendre la logique du réseau et de savoir s'adapter face à un problème concret."
            }
        ]
    }

    // Pour ajouter un projet 02 plus tard, copie le bloc { ... } ci-dessus,
    // mets une virgule après l'accolade fermante } et colle le nouveau bloc ici !
];
