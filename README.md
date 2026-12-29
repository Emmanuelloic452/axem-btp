# AXEM IA × BTP, démonstration interactive pour dirigeants

Cette page s'adresse aux dirigeants d'entreprises du BTP. Elle répond à trois questions qu'ils se posent avant de parler d'outils : combien l'IA peut rapporter, comment leurs prix et leurs dossiers sont protégés, quel cadre donner à leurs équipes.

On y trouve un simulateur de rentabilité, une comparaison des flux de données avec et sans cadre, une matrice d'usages par métier, une démonstration d'agent et un auto-diagnostic en cinq questions.

Elle a été réalisée pour l'épreuve « Chef de projet IA en alternance » d'AXEM IA. `planche-parcours.png` en résume les étapes en une image.

Page en ligne : https://emmanuelloic452.github.io/axem-btp/

## Ouvrir la page en local

Téléchargez `index.html` et double-cliquez dessus. Il n'y a aucun serveur à lancer et aucune dépendance à installer : tout le code tient dans ce fichier.

Seules les polices viennent de l'extérieur, depuis Google Fonts. Hors connexion, la page s'affiche avec les polices du système et fonctionne de la même façon.

## Vérifier les chiffres

Depuis le dossier du dépôt, avec Python 3 et sans rien installer d'autre :

```
python verification_chiffres.py index.html
```

Sous macOS et Linux, la commande est souvent `python3`.

Le script lit dans le HTML les valeurs par défaut des quatre curseurs du simulateur. Il refait le calcul avec deux constantes qu'il contient lui-même, 218 jours ouvrés par an et 50 % du temps gagné compté comme valeur, puis contrôle :

- les six résultats écrits dans le HTML pour ces réglages : temps libéré par an, valeur annuelle captée, valeur brute, amortissement, seuil d'équilibre et ROI de la première année ;
- la cohérence du seuil d'équilibre, qui doit rembourser le budget en douze mois, au centime près ;
- les trois boutons de budget : le montant annoncé doit être celui que le curseur atteint réellement ;
- la présence des mentions « non contractuelle » et « filtre de réalisme ».

Le code de sortie donne le résultat :

- `0` : tout concorde ;
- `1` : au moins un écart, listé à la fin de la sortie. Le code est aussi `1` si le fichier ou l'un des curseurs est introuvable.

Rien d'autre n'est contrôlé. Le script lit le texte du fichier, il n'exécute pas la page. Il ne teste donc pas le calcul JavaScript qui réaffiche ces résultats à l'ouverture et à chaque réglage. Il ne regarde pas non plus la courbe, l'équivalent temps plein, ni les chiffres affichés ailleurs que dans le simulateur.

À chaque push et à chaque pull request, `.github/workflows/verification.yml` relance cette commande, puis contrôle la syntaxe des fichiers de `secteurs/`.

## Changer de verticale

Le contenu propre au métier est regroupé dans l'objet `SECTEUR`, au début du script de `index.html`, au début du script. Pour passer à un autre secteur :

1. Ouvrez `index.html` dans un éditeur de texte et cherchez `const SECTEUR`.
2. Supprimez toute la déclaration, de `const SECTEUR = {` jusqu'au `};` qui précède la ligne `const $ =`.
3. Collez à la place le contenu entier d'un fichier de `secteurs/`, par exemple `secteurs/secteur-cabinets-comptables.js`.
4. Enregistrez et rechargez la page.

Cela change le texte central du cadran, la comparaison des flux de données, la matrice par métier, les scénarios de l'agent et les questions du diagnostic.

Le reste est écrit en dur dans `index.html` et doit être ajusté à la main. Il s'agit des titres de sections, de la FAQ et de la charte, mais aussi de l'accueil, du menu, des libellés du cadran, du simulateur (textes et valeurs par défaut), des étapes de la méthode, des recommandations du diagnostic et des balises `title` et `meta`. Chercher « BTP », « chantier », « CCTP » et « devis » permet d'en retrouver l'essentiel.

Si vous modifiez les valeurs par défaut du simulateur, relancez la vérification : elle signale les résultats du HTML qui ne correspondent plus.

## Ce que la page ne fait pas

- Elle n'interroge aucune IA. L'agent déroule des exemples écrits à l'avance, et valider un message n'envoie rien.
- Elle n'est reliée à aucun outil de l'entreprise : ni messagerie, ni CRM, ni ERP.
- Elle n'enregistre et ne transmet ni les réglages ni les réponses : pas de compte, pas de cookie.
- Elle ne promet pas un gain. Le simulateur applique des hypothèses qu'aucune mesure chez un client ne confirme à ce jour ; ses résultats sont indicatifs et non contractuels.
- Elle ne remplace pas un audit. Le diagnostic donne une première orientation à partir de cinq réponses.
