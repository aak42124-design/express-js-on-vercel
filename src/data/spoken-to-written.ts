// Curated spoken-to-written French conversion pairs for the WrittenExercise section.
// Each pair shows how fluent speakers say it in conversation vs. how it should be written formally.

export interface ConversionPair {
  spoken: string;
  written: string;
  alternates?: string[];
  explanation: string;
}

// ────────────────────── A1 — Basic negation & contractions ──────────────────────

export const A1_CONVERSIONS: ConversionPair[] = [
  // ── Dropped "ne" in negation (most common spoken pattern) ──
  {
    spoken: "Je sais pas.",
    written: "Je ne sais pas.",
    explanation: "In speech, 'ne' is almost always dropped. In formal writing, both 'ne' and 'pas' are required.",
  },
  {
    spoken: "J'suis pas d'accord.",
    written: "Je ne suis pas d'accord.",
    explanation: "Spoken French contracts 'je suis' to 'j'suis' and drops 'ne'. Both must be restored in writing.",
  },
  {
    spoken: "C'est pas grave.",
    written: "Ce n'est pas grave.",
    explanation: "'C'est' is the spoken contraction of 'ce n'est'. In writing, the full negation 'ne' must appear.",
  },
  {
    spoken: "J'ai pas de temps.",
    written: "Je n'ai pas de temps.",
    explanation: "The dropped 'ne' and contracted 'je' are both informal. Written French requires the full form.",
  },
  {
    spoken: "Y a pas de problème.",
    written: "Il n'y a pas de problème.",
    explanation: "'Y a' is the spoken form of 'il y a'. In writing, the subject 'il' must appear and 'ne' must be included.",
  },
  {
    spoken: "Ça va pas.",
    written: "Ça ne va pas.",
    explanation: "Even in short expressions, formal writing requires 'ne' before the verb in negation.",
  },
  {
    spoken: "Je connais pas.",
    written: "Je ne connais pas.",
    explanation: "Dropping 'ne' is universal in speech but incorrect in any formal text, email, or document.",
  },
  {
    spoken: "On est pas sûrs.",
    written: "Nous ne sommes pas sûrs.",
    explanation: "'On' replaces 'nous' in speech. In formal writing, 'nous' is preferred and 'ne' must be present.",
  },
  {
    spoken: "J'aime pas ça.",
    written: "Je n'aime pas cela.",
    explanation: "Written French prefers 'cela' over 'ça' and requires 'ne' for proper negation.",
  },
  {
    spoken: "C'est pas possible.",
    written: "Ce n'est pas possible.",
    explanation: "The contraction 'c'est' for 'ce n'est' is standard in speech but incomplete in writing.",
  },
  // ── Common spoken contractions ──
  {
    spoken: "J'vais au magasin.",
    written: "Je vais au magasin.",
    explanation: "Spoken French often drops the 'e' in 'je' before consonants. In writing, 'je' is always完整.",
  },
  {
    spoken: "T'es où ?",
    written: "Où es-tu ?",
    explanation: "Spoken: 't'es' = 'tu es'. Written French uses inverted question form or 'est-ce que'.",
  },
  {
    spoken: "Qu'est-ce que tu fais ?",
    written: "Que fais-tu ?",
    explanation: "'Qu'est-ce que' is the standard spoken question form. Written French often uses inversion.",
  },
  {
    spoken: "J'pense que oui.",
    written: "Je pense que oui.",
    explanation: "The contracted 'j'pense' is casual. Written French always spells out 'je' completely.",
  },
  {
    spoken: "C'est comment ?",
    written: "Comment est-ce ?",
    explanation: "Spoken questions use statement word order. Written French uses inversion or 'est-ce que/ comment'.",
  },
  {
    spoken: "Il est où ton frère ?",
    written: "Où est ton frère ?",
    explanation: "Spoken French places the question word after the subject. Written French puts it at the beginning.",
  },
  {
    spoken: "T'as vu ça ?",
    written: "As-tu vu cela ?",
    explanation: "'T'as' = 'tu as'. In writing, the subject and verb are not contracted, and 'cela' replaces 'ça'.",
  },
  {
    spoken: "Je veux qu'tu viennes.",
    written: "Je veux que tu viennes.",
    explanation: "The contraction 'qu'tu' is spoken only. Written French spells out 'que tu' fully.",
  },
  {
    spoken: "On y va.",
    written: "Allons-y.",
    explanation: "'On y va' is the spoken imperative. Written French uses the formal imperative 'allons-y'.",
  },
  {
    spoken: "Ça m'est égal.",
    written: "Cela m'est égal.",
    explanation: "'Ça' is the spoken form of 'cela'. In formal writing, 'cela' is preferred.",
  },
];

// ────────────────────── A2 — More negation patterns & spoken vocabulary ──────────────────────

export const A2_CONVERSIONS: ConversionPair[] = [
  // ── Extended negation patterns ──
  {
    spoken: "J'ai rien fait.",
    written: "Je n'ai rien fait.",
    explanation: "Spoken French drops 'ne' and often omits the subject. Written French requires both.",
  },
  {
    spoken: "J'en veux pas.",
    written: "Je n'en veux pas.",
    explanation: "Even with pronouns like 'en', the 'ne' must appear in written negation.",
  },
  {
    spoken: "Il m'a rien dit.",
    written: "Il ne m'a rien dit.",
    explanation: "Double pronoun negation still requires 'ne' in writing, even though it's always skipped in speech.",
  },
  {
    spoken: "On va pas rester ici.",
    written: "Nous ne allons pas rester ici.",
    explanation: "'On' → 'nous' and the dropped 'ne' must both be corrected for formal writing.",
  },
  {
    spoken: "J'y vais pas.",
    written: "Je n'y vais pas.",
    explanation: "The negation 'ne' must precede the verb even when a pronoun like 'y' is present.",
  },
  {
    spoken: "C'est pas la peine.",
    written: "Ce n'est pas la peine.",
    explanation: "Common expression where the spoken 'c'est' must become 'ce n'est' in writing.",
  },
  // ── Informal vocabulary → formal ──
  {
    spoken: "C'est mega bien.",
    written: "C'est excellent.",
    explanation: "'Mega' as an intensifier is very informal. Written French uses 'excellent' or 'formidable'.",
  },
  {
    spoken: "J'suis crevé.",
    written: "Je suis épuisé.",
    explanation: "'Crevé' (exhausted) is slang. 'Épuisé' is the correct formal equivalent.",
  },
  {
    spoken: "C'est nul.",
    written: "C'est mauvais.",
    explanation: "'Nul' (rubbish) is very informal. 'Mauvais' is the standard written term.",
  },
  {
    spoken: "Il est chelou.",
    written: "Il est bizarre.",
    explanation: "'Chelou' (weird) is verlan/slang. 'Bizarre' is the formal equivalent.",
  },
  {
    spoken: "Je suis claqué.",
    written: "Je suis fatigué.",
    explanation: "'Claqué' (exhausted) is slang. 'Fatigué' or 'épuisé' are formal alternatives.",
  },
  {
    spoken: "C'est sympa.",
    written: "C'est agréable.",
    explanation: "'Sympa' (short for sympathique) is informal. 'Agréable' or 'agréable' are formal.",
  },
  // ── Spoken question forms ──
  {
    spoken: "Tu viens quand ?",
    written: "Quand viens-tu ?",
    explanation: "Spoken questions put the question word at the end. Written French uses inversion.",
  },
  {
    spoken: "Il fait quoi, ton père ?",
    written: "Que fait votre père ?",
    explanation: "Spoken French uses 'quoi' and the informal 'ton'. Written French uses 'que' and 'votre'.",
  },
  {
    spoken: "Vous avez combien ?",
    written: "Combien avez-vous ?",
    explanation: "The spoken post-verbal 'combien' must move to the front with inversion in writing.",
  },
  {
    spoken: "C'est pour qui ?",
    written: "Pour qui est-ce ?",
    explanation: "Spoken question word order differs from written. Inversion or 'est-ce que' is required.",
  },
  {
    spoken: "Elle part à quelle heure ?",
    written: "À quelle heure part-elle ?",
    explanation: "Spoken French places the question phrase after the verb. Written French front-ends it with inversion.",
  },
  {
    spoken: "On mange quoi ce soir ?",
    written: "Que mange-t-on ce soir ?",
    explanation: "'On' in speech is informal. Written French uses 'on' with inversion or 'nous' with inversion.",
  },
  // ── Other common spoken patterns ──
  {
    spoken: "Je suis allé(e) au ciné.",
    written: "Je suis allé(e) au cinéma.",
    explanation: "'Ciné' is the spoken abbreviation. Written French uses the full word 'cinéma'.",
  },
  {
    spoken: "Il est où, le resto ?",
    written: "Où se trouve le restaurant ?",
    explanation: "Spoken word order and abbreviation 'resto' must be corrected to formal structure.",
  },
];

// ────────────────────── B1 — Complex spoken patterns ──────────────────────

export const B1_CONVERSIONS: ConversionPair[] = [
  // ── Complex negation & negation with pronouns ──
  {
    spoken: "J'en sais rien.",
    written: "Je n'en sais rien.",
    explanation: "Even with 'en', the negation 'ne' must be written. Spoken French drops it universally.",
  },
  {
    spoken: "Y'en a pas.",
    written: "Il n'y en a pas.",
    explanation: "Triple contraction in speech: 'il n'y en a' → 'y'en a'. Writing requires the full form.",
  },
  {
    spoken: "J'le fais pas.",
    written: "Je ne le fais pas.",
    explanation: "Object pronouns in negation: spoken drops both 'ne' and contracts 'je le'. Writing restores both.",
  },
  {
    spoken: "Tu t'en souviens pas ?",
    written: "Tu ne t'en souviens pas ?",
    explanation: "Reflexive pronouns in negation still need 'ne' in writing, even though it's never spoken.",
  },
  {
    spoken: "On s'est pas vus.",
    written: "Nous ne nous sommes pas vus.",
    explanation: "'On s'est' is the spoken form. Written French uses 'nous nous sommes' with 'ne'.",
  },
  {
    spoken: "Ça sert à rien.",
    written: "Cela ne sert à rien.",
    explanation: "Common expression where 'ça' → 'cela' and 'ne' must be inserted for writing.",
  },
  // ── Spoken contractions with "que/qu'" ──
  {
    spoken: "C'est pas qu'j'veux pas.",
    written: "Ce n'est pas que je ne veux pas.",
    explanation: "Double negation with 'que': spoken contracts everything. Written requires full forms.",
  },
  {
    spoken: "Je pense qu'c'est bien.",
    written: "Je pense que c'est bien.",
    explanation: "'Qu'c'est' is the spoken contraction of 'que c'est'. Always spell out 'que' in writing.",
  },
  {
    spoken: "Il dit qu'il vient pas.",
    written: "Il dit qu'il ne vient pas.",
    explanation: "After 'que', the 'ne' is still required in writing even though it's dropped in speech.",
  },
  {
    spoken: "J'crois qu'oui.",
    written: "Je crois que oui.",
    explanation: "Spoken contraction 'qu'oui' must become 'que oui' in formal writing.",
  },
  // ── Informal vocabulary & expressions ──
  {
    spoken: "C'est ouf !",
    written: "C'est fou !",
    explanation: "'Ouf' is verlan (reversed slang) for 'fou'. Never appropriate in written French.",
  },
  {
    spoken: "J'suis trop naze.",
    written: "Je suis vraiment mauvais.",
    explanation: "'Trop' as intensifier and 'naze' ( rubbish) are very informal. Use 'vraiment' and 'mauvais'.",
  },
  {
    spoken: "C'est grave bien.",
    written: "C'est vraiment bien.",
    explanation: "'Grave' as an intensifier is spoken only. 'Vraiment' is the formal equivalent.",
  },
  {
    spoken: "Il est vénère.",
    written: "Il est en colère.",
    explanation: "'Vénère' (angry) is slang. 'En colère' or 'irrité' are formal alternatives.",
  },
  {
    spoken: "Je suis pas cap.",
    written: "Je ne suis pas capable.",
    explanation: "'Pas cap' is the spoken shortening of 'pas capable'. Written French uses the full adjective.",
  },
  {
    spoken: "C'est relou.",
    written: "C'est pénible.",
    explanation: "'Relou' is verlan for 'lour' (annoying). 'Pénible' is the formal equivalent.",
  },
  // ── Spoken "en fait", "du coup", "quand même" misuse ──
  {
    spoken: "En fait, je sais pas.",
    written: "En réalité, je ne sais pas.",
    explanation: "'En fait' is overused in speech as a filler. In writing, 'en réalité' or 'en fait' should be used purposefully.",
  },
  {
    spoken: "Du coup, j'y vais.",
    written: "Par conséquent, j'y vais.",
    explanation: "'Du coup' is extremely common in speech but considered informal. 'Par conséquent' or 'donc' are formal.",
  },
  {
    spoken: "Quand même, c'est pas mal.",
    written: "C'est tout de même pas mal.",
    explanation: "'Quand même' at the start is a spoken filler. In writing, place 'tout de même' after the verb.",
  },
  {
    spoken: "N'importe quoi.",
    written: "C'est absurde.",
    explanation: "'N'importe quoi' as an exclamation is very informal. 'C'est absurde' is the formal expression.",
  },
];

// ────────────────────── B2 — Advanced spoken patterns & register ──────────────────────

export const B2_CONVERSIONS: ConversionPair[] = [
  // ── Complex spoken structures ──
  {
    spoken: "J'vais pas te mentir.",
    written: "Je ne vais pas te mentir.",
    explanation: "Spoken: contracted 'je' and dropped 'ne'. Written: both must be完整. 'Vous' may replace 'te' in formal contexts.",
  },
  {
    spoken: "C'est pas que j'pose pas, hein.",
    written: "Ce n'est pas que je ne pose pas.",
    explanation: "Double negation in subordinate clause: spoken drops both 'ne's and contracts subjects. Writing requires all.",
  },
  {
    spoken: "Y'a rien à foutre.",
    written: "Il n'y a rien à faire.",
    explanation: "'Foutre' (vulgar for 'faire') must be replaced with 'faire' in any written context.",
  },
  {
    spoken: "J'lui ai rien dit de toute façon.",
    written: "Je ne lui ai rien dit de toute façon.",
    explanation: "Spoken drops 'ne' and contracts 'je'. In writing, both the negation and subject must be完整.",
  },
  {
    spoken: "On s'en fout.",
    written: "Nous nous en fichons.",
    explanation: "'Se foutre' is vulgar slang. 'Se ficher' is the polite written equivalent.",
  },
  {
    spoken: "Ça me soûle.",
    written: "Cela m'ennuie.",
    explanation: "'Soûler' (to annoy) is slang. 'Ennuyer' is the correct formal verb.",
  },
  // ── Register: tu → vous, informal → formal ──
  {
    spoken: "T'as intérêt à venir.",
    written: "Tu as intérêt à venir.",
    explanation: "Spoken contracts 'tu as' → 't'as'. In writing, especially formal, spell out the subject.",
  },
  {
    spoken: "Dis-donc, tu fais quoi là ?",
    written: "Dis-moi, que faites-vous ?",
    explanation: "'Dis-donc' is informal. 'Dis-moi' or another transition is more appropriate. 'Faisquoi' → 'faites-vous'.",
  },
  {
    spoken: "Vas-y, fais gaffe !",
    written: "Allez, faites attention !",
    explanation: "'Vas-y' is the spoken imperative. 'Allez' or another transition is formal. 'Gaffe' → 'attention'.",
  },
  {
    spoken: "Allez, on se casse.",
    written: "Allons-nous-en.",
    explanation: "'Se casser' (to leave) is slang. 'S'en aller' with formal imperative is the written form.",
  },
  // ── Advanced spoken filler words ──
  {
    spoken: "En gros, c'est comme ça.",
    written: "En résumé, c'est ainsi.",
    explanation: "'En gros' (basically) is spoken filler. 'En résumé' or 'en somme' are formal. 'Comme ça' → 'ainsi'.",
  },
  {
    spoken: "Genre, il a dit ça ?",
    written: "Il a dit cela ?",
    explanation: "'Genre' as a filler/hedge has no written equivalent. Remove it and use proper question form.",
  },
  {
    spoken: "Du coup, en fait, on sait pas.",
    written: "Par conséquent, en réalité, nous ne savons pas.",
    explanation: "Stacking spoken fillers ('du coup', 'en fait') is common speech. Writing should use one or none.",
  },
  {
    spoken: "C'est pas faux.",
    written: "Ce n'est pas faux.",
    explanation: "Litotes using 'pas' instead of 'ne...pas' is spoken. Written negation requires 'ne'.",
  },
  // ── Other advanced patterns ──
  {
    spoken: "J'aurais pu venir, hein.",
    written: "J'aurais pu venir.",
    explanation: "'Hein' is a spoken tag question with no written equivalent. Remove it in formal writing.",
  },
  {
    spoken: "C'est clair que oui.",
    written: "Bien sûr que oui.",
    explanation: "'C'est clair que' is spoken emphasis. 'Bien sûr que' is the formal equivalent.",
  },
  {
    spoken: "Il paraît que c'est bon, apparemment.",
    written: "Il paraît que c'est bon.",
    explanation: "'Apparemment' at the end is a spoken hedge. In writing, use it once at the beginning or omit it.",
  },
  {
    spoken: "Ça va, ça va.",
    written: "C'est bon, c'est bon.",
    explanation: "Repetition for emphasis is very spoken. Written French uses 'c'est bon' or simply 'oui'.",
  },
  {
    spoken: "T'inquiète.",
    written: "Ne t'inquiète pas.",
    explanation: "'T'inquiète' drops both 'ne' and 'pas'. The full form 'ne t'inquiète pas' is required in writing.",
  },
  {
    spoken: "J'voulais te dire un truc.",
    written: "Je voulais te dire quelque chose.",
    explanation: "'Truc' (thing) is informal. 'Quelque chose' is the formal equivalent. Contracted 'je' must be restored.",
  },
];

export const ALL_CONVERSIONS: Record<string, ConversionPair[]> = {
  A1: A1_CONVERSIONS,
  A2: A2_CONVERSIONS,
  B1: B1_CONVERSIONS,
  B2: B2_CONVERSIONS,
};
