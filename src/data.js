// Contenu original de révision PRINCE2 7 Foundation (français).
// Les questions sont rédigées pour cet outil : ce ne sont pas des questions officielles.
const THEMES = [
  { id: "vue", nom: "Vue d’ensemble et éléments intégrés", court: "Vue d’ensemble" },
  { id: "pri", nom: "Les 7 principes", court: "Principes" },
  { id: "ppl", nom: "Personnes et contexte du projet", court: "Personnes & contexte" },
  { id: "bc",  nom: "Pratique Business case", court: "Business case" },
  { id: "org", nom: "Pratique Organisation", court: "Organisation" },
  { id: "pln", nom: "Pratique Plans", court: "Plans" },
  { id: "qua", nom: "Pratique Qualité", court: "Qualité" },
  { id: "rsk", nom: "Pratique Risques", court: "Risques" },
  { id: "iss", nom: "Pratique Issues", court: "Issues" },
  { id: "prg", nom: "Pratique Progression", court: "Progression" },
  { id: "prc", nom: "Les 7 processus", court: "Processus" },
  { id: "prd", nom: "Produits de management", court: "Produits" }
];

// ---------- FICHES ----------
const FICHES = {
  vue: `
<p><b>Projet (PRINCE2 7)</b> : organisation <b>temporaire</b> créée pour livrer un ou plusieurs produits métier selon un <b>business case</b> convenu.</p>
<h4>Ce qui distingue un projet du « business as usual »</h4>
<ul><li><b>Changement</b> : le projet introduit un changement dans l’organisation.</li><li><b>Temporaire</b> : début et fin définis.</li><li><b>Transverse</b> : implique plusieurs fonctions ou organisations.</li><li><b>Unique</b> : chaque projet est différent.</li><li><b>Incertain</b> : donc plus risqué que les opérations courantes.</li></ul>
<h4>Les 5 éléments intégrés</h4>
<table><tr><th>Élément</th><th>Rôle</th></tr>
<tr><td>Principes</td><td>Obligations universelles qui déterminent si le projet est vraiment géré avec PRINCE2.</td></tr>
<tr><td>Personnes</td><td>Leadership, gestion du changement, équipes, communication : la méthode est appliquée par et pour des personnes.</td></tr>
<tr><td>Pratiques</td><td>Les 7 aspects à traiter en continu tout au long du projet.</td></tr>
<tr><td>Processus</td><td>Les 7 étapes chronologiques du cycle de vie, du démarrage à la clôture.</td></tr>
<tr><td>Contexte du projet</td><td>L’environnement qui oblige à adapter (tailoring) la méthode.</td></tr></table>
<h4>Les 7 aspects de performance à piloter</h4>
<p><b>Temps, coût, périmètre, qualité, bénéfices, risques, durabilité</b> (la durabilité est l’ajout majeur de la version 7). Ce sont aussi les 7 axes de tolérance.</p>
<h4>Nouveautés clés de la v7</h4>
<ul><li>Élément « Personnes » et « Contexte du projet » explicitement intégrés.</li><li>Les « thèmes » deviennent des <b>pratiques</b>.</li><li>Durabilité intégrée comme objectif de performance.</li><li>Approches de gestion des données et du numérique, approche commerciale, approche de durabilité.</li><li>Produits de management regroupés : les <b>approches</b> de gestion sont réunies dans le PID et le <b>journal du projet</b> (<i>project log</i>) regroupe journaux et registres.</li><li>Pratique « Changement » renommée <b>Issues</b>.</li></ul>`,

  pri: `
<p>Les principes sont <b>universels</b> (tout type de projet), <b>auto-validants</b> (prouvés par l’usage) et <b>responsabilisants</b> (ils donnent confiance pour adapter). Si un seul n’est pas appliqué, ce n’est pas un projet PRINCE2.</p>
<table><tr><th>Principe</th><th>À retenir</th></tr>
<tr><td>1. Justification continue pour l’entreprise</td><td>Le projet doit rester désirable, viable et réalisable ; la justification est documentée et vérifiée tout au long. Si elle disparaît, on arrête le projet.</td></tr>
<tr><td>2. Apprendre de l’expérience</td><td>On cherche, enregistre et applique les leçons au démarrage, pendant et à la fin du projet.</td></tr>
<tr><td>3. Rôles, responsabilités et relations définis</td><td>Représenter les intérêts business, utilisateurs et fournisseurs ; savoir qui fait quoi et comment les personnes interagissent.</td></tr>
<tr><td>4. Gérer par séquences</td><td>Projet planifié, suivi et contrôlé séquence par séquence (management stages) ; décision go/no-go à chaque fin de séquence.</td></tr>
<tr><td>5. Gérer par exception</td><td>Tolérances définies sur les 7 aspects ; on délègue l’autorité et on n’escalade que si une tolérance risque d’être dépassée.</td></tr>
<tr><td>6. Se focaliser sur les produits</td><td>Définir et s’accorder sur les produits (et leurs critères de qualité) avant de planifier les activités.</td></tr>
<tr><td>7. Adapter au projet</td><td>Adapter la méthode au contexte : taille, complexité, risque, importance, capacité des équipes.</td></tr></table>
<p class="tip">Astuce mémo : <b>J-A-R-S-E-P-A</b> → Justification, Apprendre, Rôles, Séquences, Exception, Produits, Adapter.</p>`,

  ppl: `
<h4>Élément « Personnes »</h4>
<ul><li><b>Leadership</b> : influencer sans forcément d’autorité hiérarchique, dans un environnement souvent matriciel.</li><li><b>Gestion du changement métier</b> : les produits ne créent de la valeur que si les personnes les adoptent ; il faut identifier les parties prenantes impactées et les accompagner.</li><li><b>Équipes</b> : constituer, développer et faire collaborer des équipes souvent pluri-organisationnelles.</li><li><b>Communication</b> : planifiée dans l’<b>approche de gestion de la communication</b> ; adaptée à chaque partie prenante.</li><li><b>Culture</b> : la culture organisationnelle influence comment la méthode est appliquée.</li></ul>
<h4>Parties prenantes</h4><p>Toute personne, groupe ou organisation qui peut affecter, être affectée ou se percevoir comme affectée par le projet. L’<b>engagement des parties prenantes</b> est continu : identifier, analyser, planifier l’engagement, s’engager, mesurer l’efficacité.</p>
<h4>Contexte du projet et adaptation (tailoring)</h4>
<ul><li>On adapte la méthode à l’<b>environnement</b> (organisation, réglementation, normes) et aux <b>facteurs du projet</b> (taille, complexité, risque, approche de livraison).</li><li>Adapter = modifier pratiques, processus, rôles, produits et terminologie, <b>jamais supprimer un principe</b>.</li><li>Les décisions d’adaptation sont documentées dans le <b>document d’initiation du projet (PID)</b>.</li><li>Exemples de contexte : projet multi-organisationnel, relation client/fournisseur commerciale, projet au sein d’un programme, approche agile ou linéaire-séquentielle, projet à faible complexité.</li></ul>
<h4>Approche de livraison</h4><p>Linéaire-séquentielle (cycle en V, cascade), itérative-incrémentale (agile) ou hybride. PRINCE2 reste compatible : les séquences de management sont distinctes des étapes ou itérations de livraison.</p>`,

  bc: `
<p><b>Objectif</b> : établir des mécanismes pour juger si le projet est (et reste) <b>désirable, viable et réalisable</b>, comme support à la décision d’investissement. Soutient le principe de justification continue.</p>
<h4>Vocabulaire</h4>
<table><tr><th>Terme</th><th>Définition</th><th>Exemple (salle blanche)</th></tr>
<tr><td>Output (livrable)</td><td>Produit spécialiste livré par le projet</td><td>Nouvelle salle blanche qualifiée</td></tr>
<tr><td>Outcome (résultat)</td><td>Changement résultant de l’utilisation des outputs</td><td>Production possible en classe B</td></tr>
<tr><td>Bénéfice</td><td>Amélioration mesurable d’un résultat, perçue comme un avantage par une partie prenante</td><td>-30 % de lots rejetés</td></tr>
<tr><td>Désavantage (dis-benefit)</td><td>Résultat mesurable perçu comme négatif par une partie prenante</td><td>Plus de temps d’habillage</td></tr></table>
<h4>Produits de management</h4>
<ul><li><b>Business case</b> : raisons, options, bénéfices et désavantages, délai, coûts, investissement, risques majeurs.</li><li><b>Approche de gestion des bénéfices</b> : comment, quand et par qui les bénéfices seront mesurés (souvent après la clôture du projet).</li><li><b>Approche de gestion de la durabilité</b> : objectifs environnementaux et sociaux et comment ils seront mesurés.</li></ul>
<h4>Technique du business case : 4 étapes</h4>
<ol><li><b>Élaborer</b> (develop) : esquisse (outline) dans le <i>project brief</i> pendant Élaborer le projet ; détaillé pendant Initialiser le projet, en comparant les options (ne rien faire, faire le minimum, faire plus).</li><li><b>Vérifier</b> (check) : le comité contrôle que le projet reste justifié à chaque point de décision (fin de SU, fin d’IP, fin de séquence, plan d’exception).</li><li><b>Maintenir</b> (maintain) : mettre à jour coûts, délais, risques et bénéfices avec les données réelles, par exemple quand un nouveau risque ou une issue change l’équilibre.</li><li><b>Confirmer</b> (confirm) : vérifier que les bénéfices sont obtenus, mesurés selon l’approche de gestion des bénéfices, pendant et après le projet.</li></ol>
<h4>Responsabilités</h4><ul><li><b>Exécutif</b> : propriétaire du business case, garantit l’optimisation de la valeur.</li><li><b>Utilisateur principal</b> : spécifie les bénéfices et répond de leur réalisation.</li><li><b>Fournisseur principal</b> : confirme la faisabilité technique et les coûts côté fournisseur.</li><li><b>Chef de projet</b> : prépare le business case pour l’exécutif.</li></ul>`,

  org: `
<p><b>Objectif</b> : définir et établir la structure de responsabilités du projet (qui dirige, gère, livre).</p>
<h4>Les 3 intérêts principaux (primary interests)</h4>
<ul><li><b>Business</b> : le projet en vaut-il la peine ? (Exécutif)</li><li><b>Utilisateur</b> : ceux qui utiliseront les produits et en tireront les bénéfices (Utilisateur principal)</li><li><b>Fournisseur</b> : ceux qui fournissent les compétences et produisent (Fournisseur principal)</li></ul>
<h4>Niveaux d’organisation</h4>
<table><tr><th>Niveau</th><th>Qui</th><th>Rôle</th></tr>
<tr><td>Couche business (commanditaire)</td><td>Direction, programme, client</td><td>Mandate le projet, fixe les tolérances du projet</td></tr>
<tr><td>Diriger</td><td>Comité de pilotage (project board)</td><td>Responsable du succès, prend les décisions clés, fixe les tolérances de séquence</td></tr>
<tr><td>Gérer</td><td>Chef de projet</td><td>Gestion au quotidien dans les tolérances</td></tr>
<tr><td>Livrer</td><td>Chef d’équipe / équipes</td><td>Produit les produits spécialistes</td></tr></table>
<h4>Rôles clés</h4>
<ul><li><b>Exécutif</b> : décideur unique, responsable final (« single point of accountability »), préside le comité, possède le business case.</li><li><b>Utilisateur principal</b> : exigences, critères d’acceptation, bénéfices.</li><li><b>Fournisseur principal</b> : ressources et qualité technique des produits.</li><li><b>Assurance projet</b> : contrôle indépendant <b>du chef de projet</b> pour le compte du comité (pas pour le chef de projet).</li><li><b>Autorité de changement</b> : déléguée par le comité pour approuver des demandes de changement dans une limite (budget de changement).</li><li><b>Chef de projet</b> : un seul, gère au quotidien, ne peut pas partager son rôle avec l’exécutif.</li><li><b>Chef d’équipe</b> : facultatif, produit les produits du lot de travaux.</li><li><b>Support projet</b> : administration, gestion des versions, outils ; peut être combiné avec le chef de projet, <b>pas avec l’assurance</b>.</li></ul>
<h4>Technique d’organisation : 5 étapes</h4><ol><li><b>Comprendre l’écosystème organisationnel</b> : parties prenantes, culture, gouvernance existante.</li><li><b>Concevoir l’écosystème du projet</b> : structure de l’équipe, rôles, niveaux d’autorité.</li><li><b>Développer l’écosystème du projet</b> : constituer l’équipe, accueillir et intégrer les membres (onboarding, visites de site), développer les compétences.</li><li><b>Gérer les changements</b> de l’écosystème du projet : arrivées, départs, nouveaux fournisseurs.</li><li><b>Réintégrer</b> (transition) le projet dans l’écosystème organisationnel à la clôture.</li></ol>
<h4>Règles à retenir</h4><ul><li>Exécutif et chef de projet ne peuvent pas être la même personne.</li><li>Un seul exécutif, mais plusieurs utilisateurs ou fournisseurs principaux possibles.</li><li>Les rôles peuvent être combinés ou partagés si pas de conflit d’intérêts.</li><li><b>Approche de gestion de la communication</b> : définit les moyens et fréquences de communication avec les parties prenantes.</li></ul>`,

  pln: `
<p><b>Objectif</b> : faciliter la communication et le contrôle en définissant les produits à livrer, et le <b>quoi, comment, par qui, combien et quand</b>.</p>
<h4>Niveaux de plan</h4>
<table><tr><th>Plan</th><th>Utilisé par</th><th>Contenu</th></tr>
<tr><td>Plan de projet</td><td>Comité de pilotage</td><td>Vue d’ensemble, jalons et séquences ; base pour mesurer la progression du projet</td></tr>
<tr><td>Plan de séquence</td><td>Chef de projet</td><td>Détail de la séquence en cours, produit vers la fin de la séquence précédente</td></tr>
<tr><td>Plan d’équipe</td><td>Chef d’équipe</td><td>Facultatif, pour réaliser un lot de travaux</td></tr>
<tr><td>Plan d’exception</td><td>Comité ou couche business</td><td>Remplace le plan dont la tolérance est menacée</td></tr></table>
<h4>Technique de planification basée sur les produits</h4>
<ol><li>Rédiger la <b>description du produit du projet</b> (PPD).</li><li>Créer l’<b>organigramme des produits</b> (product breakdown structure).</li><li>Rédiger les <b>descriptions de produit</b>.</li><li>Créer le <b>diagramme de flux des produits</b> (ordre de création et dépendances).</li></ol>
<h4>Étapes de planification</h4><p>Définir et analyser les produits → organiser les lots de travaux → estimer → établir le calendrier (ressources, jalons, budgets) → documenter le plan (y compris hypothèses et risques).</p>
<h4>À retenir</h4><ul><li>Horizon de planification : on ne planifie en détail que ce qui est prévisible (d’où le plan de séquence).</li><li>Produits externes : produits nécessaires mais fournis hors du projet (représentés différemment dans l’organigramme).</li><li>Budget du projet = coûts + budget risques + budget de changement (+ tolérance de coût).</li><li>Le nombre et la longueur des séquences de management dépendent du risque, de la complexité et des points de décision.</li></ul>`,

  qua: `
<p><b>Objectif</b> : définir et mettre en œuvre les moyens permettant au projet de créer et vérifier des produits <b>adaptés à l’usage</b> (fit for purpose).</p>
<h4>Planification qualité</h4>
<ul><li><b>Attentes qualité du client</b> : énoncé général des attentes, recueilli pendant Élaborer le projet.</li><li><b>Critères d’acceptation</b> : liste mesurable et priorisée des attributs que le produit du projet doit avoir pour être accepté.</li><li><b>Description du produit du projet</b> : contient les deux points précédents.</li><li><b>Approche de gestion de la qualité</b> : normes, méthodes, rôles et responsabilités qualité du projet.</li><li><b>Descriptions de produit</b> : critères qualité, tolérance qualité, méthode de contrôle et responsabilités par produit.</li><li><b>Registre qualité</b> : résumé de toutes les activités qualité prévues et réalisées.</li></ul>
<h4>Contrôle qualité</h4><ul><li>Exécuter les méthodes qualité (en cours de production ou par inspection).</li><li>Conserver les <b>enregistrements qualité</b>, d’<b>approbation</b> et d’<b>acceptation</b>.</li></ul>
<h4>Assurance qualité vs assurance projet</h4><ul><li><b>Assurance qualité</b> : indépendante du projet, responsabilité de la couche business (l’organisation), vérifie que le projet respecte les normes de l’organisation.</li><li><b>Assurance projet</b> : pour le compte du comité de pilotage, indépendante du chef de projet.</li></ul>
<h4>Technique qualité : les temps forts</h4><ol><li><b>Recueillir les exigences</b> : attentes qualité du client et critères d’acceptation (description du produit du projet).</li><li><b>Planifier la qualité</b> : approche de gestion de la qualité, descriptions de produit, registre qualité.</li><li><b>Contrôler la qualité</b> : exécuter les méthodes (tests, revues, inspections) et consigner les résultats.</li><li><b>Accepter les produits</b> : après les tests, l’utilisateur approuve et <b>prend possession</b> du produit ; l’acceptation est enregistrée.</li></ol>
<h4>Technique de revue qualité : 4 rôles</h4><p><b>Président</b> (chair), <b>présentateur</b> (presenter, souvent le producteur), <b>relecteurs</b> (reviewers), <b>administrateur</b> (prend les notes). Résultats : complet, complet sous conditions, incomplet.</p>`,

  rsk: `
<p><b>Objectif</b> : identifier, évaluer et maîtriser l’incertitude pour améliorer la capacité du projet à réussir.</p>
<p><b>Risque</b> : événement incertain qui, s’il se produit, a un effet sur les objectifs. <b>Menace</b> = effet négatif ; <b>opportunité</b> = effet positif.</p>
<h4>Termes clés</h4><ul><li><b>Appétence au risque</b> : quantité de risque qu’une organisation est prête à accepter (attitude).</li><li><b>Tolérance aux risques</b> : seuil d’exposition qui, s’il est dépassé, déclenche une escalade.</li><li><b>Propriétaire du risque</b> : personne responsable de gérer, suivre et contrôler un risque.</li><li><b>Propriétaire de l’action</b> (<i>risk action owner</i>) : personne qui réalise une action de réponse précise, pour le compte du propriétaire du risque.</li><li><b>Budget risques</b> : somme réservée pour financer les réponses aux risques.</li><li>Description d’un risque : <b>cause → événement → effet</b>.</li><li>Évaluation : <b>probabilité, impact, proximité</b> ; valeur attendue = coût × probabilité.</li></ul>
<h4>Technique des risques</h4><p><b>Identifier → Évaluer → Planifier → Mettre en œuvre</b>, avec <b>Communiquer</b> en continu.</p><ul><li><b>Identifier</b> commence par le <b>contexte</b> : objectifs, appétence au risque et définition de l’<b>approche de gestion des risques</b>, puis la recherche des menaces et opportunités (cause → événement → effet).</li><li><b>Évaluer</b> : estimer probabilité, impact et proximité, puis l’exposition globale.</li><li><b>Planifier</b> : choisir les réponses et nommer propriétaire du risque et propriétaires des actions.</li><li><b>Mettre en œuvre</b> : réaliser les réponses, suivre leur efficacité.</li></ul>
<h4>Biais de décision</h4><p>Les décisions sur les risques sont dégradées par des biais : <b>aversion à la perte</b> (on surpondère ce qu’on risque de perdre et on refuse des options raisonnables), <b>optimisme</b> (« on a toujours réussi »), <b>biais de confirmation</b>, pensée de groupe. Une <b>culture du risque</b> ouverte et l’usage de <b>données</b> objectives les limitent.</p>
<h4>Réponses</h4><table><tr><th>Menaces</th><th>Opportunités</th></tr><tr><td>Éviter</td><td>Exploiter</td></tr><tr><td>Réduire</td><td>Accroître (enhance)</td></tr><tr><td>Transférer</td><td>—</td></tr><tr><td>Partager</td><td>Partager</td></tr><tr><td>Accepter</td><td>Rejeter</td></tr><tr><td>Préparer un plan de repli (contingence)</td><td>Préparer un plan de contingence</td></tr></table>
<h4>Produits</h4><ul><li><b>Approche de gestion des risques</b> : procédure, outils, échelles, appétence, rôles.</li><li><b>Registre des risques</b> : enregistre tous les risques identifiés.</li></ul>`,

  iss: `
<p><b>Objectif</b> : collecter, évaluer et traiter les issues pouvant affecter le projet, et contrôler les changements des produits de référence (baselines).</p>
<p><b>Issue</b> : événement pertinent qui <b>s’est produit</b>, non planifié, nécessitant une action de management (≠ risque qui est incertain).</p>
<h4>Types d’issues</h4><p class="tip">« Toutes les issues n’entraînent pas un changement, mais tout changement commence par une issue. » (B. Bigelow, co-auteur de PRINCE2 7)</p><ul><li><b>Demande de changement</b> : proposition de modifier une référence (baseline).</li><li><b>Hors spécification</b> : quelque chose qui devrait être fourni et ne l’est pas, ou ne le sera pas (ou ne répond pas aux critères).</li><li><b>Problème / préoccupation</b> : toute autre issue à résoudre ou escalader.</li><li><b>Opportunité métier</b> : la v7 mentionne aussi qu’une issue peut être une opportunité pour l’organisation.</li></ul>
<h4>Procédure de gestion des issues</h4><p><b>Capturer → Évaluer → Recommander (proposer) → Décider → Mettre en œuvre</b>.</p><p>L’évaluation met en balance l’avantage apporté par un changement et l’impact de sa mise en œuvre.</p>
<ul><li>Capturer : traitement <b>informel</b> (journal du projet) ou <b>formel</b> (registre des issues + rapport d’issue).</li><li>Les décisions sur les demandes de changement reviennent au <b>comité</b> ou à l’<b>autorité de changement</b>.</li></ul>
<h4>Produits</h4><ul><li><b>Approche de gestion des issues</b> (et contrôle des changements).</li><li><b>Registre des issues</b> : issues gérées formellement.</li><li><b>Rapport d’issue</b> : description, analyse d’impact, options, recommandation, décision.</li><li><b>Journal du projet</b> : regroupe les éléments informels (journal quotidien : actions, issues mineures) et les leçons.</li><li><b>Registre des produits</b> : statut et versions des produits (gestion de configuration).</li></ul>
<h4>Budget de changement</h4><p>Somme allouée à l’autorité de changement pour financer les demandes de changement approuvées.</p>`,

  prg: `
<p><b>Objectif</b> : établir les mécanismes pour suivre et comparer le réalisé au prévu, prévoir les objectifs et permettre de corriger ou d’escalader.</p>
<h4>Tolérances (7 axes)</h4><p>Temps, coût, périmètre, qualité, bénéfices, risques, durabilité.</p>
<table><tr><th>Niveau</th><th>Fixe les tolérances…</th><th>En cas de prévision de dépassement</th></tr>
<tr><td>Couche business</td><td>…du projet (pour le comité)</td><td>—</td></tr>
<tr><td>Comité de pilotage</td><td>…de séquence (pour le chef de projet)</td><td>Escalade à la couche business si tolérance projet menacée</td></tr>
<tr><td>Chef de projet</td><td>…du lot de travaux (pour le chef d’équipe)</td><td>Rapport d’exception au comité</td></tr>
<tr><td>Chef d’équipe</td><td>—</td><td>Issue au chef de projet</td></tr></table>
<h4>Contrôles</h4><ul><li><b>Pilotés par événement</b> : fin de séquence, autorisation de lot de travaux, exception, clôture.</li><li><b>Pilotés par le temps</b> : rapport d’avancement (highlight, chef de projet → comité), rapport de point de contrôle (checkpoint, chef d’équipe → chef de projet).</li></ul>
<h4>Séquences de management</h4><p>Le projet compte au minimum <b>deux séquences</b> : la séquence d’initialisation et au moins une séquence de livraison. Les séquences de management ne se chevauchent pas (contrairement aux étapes techniques/de livraison).</p>
<h4>Exception</h4><p>Une exception existe quand on <b>prévoit</b> qu’une tolérance sera dépassée (pas besoin d’attendre le dépassement). Le chef de projet produit un <b>rapport d’exception</b> ; le comité peut demander un <b>plan d’exception</b>.</p>
<h4>Technique de gestion de la progression</h4><ul><li><b>Définir les références</b> (baselines) qui servent à mesurer la progression : plans, descriptions de produit, lots de travaux.</li><li><b>Revoir la progression</b> par rapport aux plans et aux tolérances.</li><li><b>Capturer et rapporter les leçons</b>.</li><li><b>Rendre compte</b> (rapports pilotés par le temps ou par les événements).</li><li><b>Prévoir</b> (forecast) la fin probable à partir du réalisé.</li><li><b>Escalader</b> dès qu’une tolérance est menacée.</li></ul><p>La v7 insiste sur l’usage des <b>données et systèmes</b> (tableaux de bord, données de suivi fiables) pour revoir la progression.</p>
<h4>Revue de la progression</h4><p>Utiliser le journal du projet, les registres (issues, risques, qualité, produits) et le plan. Les leçons sont capturées dans le journal du projet puis dans un rapport de leçons.</p>`,

  prc: `
<table><tr><th>Processus</th><th>Qui / quand</th><th>Points clés</th></tr>
<tr><td><b>Élaborer le projet</b> (SU)</td><td>Avant le projet ; déclencheur : mandat de projet</td><td>Nommer l’exécutif et le chef de projet, capturer les leçons, concevoir l’équipe de management, préparer l’esquisse du business case, choisir l’approche de projet, rédiger le project brief, planifier la séquence d’initialisation. Question : le projet est-il viable et intéressant ?</td></tr>
<tr><td><b>Diriger le projet</b> (DP)</td><td>Comité de pilotage, du début à la fin</td><td>Autoriser l’initialisation, autoriser le projet, autoriser une séquence ou un plan d’exception, donner des directives ad hoc, autoriser la clôture. Le comité ne gère pas au quotidien.</td></tr>
<tr><td><b>Initialiser le projet</b> (IP)</td><td>Chef de projet, séquence d’initialisation</td><td>Approches (qualité, risques, issues, communication, bénéfices, durabilité, commerciale, données…), contrôles, plan de projet, business case détaillé, adapter la méthode, assembler le <b>PID</b>.</td></tr>
<tr><td><b>Contrôler une séquence</b> (CS)</td><td>Chef de projet, séquences de livraison</td><td>Autoriser, revoir et recevoir les lots de travaux ; suivre la progression ; rapports d’avancement ; capturer et examiner issues et risques ; actions correctives ; escalader.</td></tr>
<tr><td><b>Gérer la livraison des produits</b> (MP)</td><td>Chef d’équipe</td><td>Accepter un lot de travaux, exécuter (produire + contrôle qualité), livrer le lot. Lien formel avec le chef de projet.</td></tr>
<tr><td><b>Gérer une limite de séquence</b> (SB)</td><td>Chef de projet, vers la fin de chaque séquence (sauf la dernière) ou en exception</td><td>Préparer la séquence suivante ou le plan d’exception, mettre à jour plan de projet et business case, rapport de fin de séquence.</td></tr>
<tr><td><b>Clôturer le projet</b> (CP)</td><td>Chef de projet, fin de la dernière séquence (ou clôture prématurée)</td><td>Préparer la clôture planifiée ou prématurée, transférer les produits, évaluer le projet (rapport de fin de projet, leçons), recommander la clôture au comité.</td></tr></table>
<p class="tip">Ordre chronologique : <b>SU → DP → IP → (CS + MP + SB)… → CP</b>, avec DP en parallèle tout au long.</p>`,

  prd: `
<h4>Bases (baselines) — instantanés approuvés, sous contrôle des changements</h4>
<p>Business case, plans (projet, séquence, équipe, exception), descriptions de produit, description du produit du projet, PID, lot de travaux, approches (bénéfices, communication, qualité, risques, issues/changement, durabilité, commerciale, données et numérique), project brief, mandat de projet (déclencheur).</p>
<h4>Enregistrements (records) — informations dynamiques</h4>
<p>Journal du projet (project log : journal quotidien + journal des leçons), registre des issues, registre des risques, registre qualité, registre des produits.</p>
<h4>Rapports</h4>
<table><tr><th>Rapport</th><th>De → À</th><th>Quand</th></tr>
<tr><td>Rapport de point de contrôle (checkpoint)</td><td>Chef d’équipe → chef de projet</td><td>Fréquence définie dans le lot de travaux</td></tr>
<tr><td>Rapport d’avancement (highlight)</td><td>Chef de projet → comité</td><td>Fréquence définie par le comité</td></tr>
<tr><td>Rapport de fin de séquence</td><td>Chef de projet → comité</td><td>Fin de séquence (SB)</td></tr>
<tr><td>Rapport d’exception</td><td>Chef de projet → comité</td><td>Prévision de dépassement de tolérance</td></tr>
<tr><td>Rapport d’issue</td><td>Chef de projet</td><td>Issue gérée formellement</td></tr>
<tr><td>Rapport de leçons</td><td>Chef de projet → comité / organisation</td><td>Fin de séquence ou de projet</td></tr>
<tr><td>Rapport de fin de projet</td><td>Chef de projet → comité</td><td>Clôturer le projet</td></tr></table>
<h4>Documents essentiels</h4><ul><li><b>Mandat de projet</b> : déclencheur fourni par la couche business.</li><li><b>Project brief</b> : base pour décider de lancer l’initialisation (SU).</li><li><b>PID</b> (document d’initiation du projet) : base de l’autorisation du projet ; « contrat » entre comité et chef de projet.</li><li><b>Lot de travaux</b> (work package) : accord entre chef de projet et chef d’équipe.</li></ul>`
};

// ---------- FLASHCARDS [thème, recto, verso] ----------
const CARDS = [
 ["vue","Les 5 éléments intégrés de PRINCE2 7 ?","Principes, personnes, pratiques, processus, contexte du projet."],
 ["vue","Les 7 aspects de performance (et de tolérance) ?","Temps, coût, périmètre, qualité, bénéfices, risques, durabilité."],
 ["vue","Les 5 caractéristiques d’un projet ?","Changement, temporaire, transverse, unique, incertain."],
 ["vue","Définition d’un projet en PRINCE2 7 ?","Organisation temporaire créée pour livrer un ou plusieurs produits métier selon un business case convenu."],
 ["vue","Comment s’appellent les « thèmes » de la v6 en v7 ?","Les pratiques (et le thème Changement devient la pratique Issues)."],
 ["vue","Quel nouvel aspect de performance la v7 a-t-elle ajouté ?","La durabilité (sustainability)."],
 ["pri","Les 7 principes ?","Justification continue, apprendre de l’expérience, rôles/responsabilités/relations définis, gérer par séquences, gérer par exception, focalisation produits, adapter au projet."],
 ["pri","Les 3 caractéristiques des principes ?","Universels, auto-validants, responsabilisants."],
 ["pri","Quel principe impose de vérifier que le projet reste désirable, viable et réalisable ?","Justification continue pour l’entreprise."],
 ["pri","Quel principe repose sur les tolérances ?","Gérer par exception."],
 ["pri","Quel principe impose de définir les produits avant les activités ?","Se focaliser sur les produits."],
 ["pri","Peut-on supprimer un principe lors de l’adaptation ?","Non. Tous les principes doivent être appliqués ; on adapte pratiques, processus, rôles et produits."],
 ["pri","Quand faut-il chercher les leçons ?","Au démarrage, pendant et à la fin du projet (principe Apprendre de l’expérience)."],
 ["ppl","Que signifie « tailoring » ?","Adapter la méthode au contexte et aux facteurs du projet sans supprimer de principe."],
 ["ppl","Où sont documentées les décisions d’adaptation ?","Dans le document d’initiation du projet (PID)."],
 ["ppl","Définition d’une partie prenante ?","Personne, groupe ou organisation qui peut affecter, être affectée ou se percevoir comme affectée par le projet."],
 ["ppl","Quel produit définit comment communiquer avec les parties prenantes ?","L’approche de gestion de la communication."],
 ["ppl","Pourquoi la gestion du changement métier est-elle clé ?","Les bénéfices n’apparaissent que si les personnes adoptent et utilisent les produits."],
 ["ppl","Les 3 grandes approches de livraison ?","Linéaire-séquentielle, itérative-incrémentale (agile), hybride."],
 ["bc","Output ?","Produit spécialiste livré par le projet."],
 ["bc","Outcome ?","Changement résultant de l’utilisation des outputs."],
 ["bc","Bénéfice ?","Amélioration mesurable résultant d’un outcome, perçue comme un avantage par une partie prenante."],
 ["bc","Désavantage (dis-benefit) ?","Résultat mesurable perçu comme négatif par une ou plusieurs parties prenantes."],
 ["bc","Qui possède le business case ?","L’exécutif."],
 ["bc","Qui spécifie les bénéfices et répond de leur réalisation ?","L’utilisateur principal (senior user)."],
 ["bc","Quand l’esquisse du business case est-elle produite ?","Pendant Élaborer le projet (dans le project brief)."],
 ["bc","Que décrit l’approche de gestion des bénéfices ?","Comment, quand et par qui les bénéfices seront mesurés, y compris après la clôture."],
 ["bc","Les 3 critères d’un projet justifié ?","Désirable, viable, réalisable."],
 ["org","Les 3 intérêts principaux du projet ?","Business, utilisateur, fournisseur."],
 ["org","Les 4 niveaux d’organisation ?","Couche business, diriger (comité), gérer (chef de projet), livrer (équipes)."],
 ["org","Qui compose le comité de pilotage ?","Exécutif, utilisateur(s) principal(aux), fournisseur(s) principal(aux)."],
 ["org","L’assurance projet est indépendante de qui ?","Du chef de projet (elle agit pour le comité)."],
 ["org","Avec quel rôle le support projet ne peut-il pas être combiné ?","L’assurance projet."],
 ["org","Qu’est-ce que l’autorité de changement ?","Personne ou groupe délégué par le comité pour approuver des demandes de changement dans une limite définie."],
 ["org","Combien d’exécutifs dans un projet ?","Un seul (point unique de responsabilité)."],
 ["org","Le rôle de chef d’équipe est-il obligatoire ?","Non, il est facultatif ; le chef de projet peut l’assumer."],
 ["pln","Les 4 étapes de la planification basée sur les produits ?","Description du produit du projet, organigramme des produits, descriptions de produit, diagramme de flux des produits."],
 ["pln","Quels sont les niveaux de plan ?","Projet, séquence, équipe (facultatif) + plan d’exception."],
 ["pln","Qui utilise le plan de projet ?","Le comité de pilotage, pour suivre la progression du projet."],
 ["pln","Que montre le diagramme de flux des produits ?","L’ordre de création des produits et leurs dépendances."],
 ["pln","Que remplace un plan d’exception ?","Le plan (séquence ou projet) dont la tolérance est menacée."],
 ["pln","Composantes du budget du projet ?","Coûts planifiés, tolérance de coût, budget risques, budget de changement."],
 ["qua","Attentes qualité du client ?","Énoncé général des attentes sur la qualité du produit du projet, recueilli en SU."],
 ["qua","Critères d’acceptation ?","Liste mesurable et priorisée d’attributs que le produit du projet doit avoir pour être accepté."],
 ["qua","Quelles sont les 2 parties de la pratique Qualité ?","Planification qualité et contrôle qualité."],
 ["qua","Rôles de la revue qualité ?","Président, présentateur, relecteurs, administrateur."],
 ["qua","Qui est responsable de l’assurance qualité ?","La couche business (l’organisation), indépendamment du projet."],
 ["qua","Que contient le registre qualité ?","Les activités qualité planifiées et réalisées, avec leurs résultats."],
 ["qua","Où trouve-t-on les critères qualité d’un produit ?","Dans sa description de produit."],
 ["rsk","Étapes de la procédure de gestion des risques ?","Identifier, évaluer, planifier, mettre en œuvre + communiquer."],
 ["rsk","Appétence vs tolérance au risque ?","Appétence = attitude face au risque ; tolérance = seuil d’exposition déclenchant l’escalade."],
 ["rsk","Structure d’une description de risque ?","Cause → événement → effet."],
 ["rsk","Réponses possibles à une menace ?","Éviter, réduire, transférer, partager, accepter, préparer un plan de repli."],
 ["rsk","Réponses possibles à une opportunité ?","Exploiter, accroître, partager, rejeter, préparer un plan de contingence."],
 ["rsk","Propriétaire du risque vs propriétaire de l’action ?","Propriétaire du risque : gère et suit le risque. Propriétaire de l’action (risk action owner) : réalise une action de réponse précise."],
 ["rsk","Qu’est-ce que la proximité d’un risque ?","Le moment où le risque pourrait se produire."],
 ["iss","Les types d’issues ?","Demande de changement, hors spécification, problème/préoccupation (la v7 cite aussi l’opportunité métier)."],
 ["iss","Étapes de la procédure de gestion des issues ?","Capturer, évaluer, recommander, décider, mettre en œuvre."],
 ["iss","Différence risque / issue ?","Le risque est incertain (peut arriver) ; l’issue s’est déjà produite."],
 ["iss","Où capture-t-on une issue gérée informellement ?","Dans le journal du projet (project log)."],
 ["iss","Que finance le budget de changement ?","Les demandes de changement approuvées (par l’autorité de changement ou le comité)."],
 ["iss","Qu’est-ce qu’un « hors spécification » ?","Quelque chose prévu qui n’est pas (ou ne sera pas) fourni, ou ne répond pas à sa spécification."],
 ["prg","Qui fixe les tolérances du projet ?","La couche business."],
 ["prg","Qui fixe les tolérances de séquence ?","Le comité de pilotage."],
 ["prg","Qui fixe les tolérances d’un lot de travaux ?","Le chef de projet."],
 ["prg","Contrôles pilotés par le temps ?","Rapports d’avancement (highlight) et de point de contrôle (checkpoint)."],
 ["prg","Nombre minimum de séquences de management ?","Deux : initialisation + au moins une séquence de livraison."],
 ["prg","Quand y a-t-il exception ?","Dès qu’on prévoit qu’une tolérance sera dépassée."],
 ["prg","Que fait un chef d’équipe qui prévoit de dépasser la tolérance du lot ?","Il soulève une issue au chef de projet."],
 ["prc","Les 7 processus ?","Élaborer, diriger, initialiser, contrôler une séquence, gérer la livraison des produits, gérer une limite de séquence, clôturer."],
 ["prc","Déclencheur d’Élaborer le projet ?","Le mandat de projet."],
 ["prc","Quel processus produit le PID ?","Initialiser le projet."],
 ["prc","Quel processus est sous la responsabilité du chef d’équipe ?","Gérer la livraison des produits."],
 ["prc","Quel processus produit le rapport de fin de séquence ?","Gérer une limite de séquence."],
 ["prc","Quel processus couvre la décision d’autoriser le projet ?","Diriger le projet."],
 ["prc","Quel processus traite les lots de travaux côté chef de projet ?","Contrôler une séquence."],
 ["prd","Différence base (baseline) et enregistrement (record) ?","Base : approuvée, sous contrôle des changements. Enregistrement : dynamique, mis à jour en continu."],
 ["prd","Que regroupe le journal du projet (project log) en v7 ?","Les journaux informels : journal quotidien (actions, issues mineures, événements) et journal des leçons."],
 ["prd","Que contient le registre des produits ?","Le statut et la version de chaque produit (gestion de configuration)."],
 ["prd","Qui produit le rapport de point de contrôle ?","Le chef d’équipe, pour le chef de projet."],
 ["prd","Qu’est-ce qu’un lot de travaux ?","Ensemble d’informations sur un ou plusieurs produits, convenu entre chef de projet et chef d’équipe."],
 ["prd","Rôle du project brief ?","Base pour décider d’autoriser l’initialisation du projet."]
];

// ---------- QUESTIONS [thème, énoncé, options, index correct, explication] ----------
const QUESTIONS = [
 ["vue","Lequel n’est PAS un élément intégré de PRINCE2 7 ?",["Les principes","Le contexte du projet","Les techniques agiles","Les personnes"],2,"Les 5 éléments intégrés sont principes, personnes, pratiques, processus et contexte du projet."],
 ["vue","Quel aspect de performance a été ajouté en PRINCE2 7 ?",["Les bénéfices","La durabilité","Le périmètre","Les risques"],1,"La durabilité est le 7e aspect introduit par la version 7."],
 ["vue","Quelle caractéristique distingue un projet des opérations courantes parce qu’il implique plusieurs fonctions de l’organisation ?",["Unique","Temporaire","Transverse","Incertain"],2,"Transverse : le projet mobilise des personnes de différentes fonctions ou organisations."],
 ["vue","Pourquoi un projet est-il plus risqué que les opérations courantes ?",["Parce qu’il est transverse","Parce qu’il introduit un changement unique et incertain","Parce qu’il a un budget","Parce qu’il a un comité de pilotage"],1,"Le changement et l’unicité entraînent de l’incertitude, donc plus de risques."],
 ["vue","Que sont les « pratiques » de PRINCE2 7 ?",["Les étapes chronologiques du projet","Les aspects de gestion de projet à traiter en continu","Les obligations universelles","Les rôles du comité"],1,"Les pratiques (ex-thèmes) sont traitées en continu pendant tout le projet ; les processus sont chronologiques."],
 ["vue","Quel élément intégré décrit une progression chronologique du démarrage à la clôture ?",["Les pratiques","Les processus","Les principes","Le contexte"],1,"Les 7 processus décrivent le cycle de vie du projet."],
 ["vue","Lequel n’est PAS un des 7 aspects de performance ?",["Le temps","La qualité","La communication","Les bénéfices"],2,"Les 7 aspects : temps, coût, périmètre, qualité, bénéfices, risques, durabilité."],
 ["pri","Quel principe est appliqué quand le comité arrête un projet dont les bénéfices ne sont plus atteignables ?",["Gérer par exception","Justification continue pour l’entreprise","Apprendre de l’expérience","Gérer par séquences"],1,"Si la justification disparaît, le projet doit être arrêté."],
 ["pri","Le chef de projet consulte les rapports de leçons de projets similaires pendant Élaborer le projet. Quel principe applique-t-il ?",["Adapter au projet","Apprendre de l’expérience","Se focaliser sur les produits","Rôles définis"],1,"Chercher les leçons au démarrage relève d’Apprendre de l’expérience."],
 ["pri","Quel principe est soutenu par la définition des tolérances sur les 7 aspects ?",["Gérer par exception","Gérer par séquences","Justification continue","Adapter au projet"],0,"Les tolérances permettent de déléguer et de n’escalader qu’en cas d’exception."],
 ["pri","Le comité décide à la fin de chaque séquence s’il poursuit le projet. Quel principe ?",["Gérer par exception","Gérer par séquences","Se focaliser sur les produits","Apprendre de l’expérience"],1,"Les points de décision en fin de séquence relèvent de Gérer par séquences."],
 ["pri","Rédiger des descriptions de produit avec critères qualité avant de planifier les activités soutient quel principe ?",["Se focaliser sur les produits","Gérer par exception","Adapter au projet","Rôles définis"],0,"La focalisation produits impose de définir les produits et leur qualité d’abord."],
 ["pri","Que signifie « les principes sont universels » ?",["Ils sont définis par l’organisation","Ils s’appliquent à tout projet, quel que soit son type ou sa taille","Ils sont facultatifs","Ils remplacent les processus"],1,"Universels : applicables à tout projet."],
 ["pri","Un petit projet combine le rôle d’utilisateur principal et d’exécutif. Quel principe permet cela ?",["Adapter au projet","Gérer par exception","Justification continue","Apprendre de l’expérience"],0,"Combiner des rôles est une forme d’adaptation, tant qu’il n’y a pas de conflit d’intérêts."],
 ["pri","Quel principe garantit que les intérêts business, utilisateur et fournisseur sont représentés ?",["Rôles, responsabilités et relations définis","Gérer par séquences","Adapter au projet","Se focaliser sur les produits"],0,"Ce principe structure l’organisation autour des trois intérêts principaux."],
 ["pri","Lors de l’adaptation, que doit-on toujours conserver ?",["Tous les produits de management","Tous les principes","Tous les rôles séparés","Tous les rapports mensuels"],1,"On adapte pratiques, processus, rôles et produits, jamais les principes."],
 ["ppl","Où sont documentées les décisions d’adaptation de la méthode ?",["Dans le mandat de projet","Dans le PID","Dans le rapport d’avancement","Dans le registre des risques"],1,"Le PID décrit comment la méthode est adaptée au projet."],
 ["ppl","Pourquoi la gestion du changement métier fait-elle partie de l’élément Personnes ?",["Pour réduire les coûts","Parce que les bénéfices dépendent de l’adoption des produits par les personnes","Parce qu’elle remplace la gestion des risques","Pour définir les tolérances"],1,"Sans adoption, les outcomes et bénéfices ne se réalisent pas."],
 ["ppl","Quel produit décrit les moyens et la fréquence de communication avec les parties prenantes ?",["L’approche de gestion de la communication","Le business case","Le registre qualité","Le lot de travaux"],0,"L’approche de gestion de la communication couvre la communication avec les parties prenantes."],
 ["ppl","Laquelle est une partie prenante ?",["Uniquement les membres du comité","Toute personne pouvant affecter, être affectée ou se percevoir comme affectée par le projet","Uniquement les fournisseurs","Uniquement les utilisateurs finaux"],1,"La définition inclut aussi ceux qui se perçoivent comme affectés."],
 ["ppl","Un projet utilise des sprints agiles pour la livraison. Que reste-t-il vrai avec PRINCE2 ?",["Les séquences de management sont supprimées","Les séquences de management restent distinctes des itérations de livraison","Le comité n’est plus nécessaire","Le business case est facultatif"],1,"PRINCE2 s’adapte : les séquences de management encadrent la livraison itérative."],
 ["ppl","Quel facteur relève du contexte du projet et justifie une adaptation ?",["Le projet fait partie d’un programme","Le projet a un chef de projet","Le projet a un business case","Le projet a des produits"],0,"Un projet dans un programme est un contexte qui modifie gouvernance et rapports."],
 ["ppl","Dans un environnement matriciel, quelle compétence de leadership est essentielle pour le chef de projet ?",["Le contrôle hiérarchique","Influencer sans autorité hiérarchique directe","La rédaction des contrats","L’audit qualité"],1,"Le chef de projet doit souvent mener des personnes qui ne lui rapportent pas."],
 ["bc","Lequel est un OUTCOME ?",["Un nouveau logiciel de gestion des déviations","Les utilisateurs traitent les déviations dans un seul outil","20 % de temps de traitement en moins","Le coût de licence"],1,"L’outcome est le changement résultant de l’utilisation du livrable."],
 ["bc","Lequel est un BÉNÉFICE ?",["Un équipement installé","Une formation dispensée","Une baisse mesurable de 15 % des arrêts de production","Une nouvelle procédure"],2,"Le bénéfice est une amélioration mesurable perçue comme un avantage."],
 ["bc","Qui est responsable de garantir que le projet optimise la valeur pour l’organisation ?",["L’utilisateur principal","Le chef de projet","L’exécutif","L’assurance projet"],2,"L’exécutif possède le business case."],
 ["bc","Qui répond de la réalisation des bénéfices ?",["Le fournisseur principal","L’utilisateur principal","Le chef d’équipe","Le support projet"],1,"L’utilisateur principal spécifie les bénéfices et en répond."],
 ["bc","Quand l’esquisse du business case est-elle préparée ?",["Pendant Élaborer le projet","Pendant Contrôler une séquence","Pendant Clôturer le projet","Après le projet"],0,"L’esquisse fait partie du project brief en SU."],
 ["bc","Que décrit l’approche de gestion des bénéfices ?",["La gestion des issues","Comment et quand mesurer les bénéfices, y compris après le projet","Les rôles du comité","Les normes qualité"],1,"Beaucoup de bénéfices se mesurent après la clôture."],
 ["bc","Une nouvelle salle blanche oblige le personnel à un habillage plus long, perçu négativement. C’est…",["Un risque","Un outcome","Un désavantage","Une issue"],2,"Résultat mesurable perçu comme négatif = désavantage (dis-benefit)."],
 ["bc","Quand le business case est-il revu et mis à jour ?",["Uniquement en IP","À chaque fin de séquence et en cas d’exception","Uniquement à la clôture","Chaque semaine par le chef d’équipe"],1,"Il est vérifié aux limites de séquence et lors des plans d’exception."],
 ["bc","Lequel n’est PAS un des 3 critères de justification ?",["Désirable","Viable","Réalisable","Rentable dès la première séquence"],3,"Les critères sont désirable, viable et réalisable."],
 ["bc","Qui confirme que les coûts et la faisabilité côté fournisseur sont réalistes ?",["L’exécutif","Le fournisseur principal","L’utilisateur principal","L’assurance qualité"],1,"Le fournisseur principal représente l’intérêt fournisseur."],
 ["org","Qui est le point unique de responsabilité du projet ?",["Le chef de projet","L’exécutif","L’utilisateur principal","La couche business"],1,"L’exécutif est responsable final du projet."],
 ["org","Lequel n’est PAS membre du comité de pilotage ?",["L’exécutif","Le fournisseur principal","Le chef de projet","L’utilisateur principal"],2,"Le chef de projet rapporte au comité mais n’en est pas membre."],
 ["org","L’assurance projet agit pour le compte de…",["Le chef de projet","Le comité de pilotage","Le chef d’équipe","Le fournisseur externe"],1,"Elle vérifie, indépendamment du chef de projet, pour les membres du comité."],
 ["org","Quel rôle peut être combiné avec celui de chef de projet ?",["L’exécutif","L’assurance projet","Le support projet","L’utilisateur principal"],2,"Support projet et chef de projet peuvent être combinés ; pas l’exécutif ni l’assurance."],
 ["org","Quel rôle approuve les demandes de changement dans une limite déléguée par le comité ?",["L’autorité de changement","Le support projet","Le chef d’équipe","L’assurance qualité"],0,"L’autorité de changement dispose d’un budget de changement délégué."],
 ["org","Qui fournit le mandat de projet ?",["Le chef de projet","La couche business","Le chef d’équipe","L’assurance projet"],1,"La couche business (commanditaire) déclenche le projet par le mandat."],
 ["org","Quel intérêt est représenté par ceux qui utiliseront les produits ?",["Business","Utilisateur","Fournisseur","Assurance"],1,"L’intérêt utilisateur est porté par l’utilisateur principal."],
 ["org","Avec quel rôle le support projet ne doit-il pas être combiné ?",["Chef de projet","Chef d’équipe","Assurance projet","Aucun"],2,"Le support ne peut pas s’auto-contrôler : séparation avec l’assurance."],
 ["org","Combien d’utilisateurs principaux un comité peut-il avoir ?",["Exactement un","Un ou plusieurs","Aucun","Toujours deux"],1,"Plusieurs utilisateurs ou fournisseurs principaux sont possibles ; un seul exécutif."],
 ["org","Quel niveau d’organisation gère le projet au quotidien ?",["Diriger","Gérer","Livrer","Couche business"],1,"Le niveau Gérer correspond au chef de projet."],
 ["org","Le rôle de chef d’équipe est…",["Obligatoire","Facultatif","Fusionné avec l’exécutif","Toujours externe"],1,"Le chef de projet peut gérer directement les équipes."],
 ["pln","Quelle est la première étape de la planification basée sur les produits ?",["Créer le diagramme de flux des produits","Rédiger la description du produit du projet","Estimer les efforts","Créer l’organigramme des produits"],1,"On commence par la description du produit du projet."],
 ["pln","Que montre le diagramme de flux des produits ?",["Les coûts","La séquence de création des produits et leurs dépendances","Les rôles","Les risques"],1,"Il donne l’ordre de développement des produits."],
 ["pln","Quel plan le comité utilise-t-il pour suivre la progression globale du projet ?",["Le plan d’équipe","Le plan de projet","Le plan de séquence","Le lot de travaux"],1,"Le plan de projet sert de base au suivi par le comité."],
 ["pln","Quand le plan de la séquence suivante est-il produit ?",["Au démarrage du projet pour toutes les séquences","Vers la fin de la séquence en cours","Après la clôture","Par le chef d’équipe"],1,"Il est préparé dans Gérer une limite de séquence."],
 ["pln","Quel plan est facultatif ?",["Plan de projet","Plan de séquence","Plan d’équipe","Plan de la séquence d’initialisation"],2,"Le plan d’équipe dépend du lot de travaux et de l’approche du chef d’équipe."],
 ["pln","Un plan d’exception…",["Complète le plan existant","Remplace le plan dont la tolérance est menacée","Est rédigé par le chef d’équipe","Est produit à chaque séquence"],1,"Il remplace le plan de projet ou de séquence concerné."],
 ["pln","Qu’est-ce qu’un produit externe ?",["Un produit livré au client","Un produit nécessaire au projet mais fourni hors de son périmètre","Un produit de management","Un produit rejeté"],1,"Le projet en dépend mais ne le produit pas."],
 ["pln","Lequel ne fait pas partie du budget de projet ?",["Budget risques","Budget de changement","Tolérance de coût","Budget d’exploitation après projet"],3,"Les coûts d’exploitation après le projet relèvent du business case, pas du budget du projet."],
 ["pln","Pourquoi ne planifie-t-on pas tout le projet en détail dès le départ ?",["Par manque de budget","À cause de l’horizon de planification","Parce que le comité l’interdit","Parce que les produits sont inconnus"],1,"Au-delà d’un certain horizon, le détail serait peu fiable."],
 ["qua","Où sont documentés les critères d’acceptation du projet ?",["Dans la description du produit du projet","Dans le registre des risques","Dans le rapport d’avancement","Dans le journal du projet"],0,"La PPD contient attentes qualité du client et critères d’acceptation."],
 ["qua","Quelle est la différence entre attentes qualité du client et critères d’acceptation ?",["Aucune","Les attentes sont générales ; les critères sont mesurables et priorisés","Les critères sont rédigés par le fournisseur","Les attentes sont définies à la clôture"],1,"Les attentes sont un énoncé général ; les critères sont mesurables."],
 ["qua","Qui est responsable de l’assurance qualité ?",["Le chef de projet","La couche business, indépendamment du projet","Le chef d’équipe","Le support projet"],1,"L’assurance qualité est une fonction de l’organisation, hors projet."],
 ["qua","Quel produit résume toutes les activités qualité prévues et réalisées ?",["Le registre qualité","Le registre des produits","Le journal du projet","Le PID"],0,"Le registre qualité trace les contrôles qualité."],
 ["qua","Dans une revue qualité, qui représente les producteurs du produit ?",["Le président","Le présentateur","L’administrateur","Le relecteur"],1,"Le présentateur présente le produit et coordonne les corrections."],
 ["qua","Que contient une description de produit ?",["Le calendrier global","Les critères qualité, la tolérance qualité et la méthode de contrôle","Le budget de changement","Les tolérances de séquence"],1,"Chaque description de produit précise comment sa qualité est vérifiée."],
 ["qua","Quelles sont les deux parties de la pratique Qualité ?",["Planification qualité et contrôle qualité","Audit et inspection","Assurance et certification","Revue et test"],0,"Planification qualité (définir) et contrôle qualité (vérifier)."],
 ["qua","Quand les attentes qualité du client sont-elles recueillies ?",["Pendant Élaborer le projet","Pendant Gérer la livraison des produits","Pendant Clôturer le projet","Après le projet"],0,"Elles sont capturées tôt dans la PPD."],
 ["qua","Quel produit décrit les normes et rôles qualité du projet ?",["L’approche de gestion de la qualité","Le business case","Le registre des issues","Le rapport de fin de séquence"],0,"Elle est définie pendant Initialiser le projet."],
 ["rsk","Quelle est la séquence de la procédure de gestion des risques ?",["Évaluer, identifier, planifier, mettre en œuvre","Identifier, évaluer, planifier, mettre en œuvre, avec communication continue","Capturer, évaluer, recommander, décider","Identifier, planifier, décider, clôturer"],1,"Communiquer accompagne toutes les étapes."],
 ["rsk","Le seuil qui déclenche l’escalade d’un risque est…",["L’appétence au risque","La tolérance aux risques","Le budget risques","La proximité"],1,"La tolérance aux risques définit le seuil d’escalade."],
 ["rsk","Qui est responsable de gérer, suivre et contrôler un risque donné ?",["Le propriétaire de l’action","Le propriétaire du risque","Le support projet","L’assurance qualité"],1,"Le propriétaire du risque gère l’ensemble du risque."],
 ["rsk","Souscrire une assurance contre un retard de livraison du fournisseur est une réponse de type…",["Éviter","Réduire","Transférer","Accepter"],2,"On transfère l’impact financier à un tiers."],
 ["rsk","Quelle réponse s’applique uniquement aux opportunités ?",["Partager","Accroître","Accepter","Réduire"],1,"Accroître (enhance) et exploiter concernent les opportunités."],
 ["rsk","« En raison d’un fournisseur unique (cause), une rupture de stock (événement) pourrait retarder la qualification (effet). » Ce format décrit…",["Une issue","Un risque","Un bénéfice","Une tolérance"],1,"Cause, événement, effet : description d’un risque."],
 ["rsk","Que désigne la proximité d’un risque ?",["Sa probabilité","Le moment où il pourrait se produire","Son coût","Son propriétaire"],1,"La proximité indique quand le risque pourrait survenir."],
 ["rsk","Où sont enregistrés les risques identifiés ?",["Registre des risques","Journal du projet","Registre qualité","Registre des produits"],0,"Le registre des risques contient tous les risques."],
 ["rsk","Une organisation prête à prendre beaucoup de risques pour innover a…",["Une forte tolérance aux risques","Une forte appétence au risque","Un faible budget risques","Une forte proximité"],1,"L’appétence décrit l’attitude face au risque."],
 ["rsk","Quel budget finance les réponses aux risques ?",["Budget de changement","Budget risques","Tolérance de coût","Budget d’exploitation"],1,"Le budget risques est réservé aux réponses planifiées."],
 ["iss","Lequel n’est PAS un type d’issue ?",["Demande de changement","Hors spécification","Problème/préoccupation","Menace"],3,"Une menace est un risque, pas une issue."],
 ["iss","Quelle est la procédure de gestion des issues ?",["Identifier, évaluer, planifier, mettre en œuvre","Capturer, évaluer, recommander, décider, mettre en œuvre","Capturer, décider, clôturer","Évaluer, escalader, clôturer"],1,"5 étapes : capturer, évaluer, recommander, décider, mettre en œuvre."],
 ["iss","Un lot de matériel livré ne respecte pas la spécification convenue. C’est…",["Une demande de changement","Un hors spécification","Un risque","Un désavantage"],1,"Ce qui devait être fourni ne répond pas à la spécification."],
 ["iss","L’utilisateur principal demande d’ajouter une fonctionnalité à un produit déjà approuvé. C’est…",["Une demande de changement","Un hors spécification","Un problème","Une leçon"],0,"Modifier une base approuvée = demande de changement."],
 ["iss","Où le chef de projet note-t-il une issue traitée de manière informelle ?",["Registre des issues","Journal du projet","Rapport d’exception","Registre qualité"],1,"Les issues informelles vont dans le journal du projet."],
 ["iss","Quel produit décrit une issue formelle avec analyse d’impact, options et recommandation ?",["Rapport d’issue","Rapport d’avancement","Registre qualité","Rapport de leçons"],0,"Le rapport d’issue documente l’analyse et la décision."],
 ["iss","Qui peut approuver une demande de changement ?",["Le chef d’équipe seul","Le comité ou l’autorité de changement","Le support projet","L’assurance projet"],1,"Les décisions de changement relèvent du comité ou de l’autorité déléguée."],
 ["iss","Quelle différence entre un risque et une issue ?",["Aucune","L’issue est déjà survenue ; le risque est incertain","Le risque est toujours négatif","L’issue est toujours positive"],1,"L’issue est un événement qui s’est produit."],
 ["iss","Quel enregistrement donne le statut et la version des produits ?",["Registre des produits","Registre des risques","Rapport de fin de projet","Mandat de projet"],0,"Le registre des produits soutient la gestion de configuration."],
 ["prg","Qui fixe les tolérances de séquence ?",["La couche business","Le comité de pilotage","Le chef de projet","Le chef d’équipe"],1,"Le comité fixe les tolérances de séquence pour le chef de projet."],
 ["prg","Qui fixe les tolérances d’un lot de travaux ?",["Le comité","Le chef de projet","Le chef d’équipe","L’exécutif"],1,"Le chef de projet les fixe en autorisant le lot."],
 ["prg","Le chef de projet prévoit un dépassement de la tolérance de coût de la séquence. Que fait-il ?",["Il attend la fin de la séquence","Il produit un rapport d’exception pour le comité","Il arrête le projet","Il modifie la tolérance"],1,"Il escalade dès la prévision via un rapport d’exception."],
 ["prg","Lequel est un contrôle piloté par le temps ?",["Rapport de fin de séquence","Rapport d’avancement","Rapport d’exception","Rapport de fin de projet"],1,"Highlight et checkpoint sont réguliers, donc pilotés par le temps."],
 ["prg","Nombre minimum de séquences de management d’un projet PRINCE2 ?",["Une","Deux","Trois","Aucun minimum"],1,"Initialisation + au moins une séquence de livraison."],
 ["prg","Le chef d’équipe prévoit de dépasser la tolérance de son lot de travaux. Que fait-il ?",["Il produit un plan d’exception","Il soulève une issue au chef de projet","Il informe directement l’exécutif","Il continue sans rien dire"],1,"Le chef d’équipe escalade par une issue vers le chef de projet."],
 ["prg","Qui produit le rapport de point de contrôle (checkpoint) ?",["Le chef de projet","Le chef d’équipe","L’assurance projet","Le comité"],1,"Il est adressé au chef de projet à la fréquence du lot de travaux."],
 ["prg","Laquelle n’est PAS une tolérance PRINCE2 7 ?",["Durabilité","Bénéfices","Communication","Périmètre"],2,"Les 7 axes : temps, coût, périmètre, qualité, bénéfices, risques, durabilité."],
 ["prg","Quand la tolérance du projet est menacée, qui le comité informe-t-il ?",["Le chef d’équipe","La couche business","L’assurance qualité","Le fournisseur"],1,"Le comité escalade à la couche business qui a fixé les tolérances du projet."],
 ["prg","Qui définit la fréquence des rapports d’avancement ?",["Le chef d’équipe","Le comité de pilotage","Le support projet","La couche business seule"],1,"Le comité fixe le format et la fréquence des rapports d’avancement."],
 ["prc","Quel est le déclencheur du processus Élaborer le projet ?",["Le PID","Le mandat de projet","Le project brief","L’autorisation de séquence"],1,"Le mandat de projet est fourni par la couche business."],
 ["prc","Quel processus assemble le PID ?",["Élaborer le projet","Initialiser le projet","Contrôler une séquence","Diriger le projet"],1,"Le PID est assemblé à la fin d’Initialiser le projet."],
 ["prc","Quel processus est géré par le chef d’équipe ?",["Contrôler une séquence","Gérer la livraison des produits","Gérer une limite de séquence","Clôturer le projet"],1,"MP est le lien entre chef de projet et chef d’équipe."],
 ["prc","Dans quel processus le comité autorise-t-il le projet ?",["Diriger le projet","Initialiser le projet","Élaborer le projet","Gérer une limite de séquence"],0,"Toutes les décisions du comité sont dans Diriger le projet."],
 ["prc","Quel processus produit le rapport de fin de séquence ?",["Contrôler une séquence","Gérer une limite de séquence","Clôturer le projet","Diriger le projet"],1,"SB prépare la séquence suivante et rend compte de la séquence écoulée."],
 ["prc","Dans quel processus le chef de projet autorise-t-il les lots de travaux ?",["Gérer la livraison des produits","Contrôler une séquence","Initialiser le projet","Gérer une limite de séquence"],1,"CS : autoriser, revoir et recevoir les lots de travaux."],
 ["prc","Quel processus évalue le projet et transfère les produits ?",["Clôturer le projet","Diriger le projet","Gérer une limite de séquence","Contrôler une séquence"],0,"CP prépare la clôture et le transfert opérationnel."],
 ["prc","Quel est l’objectif principal d’Élaborer le projet ?",["Produire les livrables","S’assurer que le projet est viable et vaut la peine d’être initialisé","Clôturer le projet","Contrôler les lots de travaux"],1,"SU évite d’initialiser des projets mal conçus."],
 ["prc","Quel processus est utilisé en cas de plan d’exception ?",["Gérer une limite de séquence","Gérer la livraison des produits","Élaborer le projet","Aucun"],0,"SB sert aussi à produire le plan d’exception."],
 ["prc","Quel processus nomme l’exécutif et le chef de projet ?",["Élaborer le projet","Initialiser le projet","Diriger le projet","Contrôler une séquence"],0,"C’est la première activité de SU."],
 ["prc","Le comité donne des directives ad hoc pendant une séquence. Quel processus ?",["Diriger le projet","Contrôler une séquence","Gérer une limite de séquence","Initialiser le projet"],0,"Les directives ad hoc font partie de DP."],
 ["prc","Pendant quel processus le chef d’équipe accepte-t-il un lot de travaux ?",["Gérer la livraison des produits","Contrôler une séquence","Initialiser le projet","Diriger le projet"],0,"MP commence par l’acceptation du lot de travaux."],
 ["prd","Quel produit de management est un ENREGISTREMENT (record) ?",["Business case","Registre des risques","Plan de projet","Approche qualité"],1,"Registres et journal sont des enregistrements dynamiques."],
 ["prd","Quel document est la base de la décision d’autoriser l’initialisation ?",["Le PID","Le project brief","Le mandat de projet","Le rapport de fin de séquence"],1,"Le project brief est produit en SU pour cette décision."],
 ["prd","En v7, quel produit regroupe le journal quotidien et le journal des leçons ?",["Le registre des issues","Le journal du projet","Le registre qualité","Le rapport de leçons"],1,"Le journal du projet (project log) les rassemble."],
 ["prd","Quel accord formalise le travail entre chef de projet et chef d’équipe ?",["Le lot de travaux","Le PID","Le plan de projet","Le rapport d’avancement"],0,"Le lot de travaux contient produits, tolérances, contraintes et reporting."],
 ["prd","Le rapport d’avancement (highlight) est envoyé par…",["Le chef d’équipe au chef de projet","Le chef de projet au comité","Le comité à la couche business","L’assurance au comité"],1,"Il informe le comité de la progression de la séquence."],
 ["prd","Quel rapport est produit lors de Clôturer le projet ?",["Rapport de fin de projet","Rapport d’exception","Rapport de point de contrôle","Rapport d’issue"],0,"Il compare le résultat au PID et intègre les leçons."],
 ["prd","Lequel est une base (baseline) ?",["Registre qualité","Journal du projet","Description de produit","Registre des issues"],2,"Les descriptions de produit sont approuvées et sous contrôle des changements."],
 ["prd","Quel produit de management n’est PAS créé par le projet mais le déclenche ?",["Project brief","Mandat de projet","PID","Business case"],1,"Le mandat vient de la couche business."]
];

// ---------- MNÉMOTECHNIQUES ----------
const MNEMOS = [
 ["vue","5 éléments intégrés","« Pour Piloter Proprement Pas à Pas, Contexte » → Principes, Personnes, Pratiques, Processus, Contexte."],
 ["vue","7 aspects de performance / tolérances","« Ton Chef Prépare Quatre Belles Ruches Durables » → Temps, Coût, Périmètre, Qualité, Bénéfices, Risques, Durabilité."],
 ["vue","5 caractéristiques d’un projet","« CTTUI » : Changement, Temporaire, Transverse, Unique, Incertain. Pense « C’est TouT Unique et Incertain »."],
 ["pri","7 principes","« Je Apprends Rarement Sans Exemples, Produits, Adaptés » → Justification, Apprendre, Rôles, Séquences, Exception, Produits, Adapter."],
 ["org","3 intérêts du comité","« BUF » → Business (Exécutif), Utilisateur (Utilisateur principal), Fournisseur (Fournisseur principal)."],
 ["org","4 niveaux","« Bien Diriger, Gérer, Livrer » → couche Business, Diriger (comité), Gérer (chef de projet), Livrer (équipes)."],
 ["org","Séparations interdites","L’exécutif n’est jamais chef de projet. Le support n’est jamais l’assurance. On ne se contrôle pas soi-même."],
 ["bc","Chaîne de valeur","« O-O-B » : Output (je livre) → Outcome (ça change) → Bénéfice (je mesure le gain). Le désavantage est un bénéfice à l’envers."],
 ["bc","Justification","« DVR » comme un enregistreur : Désirable, Viable, Réalisable."],
 ["pln","Planification basée sur les produits","« Dé-Or-Dé-Di » → Description du produit du projet, Organigramme, Descriptions de produit, Diagramme de flux."],
 ["qua","Rôles de la revue qualité","« PPRA » : Président, Présentateur, Relecteurs, Administrateur. Comme une réunion : quelqu’un anime, quelqu’un présente, d’autres critiquent, un autre note."],
 ["rsk","Procédure risques","« IEPM + C » : Identifier, Évaluer, Planifier, Mettre en œuvre, et Communiquer tout du long."],
 ["rsk","Réponses aux menaces","« ERTPA + repli » : Éviter, Réduire, Transférer, Partager, Accepter, plan de repli."],
 ["rsk","Réponses aux opportunités","« EAPR » : Exploiter, Accroître, Partager, Rejeter (+ plan de contingence). Miroir des menaces."],
 ["iss","Procédure issues","« CERDM » : Capturer, Évaluer, Recommander, Décider, Mettre en œuvre. Risque = IEPM (futur) ; Issue = CERDM (déjà arrivé)."],
 ["iss","Types d’issues","« DHP » : Demande de changement, Hors spécification, Problème/préoccupation."],
 ["prg","Qui fixe quelle tolérance ?","Chacun fixe la tolérance du niveau juste en dessous : Business → projet, Comité → séquence, Chef de projet → lot de travaux."],
 ["prg","Temps vs événement","Rapports réguliers (avancement, point de contrôle) = horloge. Fin de séquence, exception, clôture = événement."],
 ["prc","7 processus dans l’ordre","« Sous Des Idées, Contrôle Mon Stage Complet » → SU, DP, IP, CS, MP, SB, CP."],
 ["prd","Qui envoie quoi ?","Le chef d’équipe « checke » (checkpoint) le chef de projet ; le chef de projet « surligne » (highlight) pour le comité."]
];

// ---------- FICHES DE SYNTHÈSE : à retenir + pièges d’examen ----------
const RESUMES = {
 vue:{k:["5 éléments intégrés : principes, personnes, pratiques, processus, contexte.","7 aspects : temps, coût, périmètre, qualité, bénéfices, risques, durabilité.","Pratiques = continues ; processus = chronologiques."],p:["Ne confonds pas pratique (aspect continu) et processus (étape du cycle de vie).","La durabilité est un aspect de performance à part entière en v7."]},
 pri:{k:["7 principes obligatoires, universels, auto-validants, responsabilisants.","Adapter ne veut jamais dire supprimer un principe."],p:["Une question décrit une situation : identifie le principe à partir du verbe (arrêter → justification, escalader → exception, décider en fin de séquence → séquences).","« Apprendre de l’expérience » s’applique pendant TOUT le projet, pas seulement à la fin."]},
 ppl:{k:["Personnes : leadership, gestion du changement, équipes, communication, culture.","Adaptation documentée dans le PID.","Séquences de management distinctes des itérations de livraison."],p:["PRINCE2 est compatible avec l’agile : le comité et les séquences restent.","La partie prenante inclut ceux qui se perçoivent comme affectés."]},
 bc:{k:["Output → outcome → bénéfice ; désavantage = négatif mesurable.","Exécutif possède le business case ; utilisateur principal répond des bénéfices.","Esquisse en SU, détaillé en IP, revu à chaque limite de séquence."],p:["Un output est un produit, un outcome est un changement de comportement ou de capacité.","Les bénéfices sont souvent mesurés APRÈS la clôture du projet."]},
 org:{k:["3 intérêts : business, utilisateur, fournisseur.","1 seul exécutif, plusieurs utilisateurs/fournisseurs principaux possibles.","Assurance projet indépendante du chef de projet."],p:["Le chef de projet n’est pas membre du comité.","Support projet + chef de projet : possible. Support + assurance : non."]},
 pln:{k:["Plans : projet, séquence, équipe (facultatif), exception.","Planification produits : PPD → organigramme → descriptions → flux.","Plan de la séquence suivante préparé en SB."],p:["Le plan d’exception REMPLACE le plan, il ne le complète pas.","Le flux des produits montre l’ordre, pas les coûts."]},
 qua:{k:["Planification qualité + contrôle qualité.","Attentes qualité (générales) ≠ critères d’acceptation (mesurables, priorisés).","Assurance qualité = organisation ; assurance projet = comité."],p:["Les critères d’acceptation sont dans la description du produit du projet.","Le registre qualité trace les activités, les descriptions de produit définissent les critères."]},
 rsk:{k:["IEPM + Communiquer.","Cause → événement → effet.","Propriétaire du risque ≠ propriétaire de l’action."],p:["Appétence = attitude ; tolérance = seuil d’escalade.","« Transférer » concerne les menaces (souvent l’impact financier), « accroître » les opportunités."]},
 iss:{k:["Issue = déjà survenue, non planifiée, demande une action de management.","Types : demande de changement, hors spécification, problème/préoccupation.","CERDM ; décisions par le comité ou l’autorité de changement."],p:["Demande de changement = modifier une base approuvée ; hors spéc = ne pas respecter ce qui était convenu.","Une menace n’est pas une issue : elle n’est pas encore arrivée."]},
 prg:{k:["Tolérances sur 7 axes, fixées par le niveau supérieur.","Contrôles par le temps (highlight, checkpoint) ou par événement.","Minimum 2 séquences : initialisation + 1 de livraison."],p:["L’exception commence dès la PRÉVISION d’un dépassement.","Le chef d’équipe escalade par une issue, le chef de projet par un rapport d’exception."]},
 prc:{k:["SU → DP → IP → CS/MP/SB → CP.","DP couvre toutes les décisions du comité.","MP = seul processus du chef d’équipe."],p:["SB sert aussi pour produire un plan d’exception.","SU est avant le projet : déclenché par le mandat, produit le project brief."]},
 prd:{k:["3 catégories : bases, enregistrements, rapports.","Mandat → project brief → PID.","Lot de travaux = accord chef de projet / chef d’équipe."],p:["Highlight = chef de projet → comité ; checkpoint = chef d’équipe → chef de projet.","Les registres sont des enregistrements, pas des bases."]}
};

const SOURCES = [
 ["PeopleCert : PRINCE2 Project Management Foundation (Version 7), format de l’examen","https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/prince2-2/prince2-7-foundation-3579"],
 ["AXELOS : PRINCE2 7 Foundation","https://www.axelos.com/certifications/propath/prince2-project-management/prince2-7-foundation"],
 ["PeopleCert : « PRINCE2 7 Issues: not every issue equals a change » (B. Bigelow, co-auteur)","https://www.peoplecert.org/news-and-announcements/2023/prince2-7-issues"],
 ["Knowledge Train : PRINCE2 7th Edition, ce qui change","https://www.knowledgetrain.co.uk/project-management/prince2/prince2-course/prince2-7th-edition"],
 ["PeopleCert : examen blanc officiel (mock exam) PRINCE2 7 Foundation","https://www.peoplecert.org/browse-mock-exams/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2 7 Foundation Mock exam-3580"],
 ["PeopleCert : « PRINCE2 7: the quality practice – Ready, fire, aim »","https://www.peoplecert.org/news-and-announcements/2023/prince2-7-the-quality-practice-ready-fire-aim"],
 ["Syllabus officiel PRINCE2 7 Foundation (PeopleCert), diffusé par les organismes accrédités : 5 objectifs d’apprentissage, critères d’évaluation par pratique (but, produits, définitions, guide, technique)",""],
 ["Référence officielle : Managing Successful Projects with PRINCE2, 7th edition (PeopleCert/AXELOS, 2023), le manuel à utiliser pour l’examen",""]
];
