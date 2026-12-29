# 📜 CAHIER DES CHARGES FONCTIONNEL & TECHNIQUE
# Projet : **OTAKUKRITERE** (*Otaku Criteria*)

---

## 📌 1. Présentation Générale & Vision Produit

### 1.1 Contexte & Ambition
**Otakukritere** est un jeu social et compétitif de culture anime / manga conçu pour tester la rapidité, l'étendue des connaissances et le sens stratégique des joueurs. Inspiré des jeux de société d'ambiance et des jeux de combat arcade, il allie une tension immédiate (*10 secondes*) à une dynamique tactique (*cartes de sabotage, bonus, paris*).

* **Nom officiel :** *Otakukritere* (alias *Otaku Criteria*)
* **Slogan :** *"3 critères. 1 personnage. 10 secondes."*
* **Public cible :** Communauté anime/manga (12-35 ans), streamers, groupes d'amis lors de soirées ou sessions gaming en ligne.
* **Plateformes cibles :**
  * Phase 1 : Application Web Responsive (PWA / Mobile-First & Desktop).
  * Phase 2 : Application Mobile Native (iOS & Android via Flutter ou React Native).

---

## 🎯 2. Règles du Jeu & Mécaniques de Gameplay

```
+-------------------------------------------------------------------------------+
|                             DÉROULEMENT D'UN TOUR                             |
+-------------------------------------------------------------------------------+
| 1. CRITÈRE 1 (Joueur 1 / IA)   ---> Ex: "Vient de Naruto"                    |
| 2. CRITÈRE 2 (Joueur 2 / IA)   ---> Ex: "Maîtrise le feu"                    |
| 3. CRITÈRE 3 (Joueur 3 / IA)   ---> Ex: "N'est pas un antagoniste principal" |
| ----------------------------------------------------------------------------- |
| 4. DÉCLENCHEMENT DU CHRONO : 10 secondes                                      |
| 5. RÉPONSE DU JOUEUR ACTIF : Saisie rapide du personnage (ex: "Sasuke Uchiha")|
| 6. VALIDATION AUTOMATIQUE  : Vérification stricte des 3 critères par le jeu  |
+-------------------------------------------------------------------------------+
```

### 2.1 Les Critères
Les critères peuvent appartenir à différentes catégories :
1. **Univers / Œuvre :** *Ex. "Vient de One Piece", "Anime sorti après 2018", "Produit par MAPPA"*.
2. **Attributs Physiques :** *Ex. "Cheveux blancs", "Bandeau sur l'œil", "Porte une épée", "A des ailes"*.
3. **Pouvoirs & Capacités :** *Ex. "Utilise l'électricité", "Peut voler", "Transformation", "Immortalité"*.
4. **Rôle & Personnalité :** *Ex. "Personnage secondaire", "Mentor du héros", "Antagoniste", "Est mort dans l'histoire"*.
5. **Critères Décalés (Mode Chaos) :** *Ex. "Mange énormément", "A crié au moins 50 fois dans l'anime"*.

### 2.2 Système de Points & Sanctions
| Événement | Points | Description |
| :--- | :---: | :--- |
| 🟢 **Bonne réponse** | **+5 pts** | Personnage valide respectant les 3 critères dans le temps imparti. |
| 🔴 **Mauvaise réponse** | **-5 pts** | Personnage incorrect ou ne respectant pas au moins 1 critère. |
| 🏳️ **Abandon volontaire** | **-5 pts** | Le joueur clique sur "Abandonner" (juge la combinaison impossible). |
| ⏱️ **Dépassement du temps (Time Out)** | **-7 pts** | Le chronomètre arrive à 0 sans proposition ni abandon. |
| ⚡ **Réponse Flash (< 3 sec)** | **+2 pts bonus** | Récompense de vivacité intellectuelle. |

---

## 🃏 3. Cartes Spéciales & Éléments Stratégiques

Chaque joueur dispose d'une main de cartes d'action à usage limité par partie :

| Carte | Effet | Utilisation |
| :--- | :--- | :--- |
| 💥 **DOUBLE** | Multiplie par 2 les points (positifs ou négatifs) du tour en cours. | Avant la saisie |
| ⏳ **SABOTAGE** | Réduit le chronomètre du joueur actif à **5 secondes**. | Lors de la pose des critères |
| 🦹 **VOL (STEAL)** | Si le joueur actif échoue, le joueur qui a activé *Vol* récupère ses points perdus (+5 pts). | Au début du chrono |
| 🔄 **RESET CRITÈRE** | Supprime le 3ème critère pour en piocher ou en poser un nouveau. | Phase de critères |
| 🛡️ **BOUCLIER** | Annule la pénalité de points en cas de mauvaise réponse (1 fois par partie). | En jeu |
| 🎲 **CHAOS SWAP** | Intervertit le rôle du répondeur avec un adversaire désigné. | Surprise |

---

## 🎮 4. Modes de Jeu

### 4.1 Mode 1 : Pass & Play (Local / Soirée - 1 Téléphone)
* **Nombre de joueurs :** 3 à 8 joueurs.
* **Fonctionnement :** Les joueurs se passent le téléphone. Chaque joueur saisit son critère ou pioche dans la liste aléatoire. Le répondeur prend ensuite l'écran pour répondre sous les 10 secondes.

### 4.2 Mode 2 : Salons Multijoueurs en Ligne (Live WebSockets)
* **Hébergeur :** Crée une salle avec un code d'accès court (ex: `OTK-7749`).
* **Invités :** Rejoignent la salle via le code ou un lien d'invitation direct.
* **Synchronisation temps réel :** Affichage simultané des critères, du chrono partagé et du flux de score en direct.

### 4.3 Mode 3 : Solo / Défi Arcade contre l'Arbitre IA
* L'IA génère les 3 critères selon le niveau sélectionné (*Genin / Chunin / Jonin / Hokage / INSANE*).
* Le joueur enchaîne des séries de rounds avec un système de vies (3 cœurs) et un leaderboard local/global.

---

## 🧠 5. Moteur d'Arbitrage & Base de Données Anime

### 5.1 Architecture des Données
```mermaid
erDiagram
    ANIME ||--o{ CHARACTER : contains
    CHARACTER ||--o{ CHARACTER_TAG : has
    CRITERIA ||--o{ CHARACTER_TAG : matches
    USER ||--o{ GAME_SESSION : participates
    GAME_SESSION ||--o{ ROUND : includes

    ANIME {
        string id PK
        string title
        string studio
        int release_year
        string[] genres
    }
    CHARACTER {
        string id PK
        string name_fr
        string name_romaji
        string anime_id FK
        string role
        string gender
        string hair_color
        string main_power
        string image_url
    }
    CRITERIA {
        string id PK
        string label
        string category
        int difficulty_level
        json validation_rules
    }
```

### 5.2 Algorithme de Validation & Tolérance Saisie
* **Tolérance orthographique (Fuzzy Matching) :** Utilisation de l'algorithme Levenshtein / Jaro-Winkler pour tolérer les fautes de frappe courantes (ex: *Sasouke* -> *Sasuke Uchiha*).
* **Autocomplétion intelligente (Optionnelle) :** Suggestions rapides après 2 caractères saisis sans révéler la validité immédiate.
* **Arbitrage IA de secours :** Si un personnage peu connu ou un critère subjectif est invoqué, une vérification dynamique valide la conformité sémantique.

---

## 🎨 6. Spécifications UI/UX & Direction Artistique

### 6.1 Identité Visuelle
* **Style :** Dark Arcade / Anime Cyberpunk / High-Contrast Combat Game.
* **Palette Chromatique :**
  * **Fond principal :** `#0b0e17` (Deep Obsidian Void)
  * **Surface / Cartes :** `#151928` avec bordures semi-transparentes glassmorphism.
  * **Accent Primaire (Énergie) :** `#8b5cf6` (Néon Purple) & `#a855f7`
  * **Accent Danger / Chrono :** `#ef4444` (Crimson Fire) & `#f59e0b` (Gold Warning)
  * **Succès / Points :** `#10b981` (Emerald Win)
* **Typographie :** *Cinzel Decorative / Outfit / Clash Display* pour les titres d'arcade, *Inter / Plus Jakarta Sans* pour les textes et critères.
* **Effets :** Particules énergétiques, jauge de temps circulaire animée qui clignote sous 3 secondes, bruitages percutants (Gong, Slashing, Countdown Beeps).

### 6.2 Cartographie des Écrans (Sitemap)

```mermaid
graph TD
    A[Écran d'Accueil / Splash] --> B[Menu Principal]
    B --> C[Lobby Pass & Play Local]
    B --> D[Créer / Rejoindre Salon En Ligne]
    B --> E[Mode Solo Arcade vs IA]
    B --> F[Classement & Encyclopédie]
    
    C --> G[Arène de Jeu / Match]
    D --> G
    E --> G
    
    G --> H[Phase 1 : Pose des Critères]
    H --> I[Phase 2 : Chronomètre 10s & Saisie]
    I --> J[Phase 3 : Verdict de l'Arbitre & Points]
    J --> K{Fin de Partie ?}
    K -- Non --> H
    K -- Oui --> L[Podium & Récapitulatif des Scores]
```

---

## 💻 7. Architecture Technique

### 7.1 Stack Recommandée
* **Frontend Web & Mobile :** React 18+ (Vite) / Vanilla CSS & Tailwind / Lucide Icons / Canvas-Confetti / Web Audio API.
* **Gestion d'État :** Zustand ou React Context avec persistance `localStorage`.
* **Backend & API (Temps Réel) :** Node.js (Socket.io) ou WebSocket Server.
* **Base de Données Personnages :** Dataset structuré de 200+ personnages et animés majeurs (*Naruto, One Piece, DBZ, AOT, JJK, Demon Slayer, Hunter x Hunter, Death Note, Bleach, Chainsaw Man, Solo Leveling...*).

---

## 🚀 8. Feuille de Route & Jalons de Développement

| Phase | Objectifs | Livrables |
| :--- | :--- | :--- |
| **Phase 1 (MVP)** | • Moteur de jeu complet en React/Vite<br>• Mode Pass & Play local (3-8 joueurs)<br>• Mode Solo avec IA intégrée<br>• Base de 150+ personnages & 100+ critères<br>• Chrono interactif 10s et animations d'arcade | 🎮 **Prototype Web Jouable & Interactif** |
| **Phase 2 (Online)** | • Serveur WebSockets temps réel<br>• Salons de jeu avec codes de salle (`OTK-XXXX`)<br>• Cartes spéciales tactiques (Double, Sabotage, Steal)<br>• Chat et réactions émojis | 🌐 **Plateforme Multijoueur en Ligne** |
| **Phase 3 (Expansion)** | • Intégration IA pour validation automatique avancée<br>• Encyclopédie interactive des personnages<br>• Système de saisons, skins et tournois | 📱 **Application Mobile Native & Communauté** |

---

*Document de référence validé pour le projet Otakukritere.*
