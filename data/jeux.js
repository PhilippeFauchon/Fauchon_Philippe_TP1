const listeJeux = [
    
    //Au pays des merveilles
    {
        id: 1,
        titre: "Au pays des merveilles",
        auteur: "Ihasina Joanna Jacky",
        description: "Sortez du pays des merveilles en aidant ses habitants !",
        etiquettes: ["Conte de fées", "Logique", "Casse-têtes"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Au pays des merveilles",
        lien: ""
    },
    
    //Billy & Mini
    {
        id: 2,
        titre: "Billy & Mini",
        auteur: "Cedryck Paquette",
        description: "Billy & Mini est un jeu éducatif de logique, qui explore les thèmes de l'entraide et de l'amitié dans une ambiance ludique et amusante.",
        etiquettes: ["Casse-tête", "Logique", "Animaux"],
        vignette: "paquette-cedryck-vignette.jpg",
        alt: "Vignette du jeu Billy & Mini",
        lien: "https://h26-2j2.github.io/Paquette_Cedryck_TravailPratique/"
    },
    
    //Bloc et sable
    {
        id: 3,
        titre: "Bloc et sable",
        auteur: "Cédric Leclerc",
        description: "Un jeu calme portant sur des blocs de construction où la seule limite est la créativité.",
        etiquettes: ["Bloc", "Créativité", "Relaxant"],
        vignette: "leclerc-cedric-vignette.jpg",
        alt: "Vignette du jeu Bloc et sable",
        lien: "https://h26-2j2.github.io/Leclerc_Cedric_TP/"
    },
    
    //Boîte à gogo
    {
        id: 4,
        titre: "Boîte à gogo",
        auteur: "Léonie Cantegrel",
        description: "Aidez le livreur à remettre des colis de taille, forme et couleur différentes à la personne à laquelle il est destiné.",
        etiquettes: ["Puzzle", "Éducatif", "Logique"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Boîte à gogo",
        lien: "https://h26-2j2.github.io/CantegrelLeonie_TravailPratique/"
    },
    
    //Choisis ta route
    {
        id: 5,
        titre: "Choisis ta route",
        auteur: "Minh-lee Ho",
        description: "Choisis le chemin le plus court en cliquant sur la route qui a le moins de carrés.",
        etiquettes: ["Voiture", "Choix", "Comptage"],
        vignette: "ho-minh-lee-vignette.png",
        alt: "Vignette du jeu Choisis ta route",
        lien: "https://h26-2j2.github.io/Tp1-volet-2/"
    },
    
    //ChromaC
    {
        id: 6,
        titre: "ChromaC",
        auteur: "Véronika Vong",
        description: "Un nouveau scientifique doit étudier comment les couleurs se mélangent. Son supérieur lui donne différents objets colorés pour explorer leurs effets.",
        etiquettes: ["Couleur", "Exploration", "Relaxe"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu ChromaC",
        lien: "https://h26-2j2.github.io/vv_TravailPratique/"
    },
    
    //Colorami
    {
        id: 7,
        titre: "Colorami",
        auteur: "Étienne Minville",
        description: "Jeu éducatif pour les enfants de 2 à 5 ans : triez différentes formes dans leurs bacs appropriés en cliquant et glissant à l'aide de la souris.",
        etiquettes: ["Éducatif", "Formes"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Colorami",
        lien: "https://h26-2j2.github.io/Minville_Etienne_Colorami/"
    },
    
    //Coul-mot
    {
        id: 8,
        titre: "Coul-mot",
        auteur: "Imane Mechali",
        description: "Retournez les poissons à leur famille ! Attrapez la bonne couleur de poisson grâce à l'hameçon pour le ramener chez les siens.",
        etiquettes: ["Correspondance", "Couleurs", "Interactif"],
        vignette: "imane-mechali-vignette.png",
        alt: "Vignette du jeu Coul-mot",
        lien: ""
    },
    
    //Electro
    {
        id: 9,
        titre: "Electro",
        auteur: "Jad Razouani",
        description: "Alignez des composantes électriques dans des circuits pour les compléter.",
        etiquettes: ["Électricité", "Logique", "Casse-tête"],
        vignette: "razouani-jad-vignette.jpg",
        alt: "Vignette du jeu Electro",
        lien: "https://h26-2j2.github.io/Razouani-Jad_TravailPratique"
    },
    
    //Ferrallibra
    {
        id: 10,
        titre: "Ferrallibra",
        auteur: "Shen Dumas",
        description: "Retrouvez des animaux en cavale pour les réhabiliter dans leurs habitats naturels. Inspiré du gameplay Pokémon, ce RPG éducatif se déroule dans un environnement joyeux et scientifiquement correct.",
        etiquettes: ["Exploration", "Animaux", "RPG"],
        vignette: "dumas-shen-vignette.png",
        alt: "Vignette du jeu Ferrallibra",
        lien: "https://h26-2j2.github.io/ShenDumas_Tp1/?classId=6a032628-eccf-4887-8bd4-5f1e3256161f&assignmentId=dee04448-ff90-4a10-9507-4d91823238df&submissionId=e88bac1d-46e4-d567-a44f-4f478f2bbeec"
    },
    
    //La Chasse aux Pommes
    {
        id: 11,
        titre: "La Chasse aux Pommes",
        auteur: "Nathaniel Ouellet",
        description: "Jeu éducatif pour les enfants de 2 à 5 ans simulant une sortie en famille dans un verger. L'enfant doit trouver, cueillir et laver les pommes.",
        etiquettes: ["Découverte", "Coloré", "Motricité"],
        vignette: "ouellet-nathaniel-vignette.webp",
        alt: "Vignette du jeu La Chasse aux Pommes",
        lien: "https://h26-2j2.github.io/OuelletNathaniel-TravailPratique/"
    },
    
    //La saveur des fruits
    {
        id: 12,
        titre: "La saveur des fruits",
        auteur: "Cindy Phan",
        description: "Jeu éducatif et de détente destiné aux enfants de 6 à 8 ans, déployé sur le web.",
        etiquettes: ["Détente", "Simulation de vie", "Logique"],
        vignette: "phan-cindy-xuan-yen-vignette.webp",
        alt: "Vignette du jeu La saveur des fruits",
        lien: "https://h26-2j2.github.io/PHAN_CINDY_TravailPratique/"
    },
    
    //Le Chaudron de Merlin
    {
        id: 13,
        titre: "Le Chaudron de Merlin",
        auteur: "Nicolas Gavriliouk",
        description: "Retrouvez les ingrédients manquants du chaudron de Merlin et maîtrisez la magie des multiplications en combinant des nombres pour atteindre la cible de chaque niveau.",
        etiquettes: ["Mathématiques", "Éducation", "Logique"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Le Chaudron de Merlin",
        lien: "https://h26-2j2.github.io/Nicolas_Gavriliouk_h26-2j2_-Le_Chaudron_de_Merlin/"
    },
    
    //Le Fort de Thomas
    {
        id: 14,
        titre: "Le Fort de Thomas",
        auteur: "Jaider Contreras",
        description: "Jeu pour les enfants de 4 à 5 ans. Aidez Thomas à construire la maison de ses amis en prenant connaissance des outils de construction.",
        etiquettes: ["Puzzle", "Créativité", "Formes"],
        vignette: "contreras-jaider-vignette.png",
        alt: "Vignette du jeu Le Fort de Thomas",
        lien: "https://h26-2j2.github.io/ContrerasJaider_LeFortDeThomas/"
    },
    
    //Le monstre affamé
    {
        id: 15,
        titre: "Le monstre affamé",
        auteur: "Arthur Vaccari Pereira",
        description: "Nourrissez le monstre pour le rendre heureux.",
        etiquettes: ["Éducatif", "Monstre", "Amusant"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Le monstre affamé",
        lien: "https://h26-2j2.github.io/Arthur_Vaccari_TP/"
    },
    
    //Le Repas de Ludo l'Alligator
    {
        id: 16,
        titre: "Le Repas de Ludo l'Alligator",
        auteur: "André Armendariz-Jasso",
        description: "Prépare le sandwich de Ludo !",
        etiquettes: ["Assemblage", "Reconnaissance", "Cuisine éducative"],
        vignette: "jasso-andre-vignette.png",
        alt: "Vignette du jeu Le Repas de Ludo l'Alligator",
        lien: "https://h26-2j2.github.io/ARMENDARIZ-JASSO_ANDRE_TravailPratique/"
    },
    
    //Les Mathématiciens
    {
        id: 17,
        titre: "Les Mathématiciens",
        auteur: "Angela Feng",
        description: "Jeu éducatif pour les enfants de 6 à 8 ans. Résolvez des mini opérations mathématiques pour avancer dans le jeu et développer votre vitesse de réflexion.",
        etiquettes: ["Éducatif", "Casse-tête", "Logique"],
        vignette: "feng-angela-vignette.jpg",
        alt: "Vignette du jeu Les Mathématiciens",
        lien: "https://h26-2j2.github.io/Feng_Angela_TravailPratique/"
    },
    
    //L'océan des lettres
    {
        id: 18,
        titre: "L'océan des lettres",
        auteur: "Marianne Lemay",
        description: "Jeu éducatif pour les enfants de 6 à 8 ans dans lequel il faut placer des lettres données aléatoirement en ordre alphabétique.",
        etiquettes: ["Coloré", "Interactif", "Alphabet"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu L'océan des lettres",
        lien: "https://h26-2j2.github.io/LEMAY_Marianne_TravailPratique/"
    },
    
    //Math Shinobi
    {
        id: 19,
        titre: "Math Shinobi",
        auteur: "Angel Gabriel Medina Almonte",
        description: "Incarnez un ninja agile et résolvez des additions en temps réel en interagissant avec des bulles de réponses et des shurikens. Un jeu de mathématiques pour les 6 à 8 ans.",
        etiquettes: ["Math", "Logique", "Enfant"],
        vignette: "medina-almonte-angel-gabriel-vignette.webp",
        alt: "Vignette du jeu Math Shinobi",
        lien: "https://h26-2j2.github.io/Medina-Almonte-Angel-Gabriel-tpVolet3/"
    },
    
    //Mon Petit Miaou
    {
        id: 20,
        titre: "Mon Petit Miaou",
        auteur: "Mélyse Larissa Malo",
        description: "Ludique et éducatif, Mon Petit Miaou permet aux tout-petits (2 à 5 ans) d'apprendre à prendre soin d'un animal de compagnie à travers différentes actions.",
        etiquettes: ["Simulation", "Exploration", "Ludique"],
        vignette: "malo-melyse-vignette.jpg",
        alt: "Vignette du jeu Mon Petit Miaou",
        lien: "https://h26-2j2.github.io/MelyseMalo_TravailPratique/"
    },
    
    //Nettoyer sa chambre
    {
        id: 21,
        titre: "Nettoyer sa chambre",
        auteur: "Marc-Alexandre Di Marco François",
        description: "Aide tes parents à ramasser tes jouets dans ta chambre.",
        etiquettes: ["Souris", "Ménage", "Motricité"],
        vignette: "dimarco-francois-marc-alexandre-vignette.webp",
        alt: "Vignette du jeu Nettoyer sa chambre",
        lien: "https://h26-2j2.github.io/DiMarcoFrancois_Marc-Alexandre_TravailPratique/"
    },
    
    //PixelMath
    {
        id: 22,
        titre: "PixelMath",
        auteur: "Adriano Blaise",
        description: "Jeu éducatif pour les 6 à 8 ans dans lequel le joueur doit répondre à plusieurs problèmes mathématiques en temps limité.",
        etiquettes: [],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu PixelMath",
        lien: "https://h26-2j2.github.io/TP3/"
    },
    
    //Quipro-Quoi?
    {
        id: 23,
        titre: "Quipro-Quoi?",
        auteur: "Brandon Ducheine",
        description: "Jeu éducatif pour les 6 à 8 ans dans lequel le joueur doit trouver les éléments qui ne correspondent pas au thème de l'environnement.",
        etiquettes: ["Cherche et trouve", "Objets"],
        vignette: "ducheine-brandon-vignette.png",
        alt: "Vignette du jeu Quipro-Quoi?",
        lien: "https://h26-2j2.github.io/Quipro-Quoi-/"
    },
    
    //Raton Tout propre
    {
        id: 24,
        titre: "Raton Tout propre",
        auteur: "Izak Laberge",
        description: "Aidez votre ami raton à trouver les déchets dans la ville.",
        etiquettes: ["Cherche et trouve", "Animal", "Ménage"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Raton Tout propre",
        lien: ""
    },
    
    //Trouve l'animal!
    {
        id: 25,
        titre: "Trouve l'animal!",
        auteur: "Caleb Celestin",
        description: "Jeu interactif avec des cartes d'animaux sur lesquelles il faudra cliquer lorsque la voix annoncera l'animal demandé.",
        etiquettes: ["Réflexion", "Éducatif", "Puzzle"],
        vignette: "celestin-caleb-vignette.png",
        alt: "Vignette du jeu Trouve l'animal!",
        lien: ""
    },
    
    //Constructor
    {
        id: 26,
        titre: "Constructor",
        auteur: "Karl-Anthony Bastien-Bisson",
        description: "Incarnez un castor qui traverse le monde, construit son chemin et détruit les structures sur son passage dans un univers fantastique.",
        etiquettes: ["Bac à sable", "Casse-tête", "Tactique"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Constructor",
        lien: "https://h26-2j2.github.io/kbb_tp1/"
    },
    
    //Mille Marée
    {
        id: 27,
        titre: "Mille Marée",
        auteur: "Théo Gilbert",
        description: "Attrapez des poissons pour garnir un aquarium.",
        etiquettes: ["Tactique", "Concentration", "Gestion"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Mille Marée",
        lien: ""
    },
    
    //Insectissime! La Collection.
    {
        id: 28,
        titre: "Insectissime! La Collection.",
        auteur: "Alexandre Rémy",
        description: "Chenille apprend à compter. Fourmi s'oriente dans un labyrinthe. Coccis joue au Puissance 4.",
        etiquettes: ["Insectes", "Aventure", "Interactivité"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Insectissime! La Collection.",
        lien: "https://ialexandrem.github.io/2J2-Insectissime-LaCollection/"
    },
    
    //Mission Drapeaux
    {
        id: 29,
        titre: "Mission Drapeaux",
        auteur: "Camila Tiemi Shiozuka Rezende",
        description: "Jeu de mémoire sur les drapeaux du monde, destiné aux enfants de 6 à 8 ans pour les aider à apprendre et reconnaître différents drapeaux.",
        etiquettes: ["Mémoire", "Drapeau", "Géographie"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Mission Drapeaux",
        lien: "https://h26-2j2.github.io/Shiozuka_Rezende_Camila_Tieimi_TP1_Remise2"
    },
    
    //Les Aventures des Petits Curieux
    {
        id: 30,
        titre: "Les Aventures des Petits Curieux",
        auteur: "Rose Hins",
        description: "Jeu éducatif pour les 6 à 8 ans qui aide les enfants à développer leur mémoire, leur sens de l'observation et leur capacité à compter.",
        etiquettes: ["Éducatif", "Mémoire", "Apprendre"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Les Aventures des Petits Curieux",
        lien: "https://h26-2j2.github.io/hins_rose_TravailPratique/"
    },
    
    //Ramassez-les tous
    {
        id: 31,
        titre: "Ramassez-les tous",
        auteur: "Elie Kozaily",
        description: "Aidez les enfants de 6 à 8 ans à distinguer les déchets recyclables, compostables et à jeter à la poubelle, à travers 3 niveaux interactifs et amusants.",
        etiquettes: ["Action", "Écologique", "Éducatif"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Ramassez-les tous",
        lien: "https://h26-2j2.github.io/KozailyElie_TravailPrartique/"
    },
    
    //Bulles de jouets
    {
        id: 32,
        titre: "Bulles de jouets",
        auteur: "David Hwang",
        description: "Un jeu de visée avec plusieurs niveaux de différentes difficultés.",
        etiquettes: [],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Bulles de jouets",
        lien: "https://h26-2j2.github.io/Hwang_David_TravailPratique/"
    },
    
    //Plomblime
    {
        id: 33,
        titre: "Plomblime",
        auteur: "Matheo Sousa",
        description: "Jeu de logique utilisant uniquement le glisser-déposer pour stimuler le cerveau. Complétez différentes tâches à chaque niveau pour aider un petit slime.",
        etiquettes: ["Casse-tête", "Logique"],
        vignette: "image-vide.jpg",
        alt: "Vignette du jeu Plomblime",
        lien: "https://h26-2j2.github.io/MatheoSousa_volet2/"
    }
];