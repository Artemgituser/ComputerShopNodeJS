# Boutique en ligne — GEMINI.md

## Stack technique
- Node.js && express.js 
- Sequelize v-6
- handlebars, Vue.js 3
- Bootstrap
- MySQL

## Structure du projet
- `../tp1/controllers/` — contrôleurs des routs API REST
- `../tp1/models/` — models Sequelize (Product, Invoice, User, InvoiceLine, Type, Customer)
- `../tp1/views/` — vues handlebars
- `../tp1/middlewares/` — middlewares express.js 
- `../tp1/initApp.js` — fichier d'initialisation de Express.js
- `../tp1/admin/` — fichier de panel admin, utilise Vue.js
- `../tp1/admin/src/views/HomeView.vue` — fragment principale 
- `../tp1/admin/src/views/ProductsEdit.vue` — composant de modification des produits 
- `../tp1/admin/src/views/ProductsList.vue` — composant d'affichage des produit 
- `../tp1/admin/src/router` — vue router  
  

## Commandes utiles
```bash
npx nodemon index.js   # lance le serveur express.js
npm run dev # lance le projet Vue.js
```

## Conventions
- Nommage des entités en PascalCase, propriétés en camelCase
- Nommage des Emits, pour les emits utilise le kebab-case partout 
- Nommage de Props, déclare les props en camelCase côté JS, écrites en kebab-case côté HTML




## Points d'attention
- Utilise dosier `/projectDocs` pour voir les specs de creation de chaque functionalite 
- Ne jamais committer le `.env` avec de vraies credentials
- Ne jamais lis le `../tp1/exercices`
- Toujours passer par des DTO pour les formulaires sensibles
