# Mon portfolio (Next.js + Tailwind)

## Lancer en local
```bash
npm install
npm run dev
```
Ouvrez http://localhost:3000

## Personnaliser
Tout le contenu (nom, projets, compétences, liens) est dans `data/content.js`.
Placez votre CV dans `public/cv.pdf` et vos images de projets dans `public/projets/`.

## Déployer gratuitement sur GitHub Pages
1. Créez un dépôt GitHub nommé `votre-pseudo.github.io` et poussez ce projet sur la branche `main`.
2. Dans le dépôt : Settings, Pages, Source : **GitHub Actions**.
3. Chaque `git push` reconstruit et met en ligne le site : https://votre-pseudo.github.io

Si votre dépôt porte un autre nom (ex. `portfolio`), ajoutez dans le workflow, à l'étape build :
`env: BASE_PATH: /portfolio`

## Alternatives : Vercel ou Netlify
Importez le dépôt, le build est détecté automatiquement.
