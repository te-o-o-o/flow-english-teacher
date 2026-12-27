// The lessons, written by hand: instant, offline and free, where asking a model
// would cost tokens at every click. Explained in French up to B1, in English after,
// as rules.md does. `tag` is a mistake tag of rules.md: a repeated mistake brings
// its lesson first.

export type Kind = 'tense' | 'irregular verb' | 'phrasal verb' | 'construction' | 'expression'
export type Lesson = {
  id: string
  kind: Kind
  level: 'A2' | 'B1' | 'B2' | 'C1'
  title: string
  meaning: string
  example: string // {answer|hint}: the part a quiz hides, and the hint it gives
  tip: string
  tag?: string
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export const lessons: Lesson[] = [
  // Tenses
  { id: 'past-simple', kind: 'tense', level: 'A2', tag: 'past-simple', title: 'I deployed it yesterday', meaning: 'Moment passé précis (yesterday, last week, in 2024) : prétérit, jamais « have ».', example: 'We {fixed|fix} the bug last Friday.', tip: 'Pas « I have deployed it yesterday ».' },
  { id: 'third-person', kind: 'tense', level: 'A2', tag: 'third-person-s', title: 'it works, it doesn\'t work', meaning: 'He, she, it : un -s au présent. Avec doesn\'t, le -s passe sur does.', example: 'The test {passes|pass}, but the build doesn\'t finish.', tip: 'Pas « it doesn\'t works ».' },
  { id: 'since-for', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'I\'ve worked here for 2 years', meaning: 'Commencé dans le passé et toujours vrai : have + participe. For + durée, since + point de départ.', example: 'I\'ve used Go {since|depuis} 2022.', tip: 'Pas « I work here since 2 years ».' },
  { id: 'been-ing', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'I\'ve been working on it', meaning: 'Une activité commencée plus tôt et encore en cours : have been + -ing.', example: 'I\'ve {been debugging|debug} this all morning.', tip: 'Avec know, be, have : pas de -ing. « I\'ve known him for years. »' },
  { id: 'going-to-will', kind: 'tense', level: 'B1', tag: 'future', title: 'I\'ll fix it / I\'m going to fix it', meaning: 'Will : décidé à l\'instant. Going to : déjà prévu.', example: 'The build is red? {I\'ll take|take} a look.', tip: 'Pas de will après when ou if : « when it\'s ready », pas « when it will be ready ».' },
  { id: 'used-to', kind: 'tense', level: 'B1', title: 'I used to write PHP', meaning: 'Une habitude passée, terminée : used to + verbe.', example: 'We {used to|avant, on...} deploy by hand.', tip: '« I\'m used to deploying by hand » veut dire : j\'en ai l\'habitude.' },
  { id: 'second-conditional', kind: 'tense', level: 'B2', tag: 'conditionals', title: 'If I had more time, I\'d rewrite it', meaning: 'Imaginary present: if + past, then would + verb.', example: 'If we {used|use} a queue, it would be faster.', tip: 'No "would" right after "if".' },
  { id: 'third-conditional', kind: 'tense', level: 'B2', tag: 'conditionals', title: 'If I had known, I would have asked', meaning: 'Imaginary past: if + had done, then would have done.', example: 'If we had tested it, we {would have caught|catch} the bug.', tip: 'Useful in interviews: "Looking back, I would have started smaller."' },
  { id: 'past-perfect', kind: 'tense', level: 'B2', title: 'It had already crashed', meaning: 'The earlier of two past moments: had + participle.', example: 'By the time I logged in, the server {had restarted|restart}.', tip: 'With one past moment only, the simple past is enough.' },
  { id: 'future-perfect', kind: 'tense', level: 'C1', tag: 'future', title: 'We\'ll have shipped it by Friday', meaning: 'Something finished before a future moment: will have + participle.', example: 'By June, I\'ll {have been|be} here for a year.', tip: '"By Friday" means Friday at the latest; "until Friday" means all the time up to Friday.' },
  { id: 'present-simple-ing', kind: 'tense', level: 'A2', title: 'I work / I\'m working', meaning: 'Présent simple : habitude ou fait. Be + -ing : en ce moment.', example: 'I usually work on Go, but today {I\'m writing|I / write} Rust.', tip: 'Avec know, want, need, like : pas de -ing. « I need help. »' },
  { id: 'past-question', kind: 'tense', level: 'A2', tag: 'past-simple', title: 'Did it work?', meaning: 'Question ou négation au passé : did porte le passé, le verbe reste à la base.', example: 'Did you {push|pushed / push} your changes?', tip: 'Pas « did you pushed ».' },
  { id: 'past-continuous', kind: 'tense', level: 'A2', tag: 'past-simple', title: 'I was testing when it crashed', meaning: 'Was / were + -ing : l\'action en cours. Prétérit : ce qui l\'interrompt.', example: 'I {was deploying|deploy} when the server went down.', tip: 'While + action en cours, when + événement court.' },
  { id: 'present-perfect-result', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'I\'ve fixed it', meaning: 'Le résultat compte maintenant, sans dire quand : have + participe.', example: 'I {have pushed|push} the fix, you can pull now.', tip: 'Dès que tu dis quand, prétérit : « I pushed it an hour ago ».' },
  { id: 'ever-never', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'Have you ever used Rust?', meaning: 'Une expérience de vie, sans date : have + ever / never + participe.', example: 'I have never {worked|work} with Kubernetes.', tip: 'Question classique en entretien : « Have you ever led a project? »' },
  { id: 'already-yet', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'already, yet, still', meaning: 'Already : déjà. Not... yet : pas encore, à la fin. Still : toujours, encore.', example: 'The build isn\'t finished {yet|encore}.', tip: '« Yet » sert aussi dans les questions : « Is it ready yet? »' },
  { id: 'present-for-future', kind: 'tense', level: 'B1', tag: 'future', title: 'I\'m meeting them tomorrow', meaning: 'Un rendez-vous déjà fixé : be + -ing, même au futur.', example: '{We\'re launching|we / launch} on Monday, it\'s all planned.', tip: 'Pour un horaire officiel, présent simple : « The meeting starts at 9 ».' },
  { id: 'when-present', kind: 'tense', level: 'B1', tag: 'future', title: 'when it\'s ready', meaning: 'Après when, as soon as, until, before : le présent, même pour le futur.', example: 'I\'ll tell you as soon as it {is|will be / is} ready.', tip: 'Le will reste dans l\'autre moitié de la phrase.' },
  { id: 'first-conditional', kind: 'tense', level: 'B1', tag: 'conditionals', title: 'If it fails, I\'ll roll it back', meaning: 'Une condition possible : if + présent, puis will + verbe.', example: 'If the tests {pass|pass / will pass}, we\'ll merge it.', tip: 'Unless = if not : « unless it fails ».' },
  { id: 'passive', kind: 'tense', level: 'B1', title: 'The bug was fixed', meaning: 'On ne dit pas qui agit : be + participe.', example: 'The new version {was released|release} last night.', tip: 'Le temps se met sur be : is fixed, was fixed, will be fixed.' },
  { id: 'future-continuous', kind: 'tense', level: 'B2', tag: 'future', title: 'I\'ll be working from home', meaning: 'In progress at a future moment: will be + -ing.', example: 'This time tomorrow, I\'ll {be flying|fly} to Hanoi.', tip: 'A soft way to ask about plans: "Will you be joining the call?"' },
  { id: 'past-perfect-continuous', kind: 'tense', level: 'B2', title: 'It had been running for hours', meaning: 'How long something had lasted before a past moment: had been + -ing.', example: 'The job {had been running|run} for six hours when it crashed.', tip: 'For a finished result, use had + participle: "it had failed twice".' },
  { id: 'reported-speech', kind: 'tense', level: 'B2', title: 'She said it was ready', meaning: 'Reporting what someone said: the verb usually moves one step into the past.', example: 'He said he {would review|will review} it later.', tip: 'Say something, tell someone: "she told me", never "she said me".' },
  { id: 'mixed-conditional', kind: 'tense', level: 'C1', tag: 'conditionals', title: 'If we had tested it, we\'d be fine now', meaning: 'A past condition with a present result: if + had done, then would + verb.', example: 'If I had learned Rust earlier, I {would be|be} faster now.', tip: 'The reverse works too: "If I were more careful, I wouldn\'t have broken it."' },

  // Irregular verbs
  { id: 'v-write', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'write, wrote, written', meaning: 'Écrire.', example: 'I {wrote|write} the docs yesterday.', tip: 'Même modèle : drive, drove, driven.' },
  { id: 'v-find', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'find, found, found', meaning: 'Trouver.', example: 'We {found|find} the bug last night.', tip: 'À part : to found, founded = fonder une entreprise.' },
  { id: 'v-build', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'build, built, built', meaning: 'Construire.', example: 'I {built|build} this tool last year.', tip: 'Même modèle : send, sent, sent et spend, spent, spent.' },
  { id: 'v-break', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'break, broke, broken', meaning: 'Casser.', example: 'My last commit {broke|break} the build.', tip: '« It\'s broken » : c\'est cassé. « I\'m broke » : je suis fauché.' },
  { id: 'v-take', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'take, took, taken', meaning: 'Prendre.', example: 'It {took|take} me two hours to fix it.', tip: 'Pour une durée : it takes + personne + temps + to.' },
  { id: 'v-think', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'think, thought, thought', meaning: 'Penser.', example: 'I {thought|think} it was a cache problem.', tip: 'Même modèle : bring, brought et buy, bought.' },
  { id: 'v-know', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'know, knew, known', meaning: 'Savoir, connaître.', example: 'Nobody {knew|know} why it worked.', tip: 'Même modèle : grow, grew, grown.' },
  { id: 'v-run', kind: 'irregular verb', level: 'B1', tag: 'present-perfect', title: 'run, ran, run', meaning: 'Lancer, exécuter.', example: 'Have you {run|run (participe)} the tests?', tip: 'Le participe est pareil que la base, comme come, came, come.' },
  { id: 'v-choose', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'choose, chose, chosen', meaning: 'Choisir.', example: 'We {chose|choose} Go for its simplicity.', tip: 'Choose rime avec « use », chose avec « goes ».' },
  { id: 'v-read', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'read, read, read', meaning: 'Lire. L\'orthographe ne change pas, le son oui.', example: 'I {read|read (au passé)} your message this morning.', tip: 'Au passé, read se prononce comme la couleur red.' },
  { id: 'v-put', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'put, put, put', meaning: 'Mettre. Trois fois la même forme.', example: 'I {put|mettre, au passé} the key in the config last week.', tip: 'Pareil : set, cut, let, hit, cost.' },
  { id: 'v-lead', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'lead, led, led', meaning: 'Diriger, mener.', example: 'I {led|lead} a team of three in my last job.', tip: 'Très utile sur un CV. Le passé s\'écrit led, pas « lead ».' },
  { id: 'v-lose', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'lose, lost, lost', meaning: 'Perdre.', example: 'We {lost|lose} the data during the migration.', tip: 'Un seul o : loose veut dire « lâche, pas serré ».' },
  { id: 'v-teach', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'teach, taught, taught', meaning: 'Enseigner.', example: 'I {taught|teach} myself to code.', tip: '« I\'m self-taught » : je suis autodidacte. Même modèle : catch, caught.' },
  { id: 'v-freeze', kind: 'irregular verb', level: 'B2', tag: 'present-perfect', title: 'freeze, froze, frozen', meaning: 'To stop moving or responding.', example: 'The app has {frozen|freeze} again.', tip: 'Same pattern: speak, spoke, spoken. A "code freeze" is a noun.' },
  { id: 'v-overcome', kind: 'irregular verb', level: 'B2', tag: 'past-simple', title: 'overcome, overcame, overcome', meaning: 'To deal with a difficulty successfully.', example: 'It was a big challenge, but we {overcame|overcome} it.', tip: 'An interview word: "a challenge I overcame".' },
  { id: 'v-withdraw', kind: 'irregular verb', level: 'C1', tag: 'past-simple', title: 'withdraw, withdrew, withdrawn', meaning: 'To take back or remove; to stop taking part.', example: 'They {withdrew|withdraw} the offer last week.', tip: 'You also withdraw money, or an application.' },

  // Phrasal verbs
  { id: 'find-out', kind: 'phrasal verb', level: 'A2', title: 'find out', meaning: 'Découvrir, apprendre une information.', example: 'I {found out|découvrir} why the test fails.', tip: 'Find : trouver un objet. Find out : trouver une réponse.' },
  { id: 'set-up', kind: 'phrasal verb', level: 'A2', title: 'set up', meaning: 'Installer, configurer, mettre en place.', example: 'Can you help me {set up|configurer} the project?', tip: 'Le verbe en deux mots (to set up), le nom en un seul (the setup).' },
  { id: 'look-for', kind: 'phrasal verb', level: 'A2', tag: 'prepositions', title: 'look for', meaning: 'Chercher.', example: 'I\'m {looking for|chercher} a job in English.', tip: 'Look at : regarder. Look after : s\'occuper de.' },
  { id: 'look-into', kind: 'phrasal verb', level: 'B1', title: 'look into', meaning: 'Examiner un problème, se renseigner dessus.', example: 'I\'ll {look into|examiner} this bug tomorrow.', tip: 'Parfait en réunion quand tu n\'as pas encore la réponse.' },
  { id: 'figure-out', kind: 'phrasal verb', level: 'B1', title: 'figure out', meaning: 'Comprendre ou résoudre en réfléchissant.', example: 'I can\'t {figure out|comprendre} why it\'s slow.', tip: 'Avec it, on sépare : « figure it out », jamais « figure out it ».' },
  { id: 'end-up', kind: 'phrasal verb', level: 'B1', tag: 'gerund-infinitive', title: 'end up + -ing', meaning: 'Finir par faire, souvent sans l\'avoir prévu.', example: 'We ended up {rewriting|rewrite} the parser.', tip: 'Toujours -ing après : « ended up using », pas « ended up to use ».' },
  { id: 'get-rid-of', kind: 'phrasal verb', level: 'B1', title: 'get rid of', meaning: 'Se débarrasser de, supprimer.', example: 'Let\'s {get rid of|se débarrasser de} the old config.', tip: 'Plus courant à l\'oral que « remove ».' },
  { id: 'come-up-with', kind: 'phrasal verb', level: 'B2', title: 'come up with', meaning: 'To think of an idea or a solution.', example: 'She {came up with|thought of} a much simpler design.', tip: '"Something came up" is different: an unexpected problem appeared.' },
  { id: 'roll-out', kind: 'phrasal verb', level: 'B2', title: 'roll out / roll back', meaning: 'To release gradually / to return to the previous version.', example: 'We rolled it out to 10% of users, then {rolled it back|undid it}.', tip: 'Nouns in one word: a rollout, a rollback.' },
  { id: 'point-out', kind: 'phrasal verb', level: 'B2', title: 'point out', meaning: 'To draw attention to something.', example: 'Thanks for {pointing that out|telling me}.', tip: 'A polite reply when someone finds a mistake in your code.' },
  { id: 'boil-down-to', kind: 'phrasal verb', level: 'C1', title: 'boil down to', meaning: 'To have one main cause or point, once simplified.', example: 'It all {boils down to|has one main cause} how we cache the results.', tip: 'Good for summing up a long technical discussion.' },
  { id: 'iron-out', kind: 'phrasal verb', level: 'C1', title: 'iron out', meaning: 'To solve the last small problems.', example: 'We still have a few details to {iron out|settle} before launch.', tip: 'For small problems only; a big one you "tackle" or "sort out".' },
  { id: 'turn-on', kind: 'phrasal verb', level: 'A2', title: 'turn on / turn off', meaning: 'Allumer / éteindre, activer / désactiver.', example: 'Don\'t forget to turn {off|éteindre} the debug mode.', tip: 'Avec it, on sépare : « turn it off ».' },
  { id: 'log-in', kind: 'phrasal verb', level: 'A2', title: 'log in / log out', meaning: 'Se connecter / se déconnecter.', example: 'I can\'t {log in|se connecter} to my account.', tip: 'Verbe en deux mots (to log in), nom en un seul (the login).' },
  { id: 'go-on', kind: 'phrasal verb', level: 'A2', title: 'go on', meaning: 'Continuer, ou se passer.', example: 'What\'s {going on|se passer} with the server?', tip: '« Go on! » : vas-y, continue.' },
  { id: 'give-up', kind: 'phrasal verb', level: 'A2', tag: 'gerund-infinitive', title: 'give up', meaning: 'Abandonner.', example: 'Don\'t {give up|abandonner}, you\'re almost there.', tip: 'Avec un verbe : give up + -ing. « I gave up trying. »' },
  { id: 'work-on', kind: 'phrasal verb', level: 'A2', tag: 'prepositions', title: 'work on', meaning: 'Travailler sur.', example: 'What are you {working on|travailler sur}?', tip: 'La préposition reste à la fin de la question.' },
  { id: 'run-into', kind: 'phrasal verb', level: 'B1', title: 'run into', meaning: 'Tomber sur un problème, ou croiser quelqu\'un.', example: 'We {ran into|tomber sur, au passé} a problem with the API.', tip: 'Run out of : ne plus avoir de. « We ran out of memory. »' },
  { id: 'run-out-of', kind: 'phrasal verb', level: 'B1', title: 'run out of', meaning: 'Ne plus avoir de, être à court de.', example: 'The server {ran out of|être à court de, au passé} memory.', tip: '« We\'re running out of time » : on n\'a presque plus de temps.' },
  { id: 'follow-up', kind: 'phrasal verb', level: 'B1', title: 'follow up', meaning: 'Relancer, donner suite.', example: 'I\'m writing to {follow up|relancer} on my application.', tip: 'Follow up on + un sujet, follow up with + une personne.' },
  { id: 'catch-up', kind: 'phrasal verb', level: 'B1', title: 'catch up', meaning: 'Rattraper son retard, prendre des nouvelles.', example: 'I was off last week, I need to {catch up|rattraper}.', tip: '« Let\'s catch up tomorrow » : on fait le point demain.' },
  { id: 'break-down', kind: 'phrasal verb', level: 'B1', title: 'break down', meaning: 'Découper en parties, ou tomber en panne.', example: 'Let\'s {break this down|découper ça} into smaller tasks.', tip: 'Nom en un mot : a breakdown, un détail ou une panne.' },
  { id: 'get-back-to', kind: 'phrasal verb', level: 'B1', title: 'get back to someone', meaning: 'Recontacter quelqu\'un, lui répondre plus tard.', example: 'I\'ll check and {get back to you|te répondre}.', tip: 'La bonne réponse quand tu ne sais pas encore.' },
  { id: 'go-through', kind: 'phrasal verb', level: 'B1', title: 'go through', meaning: 'Parcourir en détail, passer en revue.', example: 'Can we {go through|passer en revue} the list together?', tip: 'Go over est très proche. « Walk me through it » : explique-moi pas à pas.' },
  { id: 'put-off', kind: 'phrasal verb', level: 'B1', tag: 'gerund-infinitive', title: 'put off', meaning: 'Remettre à plus tard.', example: 'We {put off|reporter} the release until Monday.', tip: 'Avec un verbe : put off + -ing.' },
  { id: 'carry-out', kind: 'phrasal verb', level: 'B2', title: 'carry out', meaning: 'To do a planned task.', example: 'We {carried out|did, formal} a full security audit.', tip: 'More formal than "do": good for reports and CVs.' },
  { id: 'phase-out', kind: 'phrasal verb', level: 'B2', title: 'phase out', meaning: 'To stop using something little by little.', example: 'We\'re {phasing out|slowly stopping} the old API.', tip: 'The opposite is "phase in".' },
  { id: 'fall-back-on', kind: 'phrasal verb', level: 'B2', title: 'fall back on', meaning: 'To use something when the first choice fails.', example: 'If the cache is down, we {fall back on|use instead} the database.', tip: 'Noun in one word: a fallback.' },
  { id: 'back-up', kind: 'phrasal verb', level: 'B2', title: 'back up', meaning: 'To copy data for safety, or to support what someone says.', example: 'Can you {back that up|support that} with numbers?', tip: 'Verb in two words, noun in one: a backup.' },
  { id: 'narrow-down', kind: 'phrasal verb', level: 'B2', title: 'narrow down', meaning: 'To reduce the number of possibilities.', example: 'We {narrowed it down|reduced the options} to two possible causes.', tip: 'Perfect for telling how you found a bug.' },
  { id: 'weigh-in', kind: 'phrasal verb', level: 'C1', title: 'weigh in', meaning: 'To give your opinion in a discussion.', example: 'Could someone from security {weigh in|give an opinion} on this?', tip: 'Weigh in on + the subject.' },

  // Constructions
  { id: 'agree', kind: 'construction', level: 'A2', title: 'I agree', meaning: 'Agree est déjà un verbe : pas de « am ».', example: 'I agree with you, but I {don\'t agree|pas d\'accord} with the deadline.', tip: 'Pas « I am agree ».' },
  { id: 'uncountable', kind: 'construction', level: 'A2', tag: 'uncountable-nouns', title: 'some information, some feedback', meaning: 'Information, feedback, advice, work, code : jamais de -s, jamais de « a ».', example: 'Thanks for the {feedback|les retours}, it was useful.', tip: 'Pour compter : « a piece of advice ».' },
  { id: 'modal-bare', kind: 'construction', level: 'A2', tag: 'modal-verbs', title: 'you should check', meaning: 'Après can, should, must, might : le verbe sans to.', example: 'You {should check|devrais vérifier} the logs first.', tip: 'Pas « you should to check ».' },
  { id: 'no-the', kind: 'construction', level: 'A2', tag: 'articles', title: 'I like music', meaning: 'Pas de the quand on parle en général.', example: '{Developers|Les développeurs} love coffee.', tip: '« The developers love coffee » : ceux-là précisément.' },
  { id: 'indirect-question', kind: 'construction', level: 'B1', tag: 'question-order', title: 'I don\'t know what it means', meaning: 'Dans une question indirecte, le sujet repasse avant le verbe.', example: 'Can you tell me where {the config is|is / the config}?', tip: 'Pas « where is the config » après « can you tell me ».' },
  { id: 'explain-to-me', kind: 'construction', level: 'B1', tag: 'prepositions', title: 'explain it to me', meaning: 'Explain + la chose + to + la personne.', example: 'Could you explain this error {to me|me}?', tip: 'Pas « explain me this error ».' },
  { id: 'forward-to', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'look forward to + -ing', meaning: 'Avoir hâte de. Ici, to est une préposition, donc -ing.', example: 'I look forward to {hearing|hear} from you.', tip: 'La fin idéale d\'un mail de candidature.' },
  { id: 'the-more', kind: 'construction', level: 'B1', tag: 'comparatives', title: 'the more..., the more...', meaning: 'Plus..., plus... : the + comparatif, deux fois.', example: 'The simpler it is, {the faster|plus vite} it ships.', tip: 'Le the est obligatoire les deux fois.' },
  { id: 'would-you-mind', kind: 'construction', level: 'B2', tag: 'gerund-infinitive', title: 'Would you mind + -ing?', meaning: 'A very polite way to ask for something.', example: 'Would you mind {reviewing|review} my PR?', tip: 'To accept, say "Not at all": the question asks whether it bothers you.' },
  { id: 'suggest', kind: 'construction', level: 'B2', tag: 'gerund-infinitive', title: 'I suggest using...', meaning: 'Suggest takes -ing or "that", never "to".', example: 'I suggest {splitting|split} this into two PRs.', tip: 'Not "I suggest you to split".' },
  { id: 'have-done', kind: 'construction', level: 'B2', title: 'have something done', meaning: 'Someone else does it for you: have + object + participle.', example: 'We {had the app audited|someone did it for us} last year.', tip: 'Compare: "We audited the app" means you did it yourselves.' },
  { id: 'not-only', kind: 'construction', level: 'C1', title: 'Not only did it fail...', meaning: 'After "not only" at the start, the word order is that of a question.', example: 'Not only {did it fail|it failed}, it also deleted the logs.', tip: 'Emphatic: use it once, not in every paragraph.' },
  { id: 'there-is', kind: 'construction', level: 'A2', title: 'there is, there are', meaning: 'Il y a : is au singulier, are au pluriel.', example: 'There {are|is / are} three open issues.', tip: '« Il y a deux jours » se dit « two days ago ».' },
  { id: 'have-to', kind: 'construction', level: 'A2', tag: 'modal-verbs', title: 'you don\'t have to', meaning: 'Don\'t have to : pas obligé. Mustn\'t : interdit.', example: 'You {don\'t have to|pas obligé de} test it, it\'s optional.', tip: 'Must et have to se ressemblent, leurs négations pas du tout.' },
  { id: 'much-many', kind: 'construction', level: 'A2', tag: 'uncountable-nouns', title: 'much, many, a lot of', meaning: 'Many + ce qui se compte, much + ce qui ne se compte pas.', example: 'How {many|much / many} users do we have?', tip: 'Dans une phrase affirmative, « a lot of » passe partout.' },
  { id: 'better-than', kind: 'construction', level: 'A2', tag: 'comparatives', title: 'faster than, more useful than', meaning: 'Mot court : -er. Mot long : more. Puis than.', example: 'This version is {faster than|plus rapide que} the old one.', tip: 'Good, better, the best. Bad, worse, the worst.' },
  { id: 'adjective-order', kind: 'construction', level: 'A2', title: 'a big problem', meaning: 'L\'adjectif passe avant le nom et ne prend jamais de -s.', example: 'We have two {different versions|versions différentes}.', tip: 'Pas « two differents versions ».' },
  { id: 'depend-on', kind: 'construction', level: 'A2', tag: 'prepositions', title: 'it depends on', meaning: 'Dépendre de : depend on, jamais « of ».', example: 'It depends {on|de} the size of the team.', tip: 'Même piège : interested in, good at, responsible for.' },
  { id: 'a-an-job', kind: 'construction', level: 'A2', tag: 'articles', title: 'I\'m a developer', meaning: 'Un métier prend toujours a ou an.', example: 'I\'m {a|article} backend developer.', tip: 'An devant un son voyelle : an engineer, an API, mais a user.' },
  { id: 'question-do', kind: 'construction', level: 'A2', tag: 'question-order', title: 'Do you use Docker?', meaning: 'Question au présent : do / does + sujet + verbe.', example: 'What {does this function|do / this function} do?', tip: 'Avec be, on inverse : « Is it ready? »' },
  { id: 'allow-to', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'allow someone to do', meaning: 'Allow + personne + to + verbe.', example: 'This tool allows you {to search|search} faster.', tip: 'Pas « allows to search » : il faut dire qui. Avec let, pas de to : « lets you search ».' },
  { id: 'used-to-ing', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'I\'m used to + -ing', meaning: 'Avoir l\'habitude de : be used to + -ing.', example: 'I\'m used to {working|work} remotely.', tip: 'Sans be, c\'est une habitude passée : « I used to work remotely ».' },
  { id: 'would-like', kind: 'construction', level: 'B1', tag: 'modal-verbs', title: 'I\'d like to', meaning: 'Une demande polie : would like to + verbe.', example: 'I\'d like {to ask|ask} you a question.', tip: '« I want » peut sembler sec dans un mail.' },
  { id: 'might', kind: 'construction', level: 'B1', tag: 'modal-verbs', title: 'it might be the cache', meaning: 'Une possibilité : might + verbe, sans to.', example: 'It {might be|peut-être} a network issue.', tip: '« Maybe » se met au début, « may be » est un verbe.' },
  { id: 'so-such', kind: 'construction', level: 'B1', title: 'so slow, such a slow query', meaning: 'So + adjectif. Such (a) + adjectif + nom.', example: 'It was {such|so / such} a good idea.', tip: 'Pas « a so good idea ».' },
  { id: 'as-as', kind: 'construction', level: 'B1', tag: 'comparatives', title: 'as fast as', meaning: 'Aussi... que : as... as.', example: 'It\'s not as simple {as|que} it looks.', tip: '« As soon as possible » suit la même règle.' },
  { id: 'instead-of', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'instead of + -ing', meaning: 'Après une préposition, le verbe prend -ing.', example: 'Use a map instead of {looping|loop} over the list.', tip: 'Pareil après before, after, without, by.' },
  { id: 'in-on-at', kind: 'construction', level: 'B1', tag: 'prepositions', title: 'in May, on Monday, at 9', meaning: 'In + mois ou année, on + jour, at + heure.', example: 'The call is {on|in / on / at} Tuesday.', tip: 'Lieux : in Vietnam, on the server, at work.' },
  { id: 'wish', kind: 'construction', level: 'B2', tag: 'conditionals', title: 'I wish I knew', meaning: 'A regret about now takes the past; a regret about the past takes had done.', example: 'I wish I {had|have} more time for tests.', tip: '"I hope" is for what is still possible.' },
  { id: 'must-have', kind: 'construction', level: 'B2', tag: 'modal-verbs', title: 'it must have crashed', meaning: 'Guessing about the past: must / might / can\'t have + participle.', example: 'Someone {must have changed|surely changed} the config.', tip: 'The opposite is "can\'t have", not "mustn\'t have".' },
  { id: 'despite', kind: 'construction', level: 'B2', tag: 'gerund-infinitive', title: 'despite + noun or -ing', meaning: 'Despite takes a noun or -ing; although takes a full sentence.', example: '{Despite|although / despite} the delay, we shipped on time.', tip: 'Never "despite of", but "in spite of".' },
  { id: 'prevent-from', kind: 'construction', level: 'B2', tag: 'prepositions', title: 'prevent something from + -ing', meaning: 'To stop something from happening.', example: 'The lock prevents two jobs {from running|run} at once.', tip: 'Also: "keep it from crashing", "stop it from crashing".' },
  { id: 'cleft', kind: 'construction', level: 'C1', title: 'What we need is...', meaning: 'Puts the stress on one part of the sentence.', example: '{What we need|we need} is a better test suite.', tip: 'Also: "It was the cache that caused it."' },
  { id: 'had-i-known', kind: 'construction', level: 'C1', tag: 'conditionals', title: 'Had I known...', meaning: 'A formal "if I had known": drop "if" and invert.', example: '{Had we tested|if we had tested} it, we would have seen it.', tip: 'Also: "Should you need anything, let me know."' },

  // Expressions
  { id: 'makes-sense', kind: 'expression', level: 'A2', title: 'That makes sense', meaning: 'C\'est logique, je comprends.', example: 'That {makes sense|c\'est logique}, let\'s do it.', tip: 'Make sense, pas « have sense ».' },
  { id: 'actually', kind: 'expression', level: 'B1', tag: 'false-friends', title: 'actually ≠ actuellement', meaning: 'Actually : en fait. Actuellement : currently.', example: 'I\'m {currently|actuellement} living in Vietnam.', tip: 'Autre piège : eventually = finalement, pas éventuellement.' },
  { id: 'on-the-same-page', kind: 'expression', level: 'B1', title: 'on the same page', meaning: 'Être d\'accord, avoir compris la même chose.', example: 'Just to make sure we\'re {on the same page|d\'accord}...', tip: 'Idéal avant de reformuler une demande.' },
  { id: 'bear-with-me', kind: 'expression', level: 'B2', title: 'Bear with me', meaning: 'Please be patient for a moment.', example: '{Bear with me|be patient} while I share my screen.', tip: 'Great in calls and interviews when you need a few seconds.' },
  { id: 'rule-of-thumb', kind: 'expression', level: 'B2', title: 'as a rule of thumb', meaning: 'A simple rule that works most of the time.', example: 'As a {rule of thumb|general rule}, one change per commit.', tip: 'It tells people there are exceptions, so you sound less absolute.' },
  { id: 'low-hanging-fruit', kind: 'expression', level: 'C1', title: 'low-hanging fruit', meaning: 'The easy improvements you can get first.', example: 'Caching is the {low-hanging fruit|easy win} here.', tip: 'Fruit stays singular. Very common in meetings, so do not overuse it.' },
  { id: 'devils-advocate', kind: 'expression', level: 'C1', title: 'play devil\'s advocate', meaning: 'To argue against an idea in order to test it.', example: 'Let me {play devil\'s advocate|argue the other side}: do we need this at all?', tip: 'A friendly way to disagree in a design review.' },
  { id: 'no-worries', kind: 'expression', level: 'A2', title: 'No worries', meaning: 'Pas de souci.', example: '{No worries|pas de souci}, take your time.', tip: 'Répond à « sorry » comme à « thanks ».' },
  { id: 'let-me-know', kind: 'expression', level: 'A2', title: 'Let me know', meaning: 'Dis-moi, tiens-moi au courant.', example: '{Let me know|dis-moi} if you need anything.', tip: 'Pas de to après let : « let me to know » est faux.' },
  { id: 'make-do', kind: 'expression', level: 'A2', tag: 'word-choice', title: 'make a mistake, do a test', meaning: 'Make : créer, produire. Do : une tâche, une activité.', example: 'I {made|do / make, au passé} a mistake in the config.', tip: 'Make a decision, make a change ; do the work, do your best.' },
  { id: 'as-far-as-i-know', kind: 'expression', level: 'B1', title: 'as far as I know', meaning: 'Autant que je sache.', example: '{As far as I know|autant que je sache}, nobody uses this endpoint.', tip: 'Dans un chat : AFAIK.' },
  { id: 'it-turns-out', kind: 'expression', level: 'B1', title: 'it turns out', meaning: 'Il s\'avère que.', example: '{It turns out|il s\'avère que} the disk was full.', tip: 'Très naturel pour raconter un bug.' },
  { id: 'say-tell', kind: 'expression', level: 'B1', tag: 'word-choice', title: 'say something, tell someone', meaning: 'Tell + personne. Say + ce qui est dit.', example: 'She {told|say / tell, au passé} me it was ready.', tip: 'Pas « she said me ».' },
  { id: 'assist-attend', kind: 'expression', level: 'B1', tag: 'false-friends', title: 'assister ≠ assist', meaning: 'Assister à une réunion : attend. Assist : aider.', example: 'I can\'t {attend|assister à} the meeting tomorrow.', tip: 'Autres pièges : library = bibliothèque, sensible = raisonnable.' },
  { id: 'experience', kind: 'expression', level: 'B1', tag: 'word-choice', title: 'experience / an experiment', meaning: 'Experience : le vécu, le métier. Experiment : un essai, un test.', example: 'Let\'s run an {experiment|une expérience} with 5% of users.', tip: '« Five years of experience » : sans -s.' },
  { id: 'keep-in-mind', kind: 'expression', level: 'B1', title: 'keep in mind', meaning: 'Ne pas oublier, garder en tête.', example: '{Keep in mind|garde en tête} that this API is slow.', tip: 'Bear in mind est un peu plus formel.' },
  { id: 'off-the-top', kind: 'expression', level: 'B2', title: 'off the top of my head', meaning: 'From memory, without checking.', example: '{Off the top of my head|without checking}, I\'d say 200 users.', tip: 'Useful in interviews: it shows the number is a guess.' },
  { id: 'on-top-of', kind: 'expression', level: 'B2', title: 'be on top of it', meaning: 'To have the situation under control.', example: 'Don\'t worry, I\'m {on top of it|in control}.', tip: '"On top of that" is different: it means "in addition".' },
  { id: 'ballpark', kind: 'expression', level: 'B2', title: 'a ballpark figure', meaning: 'A rough estimate.', example: 'Can you give me a {ballpark|rough} figure?', tip: 'Said a lot when talking about salary, budget or deadlines.' },
  { id: 'trade-off', kind: 'expression', level: 'B2', tag: 'word-choice', title: 'a trade-off', meaning: 'You gain one thing and lose another.', example: 'It\'s a {trade-off|gain and loss} between speed and memory.', tip: 'The key word of any system design interview. A "compromise" is between people.' },
  { id: 'touch-base', kind: 'expression', level: 'C1', title: 'touch base', meaning: 'To talk briefly to check how things are going.', example: 'Let\'s {touch base|talk briefly} next week.', tip: 'Office talk: fine in a mail, a bit heavy among friends.' },
  { id: 'elephant', kind: 'expression', level: 'C1', title: 'the elephant in the room', meaning: 'An obvious problem nobody mentions.', example: 'Let\'s talk about the {elephant in the room|obvious problem}: we have no backups.', tip: '"Address the elephant in the room" is the usual verb.' },
]

export const MODES = ['mix', 'lesson', 'quiz'] as const
export type Mode = (typeof MODES)[number]

export type Cloze = { before: string; answer: string; hint: string; after: string }

export function cloze(example: string): Cloze {
  const [, before = '', answer = '', hint = '', after = ''] = /^(.*)\{(.+)\|(.+)\}(.*)$/.exec(example) ?? []
  return { before, answer, hint, after }
}

// Forgives case, spacing, end punctuation and contractions: "do not agree" is "don't agree".
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/n't\b/g, ' not')
    .replace(/'ll\b/g, ' will')
    .replace(/'ve\b/g, ' have')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/[.,!?…]+\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim()

export function isRight(typed: string, answer: string): boolean {
  return plain(typed) === plain(answer)
}

export type Score = { last: boolean[]; streak: number }

export const NO_SCORE: Score = { last: [], streak: 0 }

// Only the last 10 count: the grade follows progress instead of old mistakes.
export function addAnswer(score: Score, right: boolean): Score {
  return { last: [...score.last, right].slice(-10), streak: right ? score.streak + 1 : 0 }
}

export function grade({ last }: Score): string {
  return last.length === 0 ? '' : `${last.filter(Boolean).length}/${last.length}`
}

export type Learner = { level: string; recurring: string[] }

// Reads what `flow-english-teacher` prints with no argument (summary, in main.go).
export function parseLearner(text: string): Learner {
  const level = /^Current level: ([ABC][12])$/m.exec(text)?.[1] ?? 'B1'
  const list = /^Recurring mistakes: (.*)$/m.exec(text)?.[1] ?? ''
  return { level, recurring: list.split(', ') }
}

// The lessons of repeated mistakes first, then those nearest the learner's level.
export function pick(learner: Learner, learned: string[], seen: string[], random = Math.random): Lesson | null {
  const left = lessons.filter(l => !learned.includes(l.id))
  const fresh = left.filter(l => !seen.includes(l.id))
  const pool = fresh.length > 0 ? fresh : left
  const rank = (l: Lesson) =>
    l.tag !== undefined && learner.recurring.includes(l.tag)
      ? -1
      : Math.abs(LEVELS.indexOf(l.level) - LEVELS.indexOf(learner.level))
  const best = Math.min(...pool.map(rank))
  const top = pool.filter(l => rank(l) === best)
  return top[Math.floor(random() * top.length)] ?? null
}
