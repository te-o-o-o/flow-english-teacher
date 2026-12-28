// The lessons, written by hand: instant, offline and free, where asking a model
// would cost tokens at every click. Up to B1, language.ts puts the explanations in the
// learner's own language, as rules.md does. `tag` is a mistake tag of rules.md: a repeated mistake brings
// its lesson first.

export type Kind = 'tense' | 'irregular verb' | 'phrasal verb' | 'construction' | 'expression'
export type Lesson = {
  id: string
  kind: Kind
  level: 'A2' | 'B1' | 'B2' | 'C1'
  title: string
  meaning: string
  example: string // {answer|hint}: the part a quiz hides, and the hint it gives
  also?: string[] // other right answers: a quiz takes them, then shows its own
  tip: string
  tag?: string
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export const lessons: Lesson[] = [
  // Tenses
  { id: 'past-simple', kind: 'tense', level: 'A2', tag: 'past-simple', title: 'I deployed it yesterday', meaning: 'A finished moment in the past (yesterday, last week, in 2024): simple past, never "have".', example: 'We {fixed|fix} the bug last Friday.', tip: 'Not "I have deployed it yesterday".' },
  { id: 'third-person', kind: 'tense', level: 'A2', tag: 'third-person-s', title: 'it works, it doesn\'t work', meaning: 'He, she, it: add -s in the present. With doesn\'t, the -s moves to does.', example: 'The test {passes|pass}, but the build doesn\'t finish.', tip: 'Not "it doesn\'t works".' },
  { id: 'since-for', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'I\'ve worked here for 2 years', meaning: 'Started in the past and still true: have + participle. For + a duration, since + a starting point.', example: 'I\'ve used Go {since|for / since} 2022.', tip: 'Not "I work here since 2 years".' },
  { id: 'been-ing', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'I\'ve been working on it', meaning: 'Something that started earlier and is still going on: have been + -ing.', example: 'I\'ve {been debugging|debug} this all morning.', tip: 'No -ing with know, be, have: "I\'ve known him for years."' },
  { id: 'going-to-will', kind: 'tense', level: 'B1', tag: 'future', title: 'I\'ll fix it / I\'m going to fix it', meaning: 'Will: decided right now. Going to: already planned.', example: 'The build is red? {I\'ll take|take} a look.', also: ['I can take', 'let me take'], tip: 'No will after when or if: "when it\'s ready", not "when it will be ready".' },
  { id: 'used-to', kind: 'tense', level: 'B1', title: 'I used to write PHP', meaning: 'A past habit that is over: used to + verb.', example: 'We {used to|a past habit} deploy by hand.', tip: '"I\'m used to deploying by hand" is different: it feels normal to me.' },
  { id: 'second-conditional', kind: 'tense', level: 'B2', tag: 'conditionals', title: 'If I had more time, I\'d rewrite it', meaning: 'Imaginary present: if + past, then would + verb.', example: 'If we {used|use} a queue, it would be faster.', tip: 'No "would" right after "if".' },
  { id: 'third-conditional', kind: 'tense', level: 'B2', tag: 'conditionals', title: 'If I had known, I would have asked', meaning: 'Imaginary past: if + had done, then would have done.', example: 'If we had tested it, we {would have caught|catch} the bug.', also: ['could have caught', 'might have caught'], tip: 'Useful in interviews: "Looking back, I would have started smaller."' },
  { id: 'past-perfect', kind: 'tense', level: 'B2', title: 'It had already crashed', meaning: 'The earlier of two past moments: had + participle.', example: 'By the time I logged in, the server {had restarted|restart}.', also: ['had already restarted'], tip: 'With one past moment only, the simple past is enough.' },
  { id: 'future-perfect', kind: 'tense', level: 'C1', tag: 'future', title: 'We\'ll have shipped it by Friday', meaning: 'Something finished before a future moment: will have + participle.', example: 'By June, I\'ll {have been|be} here for a year.', tip: '"By Friday" means Friday at the latest; "until Friday" means all the time up to Friday.' },
  { id: 'present-simple-ing', kind: 'tense', level: 'A2', title: 'I work / I\'m working', meaning: 'Simple present: a habit or a fact. Be + -ing: right now.', example: 'I usually work on Go, but today {I\'m writing|I / write} Rust.', tip: 'No -ing with know, want, need, like: "I need help."' },
  { id: 'past-question', kind: 'tense', level: 'A2', tag: 'past-simple', title: 'Did it work?', meaning: 'Questions and negatives in the past: did carries the past, the verb keeps its base form.', example: 'Did you {push|pushed / push} your changes?', tip: 'Not "did you pushed".' },
  { id: 'past-continuous', kind: 'tense', level: 'A2', tag: 'past-simple', title: 'I was testing when it crashed', meaning: 'Was / were + -ing: the action in progress. Simple past: what interrupts it.', example: 'I {was deploying|deploy} when the server went down.', tip: 'While + action in progress, when + short event.' },
  { id: 'present-perfect-result', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'I\'ve fixed it', meaning: 'The result matters now, and you don\'t say when: have + participle.', example: 'I {have pushed|push} the fix, you can pull now.', tip: 'As soon as you say when, use the simple past: "I pushed it an hour ago".' },
  { id: 'ever-never', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'Have you ever used Rust?', meaning: 'A life experience, with no date: have + ever / never + participle.', example: 'I have never {worked|work} with Kubernetes.', tip: 'A classic interview question: "Have you ever led a project?"' },
  { id: 'already-yet', kind: 'tense', level: 'B1', tag: 'present-perfect', title: 'already, yet, still', meaning: 'Already: sooner than expected. Not... yet: not so far, at the end. Still: it continues.', example: 'The build isn\'t finished {yet|not so far}.', tip: '"Yet" also works in questions: "Is it ready yet?"' },
  { id: 'present-for-future', kind: 'tense', level: 'B1', tag: 'future', title: 'I\'m meeting them tomorrow', meaning: 'An arrangement already made: be + -ing, even for the future.', example: '{We\'re launching|we / launch} on Monday, it\'s all planned.', also: ['we\'re going to launch'], tip: 'For a timetable, use the simple present: "The meeting starts at 9".' },
  { id: 'when-present', kind: 'tense', level: 'B1', tag: 'future', title: 'when it\'s ready', meaning: 'After when, as soon as, until, before: the present, even for the future.', example: 'I\'ll tell you as soon as it {is|will be / is} ready.', tip: 'Will stays in the other half of the sentence.' },
  { id: 'first-conditional', kind: 'tense', level: 'B1', tag: 'conditionals', title: 'If it fails, I\'ll roll it back', meaning: 'A possible condition: if + present, then will + verb.', example: 'If the tests {pass|pass / will pass}, we\'ll merge it.', tip: 'Unless = if not: "unless it fails".' },
  { id: 'passive', kind: 'tense', level: 'B1', title: 'The bug was fixed', meaning: 'You don\'t say who did it: be + participle.', example: 'The new version {was released|release} last night.', tip: 'The tense goes on be: is fixed, was fixed, will be fixed.' },
  { id: 'future-continuous', kind: 'tense', level: 'B2', tag: 'future', title: 'I\'ll be working from home', meaning: 'In progress at a future moment: will be + -ing.', example: 'This time tomorrow, I\'ll {be flying|fly} to Hanoi.', tip: 'A soft way to ask about plans: "Will you be joining the call?"' },
  { id: 'past-perfect-continuous', kind: 'tense', level: 'B2', title: 'It had been running for hours', meaning: 'How long something had lasted before a past moment: had been + -ing.', example: 'The job {had been running|run} for six hours when it crashed.', tip: 'For a finished result, use had + participle: "it had failed twice".' },
  { id: 'reported-speech', kind: 'tense', level: 'B2', title: 'She said it was ready', meaning: 'Reporting what someone said: the verb usually moves one step into the past.', example: 'He said he {would review|will review} it later.', also: ['was going to review'], tip: 'Say something, tell someone: "she told me", never "she said me".' },
  { id: 'mixed-conditional', kind: 'tense', level: 'C1', tag: 'conditionals', title: 'If we had tested it, we\'d be fine now', meaning: 'A past condition with a present result: if + had done, then would + verb.', example: 'If I had learned Rust earlier, I {would be|be} faster now.', also: ['might be', 'could be'], tip: 'The reverse works too: "If I were more careful, I wouldn\'t have broken it."' },

  // Irregular verbs
  { id: 'v-write', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'write, wrote, written', meaning: 'To put words down: docs, code, a message.', example: 'I {wrote|write} the docs yesterday.', tip: 'Same pattern: drive, drove, driven.' },
  { id: 'v-find', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'find, found, found', meaning: 'To discover something, or get it back.', example: 'We {found|find} the bug last night.', tip: 'Not the same verb: to found, founded = to start a company.' },
  { id: 'v-build', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'build, built, built', meaning: 'To make something by putting parts together.', example: 'I {built|build} this tool last year.', tip: 'Same pattern: send, sent, sent and spend, spent, spent.' },
  { id: 'v-break', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'break, broke, broken', meaning: 'To damage something, or stop it working.', example: 'My last commit {broke|break} the build.', tip: '"It\'s broken": it doesn\'t work. "I\'m broke": I have no money.' },
  { id: 'v-take', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'take, took, taken', meaning: 'To get hold of something; to need an amount of time.', example: 'It {took|take} me two hours to fix it.', tip: 'For a duration: it takes + person + time + to.' },
  { id: 'v-think', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'think, thought, thought', meaning: 'To have an idea or an opinion.', example: 'I {thought|think} it was a cache problem.', tip: 'Same pattern: bring, brought and buy, bought.' },
  { id: 'v-know', kind: 'irregular verb', level: 'A2', tag: 'past-simple', title: 'know, knew, known', meaning: 'To have information, or to have met someone.', example: 'Nobody {knew|know} why it worked.', tip: 'Same pattern: grow, grew, grown.' },
  { id: 'v-run', kind: 'irregular verb', level: 'B1', tag: 'present-perfect', title: 'run, ran, run', meaning: 'To start or execute something.', example: 'Have you {run|run (participle)} the tests?', tip: 'The participle looks like the base form, as in come, came, come.' },
  { id: 'v-choose', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'choose, chose, chosen', meaning: 'To pick one of several options.', example: 'We {chose|choose} Go for its simplicity.', tip: 'Choose rhymes with "use", chose with "goes".' },
  { id: 'v-read', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'read, read, read', meaning: 'To look at words and understand them. The spelling never changes, the sound does.', example: 'I {read|read (past)} your message this morning.', tip: 'In the past, read sounds like the colour red.' },
  { id: 'v-put', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'put, put, put', meaning: 'To place something somewhere. The same form three times.', example: 'I {put|place, in the past} the key in the config last week.', also: ['placed'], tip: 'Same pattern: set, cut, let, hit, cost.' },
  { id: 'v-lead', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'lead, led, led', meaning: 'To be in charge of people or a project.', example: 'I {led|lead} a team of three in my last job.', tip: 'Very useful on a CV. The past is spelled led, not "lead".' },
  { id: 'v-lose', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'lose, lost, lost', meaning: 'To no longer have something, or not to win.', example: 'We {lost|lose} the data during the migration.', tip: 'Only one o: loose means "not tight".' },
  { id: 'v-teach', kind: 'irregular verb', level: 'B1', tag: 'past-simple', title: 'teach, taught, taught', meaning: 'To help someone learn.', example: 'I {taught|teach} myself to code.', tip: '"I\'m self-taught": I learned on my own. Same pattern: catch, caught.' },
  { id: 'v-freeze', kind: 'irregular verb', level: 'B2', tag: 'present-perfect', title: 'freeze, froze, frozen', meaning: 'To stop moving or responding.', example: 'The app has {frozen|freeze} again.', tip: 'Same pattern: speak, spoke, spoken. A "code freeze" is a noun.' },
  { id: 'v-overcome', kind: 'irregular verb', level: 'B2', tag: 'past-simple', title: 'overcome, overcame, overcome', meaning: 'To deal with a difficulty successfully.', example: 'It was a big challenge, but we {overcame|overcome} it.', tip: 'An interview word: "a challenge I overcame".' },
  { id: 'v-withdraw', kind: 'irregular verb', level: 'C1', tag: 'past-simple', title: 'withdraw, withdrew, withdrawn', meaning: 'To take back or remove; to stop taking part.', example: 'They {withdrew|withdraw} the offer last week.', tip: 'You also withdraw money, or an application.' },

  // Phrasal verbs
  { id: 'find-out', kind: 'phrasal verb', level: 'A2', title: 'find out', meaning: 'To discover a piece of information.', example: 'I {found out|discovered} why the test fails.', also: ['discovered', 'figured out', 'worked out'], tip: 'Find: get an object. Find out: get an answer.' },
  { id: 'set-up', kind: 'phrasal verb', level: 'A2', title: 'set up', meaning: 'To install, configure or prepare something.', example: 'Can you help me {set up|configure} the project?', also: ['configure'], tip: 'Two words for the verb (to set up), one for the noun (the setup).' },
  { id: 'look-for', kind: 'phrasal verb', level: 'A2', tag: 'prepositions', title: 'look for', meaning: 'To try to find.', example: 'I\'m {looking for|trying to find} a job in English.', also: ['trying to find', 'searching for', 'seeking', 'hunting for'], tip: 'Look at: watch, examine. Look after: take care of.' },
  { id: 'look-into', kind: 'phrasal verb', level: 'B1', title: 'look into', meaning: 'To examine a problem, to get more information about it.', example: 'I\'ll {look into|examine} this bug tomorrow.', also: ['examine', 'investigate', 'look at', 'check', 'take a look at'], tip: 'Perfect in a meeting when you don\'t have the answer yet.' },
  { id: 'figure-out', kind: 'phrasal verb', level: 'B1', title: 'figure out', meaning: 'To understand or solve something by thinking.', example: 'I can\'t {figure out|understand} why it\'s slow.', also: ['understand', 'work out', 'see', 'tell'], tip: 'With it, split the verb: "figure it out", never "figure out it".' },
  { id: 'end-up', kind: 'phrasal verb', level: 'B1', tag: 'gerund-infinitive', title: 'end up + -ing', meaning: 'To finish by doing something, often without planning it.', example: 'We ended up {rewriting|rewrite} the parser.', tip: 'Always -ing after it: "ended up using", not "ended up to use".' },
  { id: 'get-rid-of', kind: 'phrasal verb', level: 'B1', title: 'get rid of', meaning: 'To remove something you don\'t want.', example: 'Let\'s {get rid of|remove} the old config.', also: ['remove', 'delete', 'drop', 'ditch', 'throw away'], tip: 'More common than "remove" when speaking.' },
  { id: 'come-up-with', kind: 'phrasal verb', level: 'B2', title: 'come up with', meaning: 'To think of an idea or a solution.', example: 'She {came up with|thought of} a much simpler design.', also: ['thought of', 'thought up', 'found', 'proposed', 'suggested'], tip: '"Something came up" is different: an unexpected problem appeared.' },
  { id: 'roll-out', kind: 'phrasal verb', level: 'B2', title: 'roll out / roll back', meaning: 'To release gradually / to return to the previous version.', example: 'We rolled it out to 10% of users, then {rolled it back|undid it}.', also: ['undid it', 'rolled back', 'reverted it'], tip: 'Nouns in one word: a rollout, a rollback.' },
  { id: 'point-out', kind: 'phrasal verb', level: 'B2', title: 'point out', meaning: 'To draw attention to something.', example: 'Thanks for {pointing that out|telling me}.', also: ['telling me', 'pointing it out', 'letting me know', 'mentioning it', 'mentioning that'], tip: 'A polite reply when someone finds a mistake in your code.' },
  { id: 'boil-down-to', kind: 'phrasal verb', level: 'C1', title: 'boil down to', meaning: 'To have one main cause or point, once simplified.', example: 'It all {boils down to|has one main cause} how we cache the results.', also: ['comes down to'], tip: 'Good for summing up a long technical discussion.' },
  { id: 'iron-out', kind: 'phrasal verb', level: 'C1', title: 'iron out', meaning: 'To solve the last small problems.', example: 'We still have a few details to {iron out|settle} before launch.', also: ['settle', 'sort out', 'work out', 'figure out', 'resolve', 'fix'], tip: 'For small problems only; a big one you "tackle" or "sort out".' },
  { id: 'turn-on', kind: 'phrasal verb', level: 'A2', title: 'turn on / turn off', meaning: 'To start / to stop a device or an option.', example: 'Don\'t forget to turn {off|on / off: stop it} the debug mode.', tip: 'With it, split the verb: "turn it off".' },
  { id: 'log-in', kind: 'phrasal verb', level: 'A2', title: 'log in / log out', meaning: 'To enter / to leave your account.', example: 'I can\'t {log in|enter, sign in} to my account.', also: ['sign in', 'log on'], tip: 'Two words for the verb (to log in), one for the noun (the login).' },
  { id: 'go-on', kind: 'phrasal verb', level: 'A2', title: 'go on', meaning: 'To continue, or to happen.', example: 'What\'s {going on|happening} with the server?', also: ['happening', 'up'], tip: '"Go on!": keep going.' },
  { id: 'give-up', kind: 'phrasal verb', level: 'A2', tag: 'gerund-infinitive', title: 'give up', meaning: 'To stop trying.', example: 'Don\'t {give up|stop trying}, you\'re almost there.', also: ['stop trying', 'quit', 'stop'], tip: 'With a verb: give up + -ing. "I gave up trying."' },
  { id: 'work-on', kind: 'phrasal verb', level: 'A2', tag: 'prepositions', title: 'work on', meaning: 'To spend time making or improving something.', example: 'What are you {working on|working + preposition}?', tip: 'The preposition stays at the end of the question.' },
  { id: 'run-into', kind: 'phrasal verb', level: 'B1', title: 'run into', meaning: 'To meet a problem, or a person, without expecting it.', example: 'We {ran into|met, unexpectedly} a problem with the API.', also: ['met', 'came across', 'encountered', 'hit', 'had', 'bumped into'], tip: 'Run out of: to have no more of. "We ran out of memory."' },
  { id: 'run-out-of', kind: 'phrasal verb', level: 'B1', title: 'run out of', meaning: 'To have no more of something.', example: 'The server {ran out of|had no more} memory.', also: ['had no more', 'was out of', 'had no'], tip: '"We\'re running out of time": there is almost no time left.' },
  { id: 'follow-up', kind: 'phrasal verb', level: 'B1', title: 'follow up', meaning: 'To contact someone again, or do the next step.', example: 'I\'m writing to {follow up|ask again} on my application.', also: ['check in'], tip: 'Follow up on + a topic, follow up with + a person.' },
  { id: 'catch-up', kind: 'phrasal verb', level: 'B1', title: 'catch up', meaning: 'To reach the level or the news you missed.', example: 'I was off last week, I need to {catch up|see what I missed}.', also: ['see what I missed'], tip: '"Let\'s catch up tomorrow": let\'s talk and share our news tomorrow.' },
  { id: 'break-down', kind: 'phrasal verb', level: 'B1', title: 'break down', meaning: 'To divide into parts, or to stop working.', example: 'Let\'s {break this down|divide this} into smaller tasks.', also: ['divide this', 'break that down', 'break it down', 'divide it', 'split this', 'split it', 'split this up'], tip: 'One word for the noun: a breakdown, a detailed list or a failure.' },
  { id: 'get-back-to', kind: 'phrasal verb', level: 'B1', title: 'get back to someone', meaning: 'To contact or answer someone later.', example: 'I\'ll check and {get back to you|answer you later}.', also: ['answer you later', 'answer you', 'reply to you', 'let you know'], tip: 'The right answer when you don\'t know yet.' },
  { id: 'go-through', kind: 'phrasal verb', level: 'B1', title: 'go through', meaning: 'To look at something in detail, one item at a time.', example: 'Can we {go through|look at, in detail} the list together?', also: ['review', 'look at', 'go over', 'look over', 'look through', 'run through', 'walk through', 'check'], tip: 'Go over is very close. "Walk me through it": explain it to me step by step.' },
  { id: 'put-off', kind: 'phrasal verb', level: 'B1', tag: 'gerund-infinitive', title: 'put off', meaning: 'To move something to a later date.', example: 'We {put off|postponed} the release until Monday.', also: ['postponed', 'pushed back', 'delayed', 'deferred'], tip: 'With a verb: put off + -ing.' },
  { id: 'carry-out', kind: 'phrasal verb', level: 'B2', title: 'carry out', meaning: 'To do a planned task.', example: 'We {carried out|did, formal} a full security audit.', also: ['did', 'conducted', 'performed', 'ran', 'completed'], tip: 'More formal than "do": good for reports and CVs.' },
  { id: 'phase-out', kind: 'phrasal verb', level: 'B2', title: 'phase out', meaning: 'To stop using something little by little.', example: 'We\'re {phasing out|slowly stopping} the old API.', also: ['slowly stopping', 'gradually removing', 'retiring', 'sunsetting', 'deprecating'], tip: 'The opposite is "phase in".' },
  { id: 'fall-back-on', kind: 'phrasal verb', level: 'B2', title: 'fall back on', meaning: 'To use something when the first choice fails.', example: 'If the cache is down, we {fall back on|use instead} the database.', also: ['fall back to', 'switch to', 'use', 'rely on'], tip: 'Noun in one word: a fallback.' },
  { id: 'back-up', kind: 'phrasal verb', level: 'B2', title: 'back up', meaning: 'To copy data for safety, or to support what someone says.', example: 'Can you {back that up|support that} with numbers?', also: ['support that', 'back it up', 'back this up', 'support it'], tip: 'Verb in two words, noun in one: a backup.' },
  { id: 'narrow-down', kind: 'phrasal verb', level: 'B2', title: 'narrow down', meaning: 'To reduce the number of possibilities.', example: 'We {narrowed it down|reduced the options} to two possible causes.', also: ['got it down', 'cut it down', 'reduced it'], tip: 'Perfect for telling how you found a bug.' },
  { id: 'weigh-in', kind: 'phrasal verb', level: 'C1', title: 'weigh in', meaning: 'To give your opinion in a discussion.', example: 'Could someone from security {weigh in|give an opinion} on this?', also: ['give an opinion', 'give their opinion', 'comment', 'chime in', 'give feedback'], tip: 'Weigh in on + the subject.' },

  // Constructions
  { id: 'agree', kind: 'construction', level: 'A2', title: 'I agree', meaning: 'Agree is already a verb: no "am".', example: 'I agree with you, but I {don\'t agree|negative of agree} with the deadline.', also: ['disagree'], tip: 'Not "I am agree".' },
  { id: 'uncountable', kind: 'construction', level: 'A2', tag: 'uncountable-nouns', title: 'some information, some feedback', meaning: 'Information, feedback, advice, work, code: never an -s, never "a".', example: 'Thanks for the {feedback|comments, opinions}, it was useful.', also: ['input', 'advice', 'help'], tip: 'To count them: "a piece of advice".' },
  { id: 'modal-bare', kind: 'construction', level: 'A2', tag: 'modal-verbs', title: 'you should check', meaning: 'After can, should, must, might: the verb without to.', example: 'You {should check|should / check} the logs first.', also: ['ought to check'], tip: 'Not "you should to check".' },
  { id: 'no-the', kind: 'construction', level: 'A2', tag: 'articles', title: 'I like music', meaning: 'No the when you speak in general.', example: '{Developers|developers, in general} love coffee.', also: ['devs', 'programmers', 'software developers'], tip: '"The developers love coffee": those developers, not all of them.' },
  { id: 'indirect-question', kind: 'construction', level: 'B1', tag: 'question-order', title: 'I don\'t know what it means', meaning: 'In an indirect question, the subject goes back before the verb.', example: 'Can you tell me where {the config is|is / the config}?', tip: 'Not "where is the config" after "can you tell me".' },
  { id: 'explain-to-me', kind: 'construction', level: 'B1', tag: 'prepositions', title: 'explain it to me', meaning: 'Explain + the thing + to + the person.', example: 'Could you explain this error {to me|me}?', tip: 'Not "explain me this error".' },
  { id: 'forward-to', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'look forward to + -ing', meaning: 'To be happy about something to come. Here to is a preposition, so -ing.', example: 'I look forward to {hearing|hear} from you.', tip: 'The ideal end for an application email.' },
  { id: 'the-more', kind: 'construction', level: 'B1', tag: 'comparatives', title: 'the more..., the more...', meaning: 'Two things change together: the + comparative, twice.', example: 'The simpler it is, {the faster|fast, comparative} it ships.', also: ['the quicker'], tip: 'The is required both times.' },
  { id: 'would-you-mind', kind: 'construction', level: 'B2', tag: 'gerund-infinitive', title: 'Would you mind + -ing?', meaning: 'A very polite way to ask for something.', example: 'Would you mind {reviewing|review} my PR?', tip: 'To accept, say "Not at all": the question asks whether it bothers you.' },
  { id: 'suggest', kind: 'construction', level: 'B2', tag: 'gerund-infinitive', title: 'I suggest using...', meaning: 'Suggest takes -ing or "that", never "to".', example: 'I suggest {splitting|split} this into two PRs.', also: ['we split', 'that we split', 'you split', 'that you split'], tip: 'Not "I suggest you to split".' },
  { id: 'have-done', kind: 'construction', level: 'B2', title: 'have something done', meaning: 'Someone else does it for you: have + object + participle.', example: 'We {had the app audited|someone did it for us} last year.', also: ['got the app audited'], tip: 'Compare: "We audited the app" means you did it yourselves.' },
  { id: 'not-only', kind: 'construction', level: 'C1', title: 'Not only did it fail...', meaning: 'After "not only" at the start, the word order is that of a question.', example: 'Not only {did it fail|it failed}, it also deleted the logs.', tip: 'Emphatic: use it once, not in every paragraph.' },
  { id: 'there-is', kind: 'construction', level: 'A2', title: 'there is, there are', meaning: 'To say that something exists: is for one, are for several.', example: 'There {are|is / are} three open issues.', tip: 'For time, use ago: "two days ago", not "there is two days".' },
  { id: 'have-to', kind: 'construction', level: 'A2', tag: 'modal-verbs', title: 'you don\'t have to', meaning: 'Don\'t have to: not required. Mustn\'t: forbidden.', example: 'You {don\'t have to|not required to} test it, it\'s optional.', also: ['don\'t need to', 'needn\'t', 'aren\'t required to'], tip: 'Must and have to are close, their negatives are not.' },
  { id: 'much-many', kind: 'construction', level: 'A2', tag: 'uncountable-nouns', title: 'much, many, a lot of', meaning: 'Many + what you can count, much + what you can\'t.', example: 'How {many|much / many} users do we have?', tip: 'In a positive sentence, "a lot of" works everywhere.' },
  { id: 'better-than', kind: 'construction', level: 'A2', tag: 'comparatives', title: 'faster than, more useful than', meaning: 'Short word: -er. Long word: more. Then than.', example: 'This version is {faster than|fast, comparative} the old one.', also: ['quicker than'], tip: 'Good, better, the best. Bad, worse, the worst.' },
  { id: 'adjective-order', kind: 'construction', level: 'A2', title: 'a big problem', meaning: 'The adjective goes before the noun and never takes an -s.', example: 'We have two {different versions|versions / different}.', tip: 'Not "two differents versions".' },
  { id: 'depend-on', kind: 'construction', level: 'A2', tag: 'prepositions', title: 'it depends on', meaning: 'Depend takes on, never "of".', example: 'It depends {on|preposition} the size of the team.', also: ['upon'], tip: 'Same trap: interested in, good at, responsible for.' },
  { id: 'a-an-job', kind: 'construction', level: 'A2', tag: 'articles', title: 'I\'m a developer', meaning: 'A job always takes a or an.', example: 'I\'m {a|article} backend developer.', tip: 'An before a vowel sound: an engineer, an API, but a user.' },
  { id: 'question-do', kind: 'construction', level: 'A2', tag: 'question-order', title: 'Do you use Docker?', meaning: 'A question in the present: do / does + subject + verb.', example: 'What {does this function|do / this function} do?', tip: 'With be, swap the order: "Is it ready?"' },
  { id: 'allow-to', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'allow someone to do', meaning: 'Allow + person + to + verb.', example: 'This tool allows you {to search|search} faster.', tip: 'Not "allows to search": say who. With let, no to: "lets you search".' },
  { id: 'used-to-ing', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'I\'m used to + -ing', meaning: 'Something feels normal to you: be used to + -ing.', example: 'I\'m used to {working|work} remotely.', tip: 'Without be, it is a past habit: "I used to work remotely".' },
  { id: 'would-like', kind: 'construction', level: 'B1', tag: 'modal-verbs', title: 'I\'d like to', meaning: 'A polite request: would like to + verb.', example: 'I\'d like {to ask|ask} you a question.', tip: '"I want" can sound rude in an email.' },
  { id: 'might', kind: 'construction', level: 'B1', tag: 'modal-verbs', title: 'it might be the cache', meaning: 'A possibility: might + verb, without to.', example: 'It {might be|is, perhaps} a network issue.', also: ['may be', 'could be'], tip: '"Maybe" goes at the start; "may be" is a verb.' },
  { id: 'so-such', kind: 'construction', level: 'B1', title: 'so slow, such a slow query', meaning: 'So + adjective. Such (a) + adjective + noun.', example: 'It was {such|so / such} a good idea.', tip: 'Not "a so good idea".' },
  { id: 'as-as', kind: 'construction', level: 'B1', tag: 'comparatives', title: 'as fast as', meaning: 'The same level: as... as.', example: 'It\'s not as simple {as|comparison} it looks.', tip: '"As soon as possible" follows the same rule.' },
  { id: 'instead-of', kind: 'construction', level: 'B1', tag: 'gerund-infinitive', title: 'instead of + -ing', meaning: 'After a preposition, the verb takes -ing.', example: 'Use a map instead of {looping|loop} over the list.', tip: 'The same after before, after, without, by.' },
  { id: 'in-on-at', kind: 'construction', level: 'B1', tag: 'prepositions', title: 'in May, on Monday, at 9', meaning: 'In + month or year, on + day, at + time.', example: 'The call is {on|in / on / at} Tuesday.', tip: 'Places: in Vietnam, on the server, at work.' },
  { id: 'wish', kind: 'construction', level: 'B2', tag: 'conditionals', title: 'I wish I knew', meaning: 'A regret about now takes the past; a regret about the past takes had done.', example: 'I wish I {had|have} more time for tests.', tip: '"I hope" is for what is still possible.' },
  { id: 'must-have', kind: 'construction', level: 'B2', tag: 'modal-verbs', title: 'it must have crashed', meaning: 'Guessing about the past: must / might / can\'t have + participle.', example: 'Someone {must have changed|surely changed} the config.', also: ['must have modified', 'must have edited'], tip: 'The opposite is "can\'t have", not "mustn\'t have".' },
  { id: 'despite', kind: 'construction', level: 'B2', tag: 'gerund-infinitive', title: 'despite + noun or -ing', meaning: 'Despite takes a noun or -ing; although takes a full sentence.', example: '{Despite|although / despite} the delay, we shipped on time.', also: ['in spite of'], tip: 'Never "despite of", but "in spite of".' },
  { id: 'prevent-from', kind: 'construction', level: 'B2', tag: 'prepositions', title: 'prevent something from + -ing', meaning: 'To stop something from happening.', example: 'The lock prevents two jobs {from running|run} at once.', also: ['running'], tip: 'Also: "keep it from crashing", "stop it from crashing".' },
  { id: 'cleft', kind: 'construction', level: 'C1', title: 'What we need is...', meaning: 'Puts the stress on one part of the sentence.', example: '{What we need|we need} is a better test suite.', tip: 'Also: "It was the cache that caused it."' },
  { id: 'had-i-known', kind: 'construction', level: 'C1', tag: 'conditionals', title: 'Had I known...', meaning: 'A formal "if I had known": drop "if" and invert.', example: '{Had we tested|if we had tested} it, we would have seen it.', tip: 'Also: "Should you need anything, let me know."' },

  // Expressions
  { id: 'makes-sense', kind: 'expression', level: 'A2', title: 'That makes sense', meaning: 'It is logical, I understand.', example: 'That {makes sense|is logical}, let\'s do it.', also: ['is logical', 'sounds logical'], tip: 'Make sense, not "have sense".' },
  { id: 'actually', kind: 'expression', level: 'B1', tag: 'false-friends', title: 'actually ≠ currently', meaning: 'Actually: in fact. Currently: now, at the moment.', example: 'I\'m {currently|now, at the moment} living in Vietnam.', also: ['now', 'presently'], tip: 'Same trap: eventually = in the end, not possibly.' },
  { id: 'on-the-same-page', kind: 'expression', level: 'B1', title: 'on the same page', meaning: 'To agree, or to understand something the same way.', example: 'Just to make sure we\'re {on the same page|in agreement}...', also: ['in agreement', 'aligned', 'in sync'], tip: 'Ideal before you rephrase a request.' },
  { id: 'bear-with-me', kind: 'expression', level: 'B2', title: 'Bear with me', meaning: 'Please be patient for a moment.', example: '{Bear with me|be patient} while I share my screen.', also: ['be patient', 'hang on', 'hold on', 'one moment'], tip: 'Great in calls and interviews when you need a few seconds.' },
  { id: 'rule-of-thumb', kind: 'expression', level: 'B2', title: 'as a rule of thumb', meaning: 'A simple rule that works most of the time.', example: 'As a {rule of thumb|general rule}, one change per commit.', also: ['general rule'], tip: 'It tells people there are exceptions, so you sound less absolute.' },
  { id: 'low-hanging-fruit', kind: 'expression', level: 'C1', title: 'low-hanging fruit', meaning: 'The easy improvements you can get first.', example: 'Caching is the {low-hanging fruit|easy win} here.', also: ['easy win', 'quick win'], tip: 'Fruit stays singular. Very common in meetings, so do not overuse it.' },
  { id: 'devils-advocate', kind: 'expression', level: 'C1', title: 'play devil\'s advocate', meaning: 'To argue against an idea in order to test it.', example: 'Let me {play devil\'s advocate|argue the other side}: do we need this at all?', also: ['argue the other side'], tip: 'A friendly way to disagree in a design review.' },
  { id: 'no-worries', kind: 'expression', level: 'A2', title: 'No worries', meaning: 'It\'s not a problem.', example: '{No worries|it\'s no problem}, take your time.', also: ['it\'s no problem', 'no problem', 'not a problem', 'don\'t worry'], tip: 'Answers "sorry" as well as "thanks".' },
  { id: 'let-me-know', kind: 'expression', level: 'A2', title: 'Let me know', meaning: 'Tell me, keep me informed.', example: '{Let me know|tell me} if you need anything.', also: ['tell me', 'ping me'], tip: 'No to after let: "let me to know" is wrong.' },
  { id: 'make-do', kind: 'expression', level: 'A2', tag: 'word-choice', title: 'make a mistake, do a test', meaning: 'Make: create, produce. Do: a task, an activity.', example: 'I {made|do / make, in the past} a mistake in the config.', tip: 'Make a decision, make a change; do the work, do your best.' },
  { id: 'as-far-as-i-know', kind: 'expression', level: 'B1', title: 'as far as I know', meaning: 'From what I know, but I may be wrong.', example: '{As far as I know|from what I know}, nobody uses this endpoint.', also: ['from what I know', 'to my knowledge', 'to the best of my knowledge', 'AFAIK'], tip: 'In a chat: AFAIK.' },
  { id: 'it-turns-out', kind: 'expression', level: 'B1', title: 'it turns out', meaning: 'We discovered that, often as a surprise.', example: '{It turns out|we discovered that} the disk was full.', also: ['we discovered that', 'turns out', 'it turned out', 'it turns out that', 'it turned out that', 'we found out that'], tip: 'Very natural when you tell the story of a bug.' },
  { id: 'say-tell', kind: 'expression', level: 'B1', tag: 'word-choice', title: 'say something, tell someone', meaning: 'Tell + person. Say + the words.', example: 'She {told|say / tell, in the past} me it was ready.', tip: 'Not "she said me".' },
  { id: 'assist-attend', kind: 'expression', level: 'B1', tag: 'false-friends', title: 'attend a meeting', meaning: 'Attend: be present at a meeting. Assist: help.', example: 'I can\'t {attend|be present at} the meeting tomorrow.', also: ['be present at', 'be at', 'go to', 'come to', 'join', 'make', 'make it to'], tip: 'Other traps: a library lends books, sensible means reasonable.' },
  { id: 'experience', kind: 'expression', level: 'B1', tag: 'word-choice', title: 'experience / an experiment', meaning: 'Experience: what you have lived and learned. Experiment: a test.', example: 'Let\'s run an {experiment|a test} with 5% of users.', also: ['A/B test'], tip: '"Five years of experience": no -s.' },
  { id: 'keep-in-mind', kind: 'expression', level: 'B1', title: 'keep in mind', meaning: 'Not to forget, to remember.', example: '{Keep in mind|remember} that this API is slow.', also: ['remember', 'bear in mind', 'note'], tip: 'Bear in mind is a little more formal.' },
  { id: 'off-the-top', kind: 'expression', level: 'B2', title: 'off the top of my head', meaning: 'From memory, without checking.', example: '{Off the top of my head|without checking}, I\'d say 200 users.', also: ['without checking', 'at a guess'], tip: 'Useful in interviews: it shows the number is a guess.' },
  { id: 'on-top-of', kind: 'expression', level: 'B2', title: 'be on top of it', meaning: 'To have the situation under control.', example: 'Don\'t worry, I\'m {on top of it|in control}.', also: ['in control', 'on it'], tip: '"On top of that" is different: it means "in addition".' },
  { id: 'ballpark', kind: 'expression', level: 'B2', title: 'a ballpark figure', meaning: 'A rough estimate.', example: 'Can you give me a {ballpark|rough} figure?', also: ['rough'], tip: 'Said a lot when talking about salary, budget or deadlines.' },
  { id: 'trade-off', kind: 'expression', level: 'B2', tag: 'word-choice', title: 'a trade-off', meaning: 'You gain one thing and lose another.', example: 'It\'s a {trade-off|gain and loss} between speed and memory.', also: ['tradeoff'], tip: 'The key word of any system design interview. A "compromise" is between people.' },
  { id: 'touch-base', kind: 'expression', level: 'C1', title: 'touch base', meaning: 'To talk briefly to check how things are going.', example: 'Let\'s {touch base|talk briefly} next week.', also: ['talk briefly', 'talk', 'catch up', 'check in', 'sync', 'sync up'], tip: 'Office talk: fine in a mail, a bit heavy among friends.' },
  { id: 'elephant', kind: 'expression', level: 'C1', title: 'the elephant in the room', meaning: 'An obvious problem nobody mentions.', example: 'Let\'s talk about the {elephant in the room|obvious problem}: we have no backups.', also: ['obvious problem'], tip: '"Address the elephant in the room" is the usual verb.' },
]

export const MODES = ['mix', 'lesson', 'quiz'] as const
export type Mode = (typeof MODES)[number]

export type Cloze = { before: string; answer: string; hint: string; after: string }

export function cloze(example: string): Cloze {
  const [, before = '', answer = '', hint = '', after = ''] = /^(.*)\{(.+)\|(.+)\}(.*)$/.exec(example) ?? []
  return { before, answer, hint, after }
}

// Forgives case, spacing, hyphens, end punctuation and contractions: "do not agree" is "don't agree".
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/-/g, ' ')
    .replace(/n't\b/g, ' not')
    .replace(/'ll\b/g, ' will')
    .replace(/'ve\b/g, ' have')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/[.,!?…]+\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim()

export const isExact = (typed: string, lesson: Lesson): boolean => plain(typed) === plain(cloze(lesson.example).answer)

// Copying the hint is not an answer, even when it means the same.
export function isRight(typed: string, lesson: Lesson): boolean {
  const said = plain(typed)
  return isExact(typed, lesson) || (said !== plain(cloze(lesson.example).hint) && (lesson.also ?? []).some(other => plain(other) === said))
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
export function pick(learner: Learner, learned: string[], seen: string[], random = Math.random, all = lessons): Lesson | null {
  const left = all.filter(l => !learned.includes(l.id))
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
