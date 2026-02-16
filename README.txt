# Clash of Memories – site simple (gratuit)

Ce dossier est un site **100% statique** (HTML/CSS/JS).  
Tu modifies tes cartes dans `data/cards.json` et tu republies (ex: 1 fois/an).

## Ajouter / modifier des cartes
Ouvre `data/cards.json` avec un éditeur de texte.

Champs importants :
- `nom` (obligatoire)
- `slug` (obligatoire, unique) -> ex: "chassrow-engloutisseur"
- `type` : "personnage" | "magie" | "piege"
- `rarete` : "commune" | "rare" | "tres_rare" | "epic" | "legendaire" | "secrete"
- `image` : chemin vers ton image (ex: "assets/cards/ma-carte.png")
- `numero` : number (optionnel mais recommandé)
- `attaque` / `defense` : seulement pour les personnages (optionnel)
- `texte` : description/effet

## Mettre en ligne gratuitement (GitHub Pages)
1. Crée un compte GitHub
2. Crée un nouveau dépôt (repository) public, ex: `clash-of-memories`
3. Upload **tout le contenu** de ce dossier dans le dépôt
4. Dans le dépôt : **Settings → Pages**
   - Source: Deploy from a branch
   - Branch: `main` / root
5. GitHub te donne une URL du type `https://tonpseudo.github.io/clash-of-memories/`

## Tester en local (facultatif)
Tu peux ouvrir `index.html` directement, mais certaines options de navigateur bloquent `fetch()` sur les fichiers.
Le plus simple :
- Installer **VS Code**
- Installer l’extension **Live Server**
- Clic droit sur `index.html` → "Open with Live Server"

Images copiées dans `assets/cards/` : boss-1.webp, boss-2.webp, boss-3.png, jabbos.png, captain-boss.webp, chassrow-1.png, chassrow-2.png, chassrow-3.png, carte-9.png, carte-10.png
