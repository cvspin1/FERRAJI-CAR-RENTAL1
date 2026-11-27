# Ferraji Cars – site de location de voitures

Site statique (HTML/CSS/JS), sans build.

## Hébergement GitHub Pages
1. Créer un repo, y envoyer tout le contenu de ce dossier (index.html à la racine).
2. Settings > Pages > Source: Deploy from a branch > main / (root) > Save.
3. Le site sera sur https://USERNAME.github.io/REPO/

## Modifier
- `app.js` (début du fichier): numéro WhatsApp, PIN admin (`adminPin`), zones de livraison, voitures et prix par défaut.
- Espace gérant (lien en bas de page): prix et disponibilité, enregistrés dans le navigateur (localStorage) de l'appareil utilisé uniquement.
- Le PIN est visible dans le code: protection légère, pas une vraie sécurité.
