###  TP 5
# Réalisation d'un prototype de site de vente

Nous allons continuer le projet tp2 et le modifier pour gérer l'upload de fichiers. L'upload de fichiers peut-être utile pour les images des produits par exemple.

Les images seront envoyées en base64 (binaire transformé en texte) et stockées dans un dossier `uploads` à la racine du projet. Les fichiers seront nommés avec l'id du produit sans aucune extension.

Les images seront envoyées en même temps que les produits sur la route `POST /api/products`


1. Ouvrir le dossier `/nodejs-vuejs/tp2` dans VS Code (Fichier > Ouvrir le dossier)


2. Nous allons avoir besoin d'une image encodée en base64 pour tester notre route sur Postman. Pour cela, vous pouvez utiliser un site comme [base64-image.de](https://www.base64-image.de/) et transformer une image en base64. CHOISIR UNE IMAGE DE MOINS DE 500K trouvée sur internet.

Votre image doit commencer par `data:image/jpeg;base64,` suivi du code base64.


3. Dans Postman modifier la route `PUT /api/products/:id` pour envoyer une image en base64 en plus des autres champs.

```json
{
    "name": "Produit 1 avec image",
    "image": "data:image/jpeg;base64,xxxxxxx"
}
```

4. Modifier maintenant la route `PUT /api/products/:id` pour enregistrer l'image dans le dossier `uploads` à la racine du projet. **Attention, pensez que l'image ne sera pas forcément envoyée à chaque fois.**

- Nous allons utiliser le module `fs-extra` pour gérer les fichiers. Installer le module avec la commande `npm i fs-extra`

```javascript
import fs from 'fs-extra';
```

- pour créer un dossier, et s'assurer qu'il existe par la suite, on utilise la méthode `ensureDirSync` de `fs`.

```javascript
fs.ensureDirSync('./uploads');
```

- Petite difficulté, il faut enlever le préfixe `data:image/jpeg;base64,` pour obtenir le code base64 de l'image. On coupe la chaîne de caractères à partir de la première virgule.

```javascript
const base64Image = req.body.image.split(',')[1];
```

- pour écrire un fichier, on utilise la méthode `writeFileSync` en spécifiant le chemin du fichier, le contenu et le format. **Le fichier sera reconverti en binaire.**

```javascript
fs.writeFileSync('./uploads/' + id, base64Image, 'base64');
```

5. Tester votre route avec Postman en envoyant une image en base64. Vérifier que l'image est bien enregistrée dans le dossier `uploads`. Vous ne pouvez pas encore la lire, mais vous pouvez vérifier sa présence.

Si vous avez une erreur de taille d'upload, vous devez modifier la ligne suivante :

```javascript
app.use(express.json({limit: '10mb'}));
```

6. Rajouter la route `GET /api/products/:id/image` qui renverra l'image stockée dans le dossier `uploads`. **Attention, il faut renvoyer le bon type de contenu pour que l'image soit affichée correctement.**


> On appel mimetype le type de contenu d'un fichier. Pour les images, on utilise des types comme `image/jpeg`, `image/png`, `image/gif`, etc. Et c'est ce type de contenu que l'on doit renvoyer dans l'entête de la réponse au navigateur (ou à Postman).

- Installer la dépendance `file-type` avec la commande `npm i file-type`

- Importer le module `mime-types` 
```javascript
import {fileTypeFromFile} from 'file-type';

const rootDir = process.cwd();
```

- Utiliser la méthode `fileTypeFromFile` pour obtenir le mimetype d'un fichier
```javascript
const mimeType = await fileTypeFromFile(`${rootDir}/uploads/${id}`);
```

- Renvoyer le fichier avec le bon type de contenu
```javascript
res.setHeader('Content-Type', mimeType.mime).sendFile(`${rootDir}/uploads/${product.id}`);
```


7. Tester votre route avec Postman. Vous devriez voir l'image s'afficher dans Postman.
