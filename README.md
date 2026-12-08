# Site web d'une communauté d'agglomération (HTML / CSS / JavaScript)

> Projet universitaire (SAÉ) : BUT Informatique, IUT Paris Rives de Seine (Université Paris Cité), 2023

Une refonte du site d'une communauté d'agglomération du sud de la Basse-Terre, en Guadeloupe (11 communes). Le site est entièrement fait à la main, en HTML, CSS et JavaScript vanilla, sans framework (seul Bootstrap est utilisé sur la page Territoire).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## Pages

| Page | Contenu |
|---|---|
| `accueil.html` | Bannière vidéo, cartes thématiques, actualités, newsletter |
| `Actualites.html` | Articles d'actualité du territoire |
| `territoire.html` | Présentation interactive des 11 communes (logo, description, contacts), générée en JavaScript |
| `Faq.html` | Questions fréquentes en accordéon, avec recherche par mot-clé |

## Fonctionnalités

- **Mode sombre** activable sur toutes les pages
- Barre de navigation qui change au défilement, menu hamburger sur mobile
- **Design responsive**
- Pied de page généré en JavaScript à partir d'un objet de configuration
- Transitions animées entre les pages (`CSSCommun/`, `JSCommun/`)

## Structure

```
accueil.html, Actualites.html, territoire.html, Faq.html
accueil/  Actualites/  territoire/  Faq/   # CSS, JS, images et vidéos propres à chaque page
CSSCommun/  JSCommun/                      # Transitions partagées
```

## Lancer le site

Ouvrir `index.html` dans un navigateur, ou lancer un serveur local :

```bash
python -m http.server 8000
# puis http://localhost:8000
```

> La vidéo de la page d'accueil (150 Mo) dépasse la limite de taille de GitHub et n'est pas dans le dépôt. Une image la remplace. Pour la remettre, placez une version compressée dans `accueil/Videos/video.mp4`.

*Projet pédagogique : les textes et contacts affichés sont des informations publiques, reprises à titre d'exemple.*
