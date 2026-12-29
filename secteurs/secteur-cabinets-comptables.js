/* ---------------------------------------------------------------------------
   SECTEUR — Cabinets d’expertise comptable

   Deuxième verticale, écrite pour montrer que la page n’est pas une page BTP :
   c’est un gabarit. Pour l’activer, on remplace l’objet SECTEUR du fichier
   index.html par celui-ci. La mécanique (cadran, simulateur, bascule sécurité,
   matrice, agent, questionnaire) ne change pas d’une ligne.

   Restent à ajuster à la main, et c’est assumé : les titres de sections, le
   texte du héros, la FAQ et la charte imprimable, qui vivent encore dans le
   HTML. Compter une heure, pas une réécriture.
   --------------------------------------------------------------------------- */
const SECTEUR = {
  id: 'cabinets-comptables',
  nom: 'Cabinets comptables',

  dial: [
    {
      title: 'Rentabilité',
      desc: 'Simulez en 3 curseurs le temps libéré sur la saisie et la révision.',
      cta: 'Aller au simulateur ↓',
      href: '#rentabilite',
      icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg>'
    },
    {
      title: 'Sécurité',
      desc: 'Bilans, paies, RIB : comparez le flux sans cadre et le flux encadré.',
      cta: 'Voir la bascule sécurité ↓',
      href: '#securite',
      icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>'
    },
    {
      title: 'Cadre cabinet',
      desc: 'La matrice Vert / Orange / Rouge, prête par pôle dès lundi matin.',
      cta: 'Explorer la matrice ↓',
      href: '#cadre',
      icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8M8 13h5M8 17h3"/></svg>'
    },
    {
      title: 'Agent IA',
      desc: 'Testez une facture entrante, une question client ou une note de bilan.',
      cta: 'Tester l’agent en direct ↓',
      href: '#agent',
      icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    }
  ],

  securite: {
    bad: {
      chip: '⚠ Secret professionnel exposé',
      nodes: [
        { num: '01', title: 'Dossier client complet', text: 'Liasse, grand livre, bulletins de paie et RIB copiés tels quels depuis le poste.', pill: 'Données brutes exposées', ic: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6' },
        { num: '02', title: 'Compte gratuit personnel', text: 'Coller-envoyer sur un compte non contractualisé, sans accord de sous-traitance RGPD.', pill: 'Hors contrôle du cabinet', ic: 'M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' },
        { num: '03', title: 'Aucune trace interne', text: 'Impossible de savoir qui a transmis quel dossier, ni ce qui part avec un collaborateur.', pill: 'Zéro registre', ic: 'M3 3l18 18M10.58 10.58A2 2 0 0 0 12 14a2 2 0 0 0 1.42-.58M9.88 4.24A10.94 10.94 0 0 1 12 4' },
        { num: '04', title: 'Conseil envoyé sans relecture', text: 'Une réponse fiscale générée part au client sans validation d’un expert inscrit.', pill: 'Responsabilité engagée', ic: 'M18 6L6 18M6 6l12 12' }
      ]
    },
    good: {
      chip: '✓ Flux encadré, anonymisé & relu',
      nodes: [
        { num: '01', title: 'Tri & anonymisation simple', text: 'Raison sociale, RIB, salaires nominatifs et données de santé retirés selon la règle 1 page.', pill: 'Filtré avant envoi', ic: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z' },
        { num: '02', title: 'Compte professionnel (DPA)', text: 'Offre pro avec accord de sous-traitance RGPD, lieu d’hébergement écrit avant le démarrage.', pill: 'Cadre contractuel', ic: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4' },
        { num: '03', title: 'Trace & réversibilité', text: 'Les usages sont consignés ; prompts et automatisations restent la propriété du cabinet.', pill: 'Registre tenu', ic: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15z' },
        { num: '04', title: 'Relecture par un inscrit', text: 'Aucun chiffre ni conseil engageant ne part sans validation d’un expert-comptable inscrit.', pill: 'Validation humaine', ic: 'M20 6L9 17l-5-5' }
      ]
    }
  },

  matrice: [
    {
      name: 'Production comptable',
      g: ['Reformuler un mail de relance de pièces manquantes', 'Résumer une doctrine ou un BOFiP public', 'Préparer une trame de lettre de mission vierge'],
      o: ['Proposer une imputation à partir d’un libellé anonymisé (relecture avant passage)', 'Mettre en forme un tableau de rapprochement sans nom de client', 'Rédiger un brouillon de note d’écriture'],
      r: ['Déposer un grand livre nominatif dans un compte personnel', 'Valider une écriture générée sans contrôle d’un collaborateur confirmé', 'Laisser l’IA clôturer un exercice ou générer une liasse déposée telle quelle']
    },
    {
      name: 'Révision & bilan',
      g: ['Expliquer un retraitement courant à un collaborateur junior', 'Résumer un avis du CNCC ou de l’Ordre, publics', 'Structurer une trame de dossier de révision'],
      o: ['Synthétiser les variations significatives d’une balance anonymisée', 'Préparer la liste des points à éclaircir avant rendez-vous bilan', 'Rédiger un brouillon de note de synthèse'],
      r: ['Transmettre une liasse nominative complète à un outil grand public', 'Faire produire une opinion ou une appréciation de continuité d’exploitation', 'Envoyer une conclusion de révision sans relecture de l’expert signataire']
    },
    {
      name: 'Social & paie',
      g: ['Reformuler une note d’information collective', 'Résumer un texte de convention collective accessible publiquement', 'Préparer une trame d’entretien professionnel'],
      o: ['Expliquer un écart de bulletin sur des données anonymisées', 'Préparer un brouillon de réponse à une question RH courante', 'Lister les pièces à réclamer pour une embauche'],
      r: ['Copier des bulletins nominatifs, arrêts de travail ou données de santé', 'Faire trancher par l’IA un licenciement, une rupture ou un calcul d’indemnité', 'Diffuser une réponse sociale engageante sans validation du pôle']
    },
    {
      name: 'Juridique & fiscal',
      g: ['Résumer un texte fiscal ou un communiqué public', 'Préparer une trame de procès-verbal d’assemblée vierge', 'Reformuler une explication technique pour un client non spécialiste'],
      o: ['Comparer deux régimes sur un cas rendu anonyme, avec sources à vérifier', 'Préparer un brouillon de courrier à l’administration', 'Structurer une note d’option fiscale à faire relire'],
      r: ['Faire produire un conseil fiscal transmis au client sans relecture d’un inscrit', 'Soumettre des pièces d’un contrôle fiscal en cours à un outil non contractualisé', 'Laisser l’IA décider d’une position à risque sans traçabilité du raisonnement']
    },
    {
      name: 'Relation client & direction',
      g: ['Préparer l’ordre du jour d’un point client', 'Reformuler une proposition d’honoraires déjà validée', 'Rédiger un post ou une note de veille sans donnée client'],
      o: ['Synthétiser des comptes rendus de rendez-vous anonymisés', 'Préparer un brouillon de réponse à une demande récurrente', 'Construire un argumentaire de mission à faire relire'],
      r: ['Transmettre un portefeuille clients nominatif ou des honoraires détaillés', 'Envoyer automatiquement un message client sans relecture', 'Faire générer un engagement de délai ou de prix sans arbitrage humain']
    }
  ],

  scenarios: {
    facture: {
      onglet: 'Facture entrante',
      title: 'Facture fournisseur — reçue par mail ce matin',
      steps: [
        { k: '01 · Entrée', t: 'Une facture arrive', p: 'PDF fournisseur reçu sur la boîte dédiée d’un dossier commerce, 1 240 € TTC.' },
        { k: '02 · Extraction IA', t: 'Lecture des champs clés', p: 'Fournisseur, date, HT, TVA, TTC, numéro de pièce, et détection d’un taux de TVA inhabituel.' },
        { k: '03 · Proposition', t: 'Imputation suggérée', p: 'Compte de charge proposé par analogie avec les écritures passées du même fournisseur.' },
        { k: '04 · Validation', t: 'Le collaborateur tranche', p: 'Rien n’est passé en comptabilité sans acceptation explicite de l’imputation proposée.' }
      ],
      preview: [
        { l: 'Champs extraits', t: 'Fournisseur : SARL Delmas · Facture F-2026-0412 · 1 033,33 € HT · TVA 20 % · 1 240,00 € TTC.' },
        { l: 'Point à vérifier', t: 'Le taux lu (20 %) ne correspond pas au taux habituel de ce fournisseur (10 %). À confirmer avant passage.' },
        { l: 'Imputation proposée', t: '« Compte 6068 — autres matières et fournitures, par cohérence avec les 11 écritures précédentes de ce fournisseur. Proposition à valider. »' }
      ],
      doneTxt: '✓ Imputation validée (simulation) — écriture prête à passer, pièce rattachée au dossier.'
    },
    question: {
      onglet: 'Question client',
      title: 'Question client récurrente — TVA sur acquisition intracommunautaire',
      steps: [
        { k: '01 · Entrée', t: 'Un client écrit', p: 'Question posée pour la troisième fois ce mois-ci par des dossiers différents.' },
        { k: '02 · Recherche', t: 'Sources rattachées', p: 'La réponse est construite à partir des textes publics, avec les références citées.' },
        { k: '03 · Rédaction', t: 'Brouillon préparé', p: 'Réponse en langage client, sans jargon, avec la liste des pièces à fournir.' },
        { k: '04 · Validation', t: 'Un inscrit relit', p: 'Aucune réponse engageante ne part sans relecture ; le brouillon ne quitte pas le cabinet seul.' }
      ],
      preview: [
        { l: 'Question posée', t: 'Mon fournisseur allemand ne m’a pas facturé de TVA, est-ce normal et que dois-je déclarer ?' },
        { l: 'Sources citées', t: 'Références publiques rattachées à chaque affirmation, pour que le relecteur contrôle en une minute.' },
        { l: 'Brouillon préparé', t: '« Bonjour, c’est normal : en acquisition intracommunautaire, la TVA est autoliquidée par vos soins. Concrètement, nous la déclarons à la fois en TVA collectée et en TVA déductible, l’opération est donc neutre pour votre trésorerie. Merci de nous transmettre… »' }
      ],
      doneTxt: '✓ Réponse validée (simulation) — relue par un inscrit, prête à partir au client.'
    },
    bilan: {
      onglet: 'Rendez-vous bilan',
      title: 'Rendez-vous bilan — note de préparation pour l’associé',
      steps: [
        { k: '01 · Entrée', t: 'Le dossier est révisé', p: 'Balance définitive et comparatif N-1 disponibles, rendez-vous client dans 48 heures.' },
        { k: '02 · Analyse', t: 'Variations repérées', p: 'Les écarts significatifs sont isolés et classés par ordre d’importance pour le dirigeant.' },
        { k: '03 · Rédaction', t: 'Note de synthèse', p: 'Une page : ce qui a bougé, pourquoi, et les trois questions à poser au client.' },
        { k: '04 · Validation', t: 'L’associé complète', p: 'La note est un point de départ pour l’entretien, pas un livrable envoyé au client.' }
      ],
      preview: [
        { l: 'Variations repérées', t: 'Marge brute −4,2 points · Masse salariale +11 % · Délai client moyen passé de 38 à 52 jours.' },
        { l: 'À éclaircir avec le dirigeant', t: 'Origine de la dégradation du délai client, embauches de mars, et hausse du poste sous-traitance.' },
        { l: 'Note préparée', t: '« Trois sujets à aborder en priorité. Le délai de règlement client s’allonge de deux semaines et pèse sur la trésorerie malgré un chiffre d’affaires stable… »' }
      ],
      doneTxt: '✓ Note validée (simulation) — prête pour l’entretien, à compléter par l’associé.'
    }
  },

  quiz: [
    {
      q: 'Vos collaborateurs utilisent-ils déjà l’IA (ChatGPT, Claude, Copilot…) sur leurs dossiers ?',
      p: 'roi',
      opts: [
        { t: 'Non, presque personne, ou seulement par curiosité', v: 1 },
        { t: 'Quelques-uns bricolent chacun dans leur coin', v: 2 },
        { t: 'Oui, régulièrement, avec des cas partagés entre pôles', v: 3 }
      ]
    },
    {
      q: 'Sur quels comptes vos dossiers clients sont-ils traités aujourd’hui ?',
      p: 'sec',
      opts: [
        { t: 'Comptes personnels gratuits, sans règle écrite', v: 1 },
        { t: 'Un mélange de comptes perso et d’un compte cabinet', v: 2 },
        { t: 'Uniquement des comptes professionnels contractualisés', v: 3 }
      ]
    },
    {
      q: 'Existe-t-il une règle écrite sur ce qui peut être transmis à un outil d’IA ?',
      p: 'cad',
      opts: [
        { t: 'Rien d’écrit, chacun fait au jugé', v: 1 },
        { t: 'Des consignes orales, jamais formalisées', v: 2 },
        { t: 'Une charte écrite, connue et appliquée', v: 3 }
      ]
    },
    {
      q: 'Combien de temps par semaine passe-t-il en tâches répétitives à faible valeur ?',
      p: 'roi',
      opts: [
        { t: 'Beaucoup, mais nous ne l’avons jamais mesuré', v: 1 },
        { t: 'Nous avons une idée approximative par pôle', v: 2 },
        { t: 'C’est mesuré, et quelques tâches sont déjà automatisées', v: 3 }
      ]
    },
    {
      q: 'Qui relit ce que produit l’IA avant qu’un client le reçoive ?',
      p: 'cad',
      opts: [
        { t: 'Personne de désigné, cela dépend du collaborateur', v: 1 },
        { t: 'Le chef de mission, quand il y pense', v: 2 },
        { t: 'Un inscrit, systématiquement, sur tout ce qui engage', v: 3 }
      ]
    }
  ]
};
