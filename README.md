# CORS Null Origin — Laboratoire pédagogique

Projet local pour comprendre une mauvaise configuration CORS qui fait confiance à l'origine `null`.

## Ce que démontre le laboratoire

- **Mode vulnérable** : l'API renvoie `Access-Control-Allow-Origin: null` et `Access-Control-Allow-Credentials: true` uniquement à une requête dont l'origine est `null`.
- **Mode corrigé** : l'API n'autorise pas l'origine `null`.
- La page Attacker utilise une iframe `sandbox="allow-scripts"` pour obtenir une origine opaque sérialisée en `null`.
- Les données sont entièrement fictives.

> Important : cette version isole volontairement le mécanisme CORS et n'utilise pas de cookie de connexion. C'est pour éviter que les protections de cookies tiers du navigateur masquent le résultat CORS. CORS contrôle la lecture d'une réponse par JavaScript dans un navigateur ; ce n'est pas un mécanisme d'authentification ni un pare-feu réseau.

## 1. Installation sur Kali

Décompresse `cors-null-origin-lab.zip` dans ton dossier personnel. Le chemin recommandé est :

```bash
~/cors-null-origin-lab
```

Dans un terminal :

```bash
cd ~/cors-null-origin-lab
npm install
```

## 2. Démarrer le serveur Victim

Terminal 1 :

```bash
cd ~/cors-null-origin-lab
npm run victim
```

Attendu : `Victim: http://localhost:3000 | CORS_MODE=vulnerable`

Laisse ce terminal ouvert.

## 3. Démarrer le serveur Attacker

Terminal 2 :

```bash
cd ~/cors-null-origin-lab
npm run attacker
```

Attendu : `Attacker: http://localhost:4000`

Laisse ce terminal ouvert.

## 4. Faire le test vulnérable

Ouvre Chromium et visite :

```text
http://localhost:4000
```

Clique sur **Lancer le test** (ou recharge la page). Résultat attendu :

- statut : `SUCCÈS — réponse lisible`
- origine observée par l'API : `null`
- les données JSON fictives apparaissent.

Pour confirmer les en-têtes, ouvre les DevTools (`F12`) → Network → `api/profile` → Response Headers.

## 5. Tester le mode corrigé

Arrête uniquement Victim avec `Ctrl+C`, puis relance-le dans le terminal 1 :

```bash
cd ~/cors-null-origin-lab
npm run victim:fixed
```

Attendu : `CORS_MODE=fixed`.

Recharge `http://localhost:4000`. Résultat attendu : le navigateur bloque la lecture CORS et la page Attacker affiche une erreur. La requête peut toujours atteindre le serveur ; c'est la lecture par JavaScript qui est bloquée.

## 6. Revenir au mode vulnérable

Arrête Victim avec `Ctrl+C`, puis :

```bash
npm run victim
```

## Dépannage

- `EADDRINUSE` : un ancien serveur utilise déjà le port. Repère le terminal correspondant et fais `Ctrl+C`.
- Page inaccessible : vérifie que les deux serveurs sont démarrés et utilise exactement `localhost`, pas un mélange de `127.0.0.1` et `localhost`.
- Le résultat ne change pas : recharge avec `Ctrl+Shift+R`.
- Si `npm install` échoue, vérifie la connexion réseau de Kali.

## Arborescence

```text
cors-null-origin-lab/
├── package.json
├── README.md
├── victim/
│   ├── server.js
│   └── public/index.html
└── attacker/
    ├── server.js
    └── public/index.html
```
