/****************************/
// Gérer le menu
/****************************/
//Récupérer le menu et l'écran de chargement
const menu = document.getElementById("menu");
const chargement = document.querySelector(".chargement");

//Bloquer le défilement quand le menu est ouvert sur mobile
if (menu) {

  menu.addEventListener("change", () => {
    if (window.innerWidth < 768) {
      document.body.style.overflow = menu.checked ? "hidden" : "";
    }
  });

  //Fermer le menu quand un lien de navigation est cliqué
  document.querySelectorAll("nav a").forEach((lien) => {
    lien.addEventListener("click", () => {
      menu.checked = false;
      document.body.style.overflow = "";
    });
  });
}

/****************************/
// Gérer l'écran de chargement
/****************************/
//Écran de chargement : bloquer les clics pendant l'animation et débloquer après
if (chargement) {

  //Activer l'écran de chargement au démarrage
  chargement.classList.add("actif");

  //Désactiver l'écran une fois l'animation terminée
  chargement.addEventListener("animationend", () => {
    chargement.classList.remove("actif");
  });
}

/****************************/
// Gérer les jeux de l'arcade
/****************************/
//Récupérer la grille des jeux et le gabarit d'un jeu
const sectionListeJeux = document.querySelector(".arcade-grille");
const gabaritJeu = document.querySelector("#gabarit-jeu");

//Afficher tout les jeux du data avec le template
if (sectionListeJeux) {

  function afficherListeJeux(tableauJeux = listeJeux) {

    //Éviter de réafficher le message si aucun jeu et qu'il est déjà présent
    const messageDejaAffiche = document.querySelector(".aucun-resultat") !== null;
    if (tableauJeux.length === 0 && messageDejaAffiche) return;

    //Vider la grille et reconstruire la liste des jeux
    function rendre() {

      //Retirer l'ancien message de résultat s'il existe
      const ancienMessage = document.querySelector(".aucun-resultat");
      if (ancienMessage) ancienMessage.remove();
      sectionListeJeux.innerHTML = "";

      //Afficher aucun résultat s'il n'y en a aucun
      if (tableauJeux.length === 0) {
        const message = document.createElement("h2");
        message.textContent = "Aucun résultat";
        message.classList.add("aucun-resultat");
        message.style.viewTransitionName = "aucun-resultat";
        sectionListeJeux.before(message);
        return;
      }

      //Parcourir chaque jeu et créer sa carte à partir du gabarit
      for (const jeu of tableauJeux) {

        const articleJeu = gabaritJeu.cloneNode(true).content.querySelector("article");

        //L'image du jeu
        const imageJeu = articleJeu.querySelector("img");
        imageJeu.src = "images/jeux/" + jeu.vignette;
        imageJeu.alt = jeu.alt;
        //Si l'image ne charge pas, on affiche une image par défaut
        imageJeu.addEventListener("error", () => {
          imageJeu.src = "images/jeux/image-vide.jpg";
        });

        //Le titre
        articleJeu.querySelector("h2").textContent = jeu.titre;

        //L'auteur
        articleJeu.querySelector("h3").textContent = jeu.auteur;

        //Les étiquettes
        articleJeu.querySelector("p.etiquettes").textContent = jeu.etiquettes.join(", ");

        //La description
        articleJeu.querySelector("p.description").textContent = jeu.description;

        //Nom de transition unique pour animer chaque jeu
        articleJeu.style.viewTransitionName = "jeu" + jeu.id;

        //Le lien du jeu
        const lienJeu = articleJeu.querySelector("a");
        if (jeu.lien) {
          lienJeu.href = jeu.lien;
        }

        //Sinon, on affiche indisponible
        else {
          lienJeu.textContent = "Indisponible";
          lienJeu.removeAttribute("href");
          lienJeu.style.pointerEvents = "none";
          lienJeu.style.animation = "none";
          lienJeu.style.opacity = "0.5";
        }

        //Ajouter la carte du jeu dans la grille
        sectionListeJeux.append(articleJeu);
      }
    }

    //Animer seulement si le navigateur supporte l'API view-transition
    if (document.startViewTransition) {
      document.startViewTransition(rendre);
    }

    else {
      rendre();
    }
  }

  /****************************/
  // Appel initial selon la page
  /****************************/
  //Vérifier si on se trouve sur la page Arcade
  const estPageArcade = document.body.classList.contains("page-arcade");

  //Si on est sur la page Arcade, on affiche tous les jeux.
  if (estPageArcade) {
    afficherListeJeux();
  }

  //Sinon, on affiche seulement les trois jeux vedettes.
  else {
    const jeuxVedettes = listeJeux.filter(jeu => [23, 10, 14].includes(jeu.id));
    afficherListeJeux(jeuxVedettes);
  }

  /****************************/
  // Barre de recherche
  /****************************/
  //Récupérer le champ de recherche
  const eltRecherche = document.querySelector(".recherche-jeux input[name='mot-cle']");

  if (eltRecherche) {

    //Réagir à chaque saisie dans le champ de recherche
    eltRecherche.addEventListener("input", () => {
      const motCle = eltRecherche.value.toLowerCase().trim();

      //Si le champ est vide, on réaffiche tous les jeux
      if (motCle == "") {
        afficherListeJeux();
        return;
      }

      //Filtrer la liste de jeu en fonction du mot clé
      const listeJeuxFiltres = listeJeux.filter(
        jeu => jeu.titre.toLowerCase().includes(motCle)
          || jeu.auteur.toLowerCase().includes(motCle)
          || jeu.description.toLowerCase().includes(motCle)
          || jeu.etiquettes.some(etiquette => etiquette.toLowerCase().includes(motCle))
      );

      //On affiche les jeux filtrés
      afficherListeJeux(listeJeuxFiltres);
    });
  }
}