# 🌿 Gestion de Stock de Plantes

Application web de gestion de stock pour une pépinière : CRUD des plantes, recherche, filtrage/tri, tableau de bord et météo en temps réel pour adapter l'arrosage.

Projet en **JavaScript vanilla (modules ES)** avec **Tailwind CSS** pour le style.

---

## ✨ Fonctionnalités

- **CRUD complet** : ajouter, modifier et supprimer des plantes (avec boîte de dialogue de confirmation pour la suppression).
- **Validation de formulaire** : messages d'erreur par champ (nom, nom scientifique, catégorie, exposition, arrosage, quantité, prix).
- **Persistance** : les données sont chargées depuis `data/plants.json` au premier lancement, puis sauvegardées dans le `localStorage` (clé `arr`).
- **Recherche** : filtrage instantané par nom pendant la saisie.
- **Filtrage et tri** : par catégorie, puis tri par prix, quantité ou nom, en ordre croissant ou décroissant.
- **Tableau de bord** : nombre de références, quantité totale en stock et valeur totale du stock (en MAD).
- **Alerte stock critique** : badge affiché sur les plantes dont la quantité est ≤ 5.
- **Météo** : sélection d'une ville marocaine et affichage de la température, du vent, des précipitations, avec un conseil d'arrosage (API Open-Meteo, sans clé).

---

## 📁 Structure du projet

```
projet/
├── index.html
├── data/
│   └── plants.json        # Données initiales (objet { "plants": [...] })
└── js/
    ├── crud.js            # Point d'entrée : données, rendu, CRUD, tableau de bord
    ├── search.js          # Barre de recherche
    ├── filtrer.js         # Filtrage et tri
    ├── meteo.js           # Widget météo
    └── cities.js          # Liste des villes marocaines
```

### Rôle des fichiers

| Fichier | Rôle |
|---|---|
| `crud.js` | Charge les plantes, exporte `plants` et `render()`, gère le formulaire d'ajout/modification, la suppression, le tableau de bord, puis appelle `search()` et `filter()`. |
| `search.js` | Exporte `search()` : écoute la barre `#searchBar` et appelle `render()` avec les plantes filtrées par nom. |
| `filtrer.js` | Exporte `filter()` : gère la boîte de dialogue de filtre (catégorie, type de tri, ordre). |
| `meteo.js` | Remplit le `<select>` des villes (triées alphabétiquement) et affiche la météo au changement de ville. |
| `cities.js` | Exporte le tableau `cities`. |

---

## 🚀 Installation et lancement

Le projet utilise des **modules ES** et `fetch()` sur un fichier local : il doit être servi via un serveur HTTP (l'ouverture directe du fichier `index.html` ne fonctionnera pas).

```bash
# Option 1 : Python
python -m http.server 8000

# Option 2 : Node
npx serve

# Option 3 : extension VS Code "Live Server"
```

Puis ouvrir `http://localhost:8000`.

### Scripts à inclure dans `index.html`

```html
<script type="module" src="js/crud.js"></script>
<script type="module" src="js/meteo.js"></script>
```

> `search.js`, `filtrer.js` et `cities.js` sont importés automatiquement par les deux fichiers ci-dessus.

---

## 🧩 Éléments HTML requis (IDs)

`index.html` doit contenir les éléments suivants pour que le code fonctionne :

| Section | IDs |
|---|---|
| Liste | `articlesArea` |
| Ajout / modification | `ajouterBtn`, `ajouterDialog`, `ajouterForm`, `annulerBtn`, `submitBtn`, `inputName`, `inputNameScie`, `category`, `exposition`, `watering`, `inputQuantity`, `inputPrix`, `inputImg` |
| Erreurs | `errName`, `errNameScie`, `errCategory`, `errExposition`, `errWatering`, `errQuantity`, `errPrix` |
| Suppression | `confirmerDialog` (avec boutons "Confirmer" / "Annuler") |
| Tableau de bord | `nbrReference`, `quantityEnStock`, `valeurTotal` |
| Recherche | `searchBar` |
| Filtre | `filterBtn`, `filterDialog`, `submitFilterBtn`, `annulerFilterBtn`, `filterCategory`, `filterType`, `order` |
| Météo | `selectCity`, `weatherInfo`, `weatherApiSection`, `cityLabel`, `timeLabel`, `tempLabel`, `venteLabel`, `rainLabel`, `conseilLabel` |

---

## 🗂️ Format des données

```json
{
  "plants": [
    {
      "id": 1,
      "name": "Menthe",
      "scientificName": "Mentha spicata",
      "category": "Aromatique",
      "exposition": "Mi-ombre",
      "watering": "Fréquent",
      "quantity": 12,
      "price": 25,
      "image": "images/menthe.jpg"
    }
  ]
}
```

**Valeurs acceptées :**

- **Catégorie** : `Aromatique`, `Plante d'intérieur`, `Arbre fruitier`, `Succulente`, `Plante ornementale`
- **Exposition** : `Plein soleil`, `Mi-ombre`, `Ombre`, `Lumière indirecte`
- **Arrosage** : `Fréquent`, `Modéré`, `faible`

---

## 🌦️ API météo

Utilise [Open-Meteo](https://open-meteo.com/) (gratuit, sans clé API) :

- **Géocodage** : `geocoding-api.open-meteo.com/v1/search`
- **Prévisions** : `api.open-meteo.com/v1/forecast`

---

## 🐞 Bugs connus / améliorations à prévoir

Quelques points repérés dans le code qui méritent d'être corrigés :

1. **Valeur d'exposition `"o=Ombre"`** dans `crud.js` (validation) : faute de frappe, devrait être `"Ombre"`. Sinon la valeur « Ombre » est refusée.
2. **Quantité et prix stockés en chaînes** : `inputQuantity.value` est une string, donc le total du tableau de bord peut concaténer au lieu d'additionner. Utiliser `Number(...)` ou `valueAsNumber`.
3. **Identification par le nom** : modification et suppression retrouvent la plante via `plant.name` (et `idPlant` vaut toujours `1`). Deux plantes de même nom provoquent des conflits ; utiliser un `id` unique.
4. **Écouteur de suppression empilé** : à chaque clic sur « supprimer », un nouvel écouteur est ajouté à `confirmerDialog`, ce qui peut supprimer plusieurs éléments. Utiliser `{ once: true }` ou un seul écouteur.
5. **Tableau de bord non rafraîchi** après ajout/modification : appeler `renderTableauBord()` aussi dans ces cas.
6. **Météo (`meteo.js`)** : `data.daily.temperature_2m_max` et `precipitation_probability_max` sont des **tableaux** ; comparer directement avec `>= 30` ne fonctionne pas. Utiliser par exemple `data.daily.temperature_2m_max[0]`. Ajouter aussi une gestion d'erreur si la ville n'est pas trouvée.
7. **Recherche/filtre** : la recherche et le filtre ne se combinent pas (chacun repart de `plants`).
8. **Tri `reverse()`** appliqué après tri : correct, mais l'ordre « desc » sans type de tri inverse simplement la liste.
9. **Messages à corriger** : « AUCUN PLANTE TROUVEZ » → « AUCUNE PLANTE TROUVÉE », « Vitesse de vente » → « Vitesse du vent ».

---

## 🛠️ Technologies

- HTML5 (`<dialog>`), JavaScript ES Modules
- Tailwind CSS
- `localStorage`
- API Open-Meteo

---

## 📄 Licence

Projet pédagogique — libre d'utilisation.
