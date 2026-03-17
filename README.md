# ⚛️ React Advanced Hooks — Projet Démonstratif

> Application React illustrant l'utilisation des hooks avancés et la création de hooks personnalisés.

---

## 📌 Description

Ce projet a pour objectif de démontrer de manière pratique l'utilisation des **hooks avancés de React** ainsi que la création de **hooks personnalisés (custom hooks)**. Chaque composant présente un cas d'usage concret, pensé pour favoriser la compréhension des bonnes pratiques et du fonctionnement des hooks en React.

---

## 🧩 Concepts abordés

| Hook / Concept | Description |
|---|---|
| `useReducer` | Gestion d'état complexe avec un reducer (alternative à `useState`) |
| `useRef` | Manipulation directe du DOM et persistance de valeurs sans re-render |
| `useEffect` | Gestion des effets secondaires : timers, souscriptions, appels API |
| `useFetch` *(custom)* | Hook personnalisé pour la récupération de données depuis une API externe |

---

## 🗂️ Structure du projet

<img width="348" height="633" alt="structure" src="https://github.com/user-attachments/assets/b2621284-76e2-4d52-9ff8-b52dfb8124ee" />


---

## 🔍 Détail des hooks

### `useReducer`
Utilisé pour gérer un état complexe (ex : compteur avec plusieurs actions, gestion d'un formulaire multi-champs). Illustre comment centraliser la logique de mise à jour de l'état.

### `useRef`
Permet d'accéder directement à un élément du DOM (ex : focus automatique sur un input, lecture de la valeur sans déclencher de re-render).

### `useEffect`
Gère les effets de bord comme le démarrage/arrêt d'un timer, la synchronisation avec des données externes ou le nettoyage des abonnements au démontage du composant.

### `useFetch` *(Hook personnalisé)*
Encapsule la logique de récupération de données depuis une API REST externe. Retourne les états `data`, `loading` et `error`, favorisant la **réutilisabilité** et la **séparation des responsabilités**.

```js
const { data, loading, error } = useFetch('https://api.exemple.com/ressource');
```

---

## Image d'affichage

![resultat 1](https://github.com/user-attachments/assets/a66d3473-33a6-4592-9494-11056de0348e)

<img width="929" height="995" alt="resultat 2" src="https://github.com/user-attachments/assets/85e23a44-7467-4af2-9e70-5bacb3963d34" />

<img width="956" height="985" alt="resultat 3" src="https://github.com/user-attachments/assets/0f02c601-6679-4b12-a890-667906c488a3" />

---

