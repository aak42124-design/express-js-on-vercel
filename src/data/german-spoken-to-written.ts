export interface ConversionPair {
  spoken: string;
  written: string;
  alternates?: string[];
  explanation: string;
}

export const A1_DE_CONVERSIONS: ConversionPair[] = [
  {
    spoken: "Hab' ich.",
    written: "Habe ich.",
    explanation: "Final -e of 'habe' is dropped in casual speech."
  },
  {
    spoken: "Ich geh' nach Hause.",
    written: "Ich gehe nach Hause.",
    explanation: "Final -e of 'gehe' is dropped in casual speech."
  },
  {
    spoken: "Is gut.",
    written: "Ist gut.",
    explanation: "Final -t of 'ist' is dropped in casual speech."
  },
  {
    spoken: "Haste das gesehen?",
    written: "Hast du das gesehen?",
    alternates: ["Hast du das gesehen?"],
    explanation: "'Haste' is a contraction of 'hast du' used in spoken German."
  },
  {
    spoken: "Ich brauch' das nicht.",
    written: "Ich brauche das nicht.",
    explanation: "Final -e of 'brauche' is dropped in casual speech."
  },
  {
    spoken: "Komm mal her!",
    written: "Komm mal her!",
    explanation: "This form is already correct; 'her' is an adverb, not a contraction."
  },
  {
    spoken: "Is' nich' wahr?",
    written: "Ist das nicht wahr?",
    alternates: ["Ist es nicht wahr?"],
    explanation: "Final consonants dropped, 'es' reduced to 's' or omitted entirely."
  },
  {
    spoken: "Ich mach' das.",
    written: "Ich mache das.",
    explanation: "Final -e of 'mache' is dropped in casual speech."
  },
  {
    spoken: "Wos is' denn?",
    written: "Was ist denn?",
    alternates: ["Was ist das denn?"],
    explanation: "'Was' becomes 'Wos' in colloquial speech, final -t dropped."
  },
  {
    spoken: "Ich fahr' mit dem Bus.",
    written: "Ich fahre mit dem Bus.",
    explanation: "Final -e of 'fahre' is dropped in casual speech."
  },
  {
    spoken: "Des is' cool.",
    written: "Das ist cool.",
    alternates: ["Das ist cool."],
    explanation: "'Das' reduced to 'Des', final -t of 'ist' dropped."
  },
  {
    spoken: "Da bin ich.",
    written: "Da bin ich.",
    explanation: "Already standard; no change needed in this common phrase."
  },
  {
    spoken: "Gib' mir das mal.",
    written: "Gib mir das mal.",
    explanation: "Already standard; 'gib' has no final -e to drop."
  },
  {
    spoken: "Ich will' heut' nicht.",
    written: "Ich will heute nicht.",
    alternates: ["Ich will heutzutage nicht."],
    explanation: "'Heute' shortened to 'heut'' in speech."
  },
  {
    spoken: "Soll ich das machen?",
    written: "Soll ich das machen?",
    explanation: "Already standard; no contraction in this modal verb construction."
  },
  {
    spoken: "Ich hab' keine Zeit.",
    written: "Ich habe keine Zeit.",
    explanation: "Final -e of 'habe' is dropped in casual speech."
  },
  {
    spoken: "Wo gehst du hin?",
    written: "Wohin gehst du?",
    alternates: ["Wo gehst du hin?"],
    explanation: "In colloquial speech, 'wohin' can be split as 'wo...hin'."
  }
];

export const A2_DE_CONVERSIONS: ConversionPair[] = [
  {
    spoken: "Wir fahr'n morgen.",
    written: "Wir fahren morgen.",
    explanation: "The apostrophe indicates a dropped 'e' in the verb ending."
  },
  {
    spoken: "Ich komm' aus Deutschland.",
    written: "Ich komme aus Deutschland.",
    explanation: "Final -e of 'komme' is dropped in casual speech."
  },
  {
    spoken: "Das mach' ich.",
    written: "Das mache ich.",
    explanation: "Final -e of 'mache' is dropped in casual speech."
  },
  {
    spoken: "Er sagt', er kommt.",
    written: "Er sagt, er kommt.",
    alternates: ["Er sagt, dass er kommt."],
    explanation: "Apostrophe after 'sagt' is unnecessary; also 'dass' may be omitted in speech."
  },
  {
    spoken: "Wir lern' Deutsch.",
    written: "Wir lernen Deutsch.",
    explanation: "Final -en of 'lernen' is shortened to -n' in casual speech."
  },
  {
    spoken: "Ich find' das gut.",
    written: "Ich finde das gut.",
    explanation: "Final -e of 'finde' is dropped in casual speech."
  },
  {
    spoken: "Können wir das machen?",
    written: "Können wir das machen?",
    explanation: "Already standard; no contraction in this question form."
  },
  {
    spoken: "Ich hab' schon gegessen.",
    written: "Ich habe schon gegessen.",
    explanation: "Final -e of 'habe' is dropped in casual speech."
  },
  {
    spoken: "Das ist mir egal.",
    written: "Das ist mir egal.",
    explanation: "Already standard; no change needed in this common expression."
  },
  {
    spoken: "Ich denk', das stimmt.",
    written: "Ich denke, das stimmt.",
    explanation: "Final -e of 'denke' is dropped in casual speech."
  },
  {
    spoken: "Wir geh'n ins Kino.",
    written: "Wir gehen ins Kino.",
    explanation: "Final -en of 'gehen' is shortened to -n' in casual speech."
  },
  {
    spoken: "Ich fühl' mich gut.",
    written: "Ich fühle mich gut.",
    explanation: "Final -e of 'fühle' is dropped in casual speech."
  },
  {
    spoken: "Was machst du heut'?",
    written: "Was machst du heute?",
    explanation: "Final -e of 'heute' is dropped in casual speech."
  },
  {
    spoken: "Das sollte eigentlich anders sein.",
    written: "Das sollte eigentlich anders sein.",
    explanation: "Already standard; no change needed in this sentence."
  },
  {
    spoken: "Ich hab' keine Ahnung.",
    written: "Ich habe keine Ahnung.",
    explanation: "Final -e of 'habe' is dropped in casual speech."
  },
  {
    spoken: "Wir müssen los.",
    written: "Wir müssen los.",
    explanation: "Already standard; 'los' is an adverb, not a contraction."
  },
  {
    spoken: "Ich brauch' Hilfe.",
    written: "Ich brauche Hilfe.",
    explanation: "Final -e of 'brauche' is dropped in casual speech."
  }
];

export const B1_DE_CONVERSIONS: ConversionPair[] = [
  {
    spoken: "Ich hätt' gern einen Kaffee.",
    written: "Ich hätte gern einen Kaffee.",
    explanation: "Final -e of 'hätte' is dropped in casual speech."
  },
  {
    spoken: "Das hätt' ich nicht gedacht.",
    written: "Das hätte ich nicht gedacht.",
    explanation: "Final -e of 'hätte' is dropped in casual speech."
  },
  {
    spoken: "Wir wär'n dann mal los.",
    written: "Wir wären dann mal los.",
    explanation: "Final -en of 'wären' is shortened in casual speech."
  },
  {
    spoken: "Ich mein', das stimmt schon.",
    written: "Ich meine, das stimmt schon.",
    alternates: ["Ich meine schon, das stimmt."],
    explanation: "Final -e of 'meine' dropped; colloquial 'ich mein' for 'ich meine'."
  },
  {
    spoken: "Das soll ja wohl ein Witz sein.",
    written: "Das soll ja wohl ein Witz sein.",
    explanation: "Already standard; emphatic construction with 'ja wohl'."
  },
  {
    spoken: "Ich wüsste nicht, warum.",
    written: "Ich wüsste nicht, warum.",
    explanation: "Already standard; conjunctive II form is correct."
  },
  {
    spoken: "Wir hätten das anders gemacht.",
    written: "Wir hätten das anders gemacht.",
    explanation: "Already standard; conjunctive II past perfect is correct."
  },
  {
    spoken: "Das is' mir zu teuer.",
    written: "Das ist mir zu teuer.",
    explanation: "Final -t of 'ist' dropped in casual speech."
  },
  {
    spoken: "Ich kenn' den Typen.",
    written: "Ich kenne den Typen.",
    explanation: "Final -e of 'kenne' is dropped in casual speech."
  },
  {
    spoken: "Wir seh'n uns morgen.",
    written: "Wir sehen uns morgen.",
    explanation: "Final -en of 'sehen' is shortened in casual speech."
  },
  {
    spoken: "Er hat's versprochen.",
    written: "Er hat es versprochen.",
    alternates: ["Er hat's versprochen."],
    explanation: "'es' reduced to 's' and attached with apostrophe; both forms accepted."
  },
  {
    spoken: "Ich steh' auf frühes Aufstehen.",
    written: "Ich stehe auf frühes Aufstehen.",
    explanation: "Final -e of 'stehe' is dropped in casual speech."
  },
  {
    spoken: "Das kommt mir bekannt vor.",
    written: "Das kommt mir bekannt vor.",
    explanation: "Already standard; separable verb 'vorkommen' is correctly split."
  },
  {
    spoken: "Ich hab' nix dagegen.",
    written: "Ich habe nichts dagegen.",
    alternates: ["Ich habe nichts dagegen."],
    explanation: "'Nichts' shortened to 'nix' in colloquial speech."
  },
  {
    spoken: "Das wär' ja schrecklich.",
    written: "Das wäre ja schrecklich.",
    explanation: "Final -e of 'wäre' is dropped in casual speech."
  },
  {
    spoken: "Wir hab'n uns gut unterhalten.",
    written: "Wir haben uns gut unterhalten.",
    explanation: "Final -en of 'haben' is shortened in casual speech."
  },
  {
    spoken: "Ich lass' das so.",
    written: "Ich lasse das so.",
    explanation: "Final -e of 'lasse' is dropped in casual speech."
  }
];

export const B2_DE_CONVERSIONS: ConversionPair[] = [
  {
    spoken: "Das ist mir völlig egal.",
    written: "Das ist mir völlig gleichgültig.",
    alternates: ["Das ist mir völlig egal."],
    explanation: "'Egal' is informal; 'gleichgültig' is more formal register."
  },
  {
    spoken: "Ich hab' gar kein Bock mehr.",
    written: "Ich habe keine Lust mehr.",
    alternates: ["Ich habe überhaupt keine Lust mehr."],
    explanation: "'Bock haben' is slang for 'Lust haben' (to feel like doing something)."
  },
  {
    spoken: "Das ist echt der Hammer.",
    written: "Das ist wirklich bemerkenswert.",
    alternates: ["Das ist erstaunlich."],
    explanation: "'Der Hammer' is slang for something amazing or unbelievable."
  },
  {
    spoken: "Er hat komplett den Durchdreh.",
    written: "Er hat völlig den Verstand verloren.",
    alternates: ["Er ist vollkommen verrückt geworden."],
    explanation: "'Den Durchdreh haben' is colloquial for losing one's mind."
  },
  {
    spoken: "Das ist mir scheißegal.",
    written: "Das ist mir vollkommen gleichgültig.",
    alternates: ["Das ist mir absolut egal."],
    explanation: "Vulgar intensifier 'scheiße-' replaced by formal alternatives."
  },
  {
    spoken: "Ich kümmer' mich darum.",
    written: "Ich kümmere mich darum.",
    explanation: "Final -e of 'kümmere' is dropped in casual speech."
  },
  {
    spoken: "Wir schaffen das schon.",
    written: "Wir schaffen das schon.",
    explanation: "Already standard; 'schaffen' meaning 'to manage' is correct."
  },
  {
    spoken: "Das ist ja Mal was ganz anderes.",
    written: "Das ist ja einmal etwas ganz anderes.",
    alternates: ["Das ist tatsächlich etwas völlig anderes."],
    explanation: "'Mal' as discourse particle for 'einmal'; 'was' for 'etwas'."
  },
  {
    spoken: "Ich bin da voll dabei.",
    written: "Ich bin dabei.",
    alternates: ["Ich bin völlig dabei.", "Ich bin voll dabei."],
    explanation: "'Voll dabei sein' is informal for being fully committed or interested."
  },
  {
    spoken: "Das läuft bei dir.",
    written: "Das funktioniert bei dir.",
    alternates: ["Das klappt bei dir."],
    explanation: "'Das läuft bei dir' is slang meaning 'that's working out for you'."
  },
  {
    spoken: "Ich hab' nichts dagegen einzuwenden.",
    written: "Ich habe nichts dagegen einzuwenden.",
    explanation: "Already standard; formal verb construction is correct."
  },
  {
    spoken: "Das kommt mir spannend vor.",
    written: "Das kommt mir spannend vor.",
    explanation: "Already standard; separable verb 'vorkommen' is correctly split."
  },
  {
    spoken: "Mir ist das Wurst.",
    written: "Das ist mir völlig egal.",
    alternates: ["Das ist mir schnuppe.", "Das ist mir latte."],
    explanation: "'Mir ist das Wurst' is colloquial for not caring; other informal variants exist."
  },
  {
    spoken: "Ich hab' heute echt viel um die Ohren.",
    written: "Ich habe heute wirklich viel zu tun.",
    alternates: ["Ich bin heute sehr beschäftigt."],
    explanation: "'Viel um die Ohren haben' is an idiom for being very busy."
  },
  {
    spoken: "Das kannst du vergessen.",
    written: "Das können Sie vergessen.",
    alternates: ["Das können wir vergessen."],
    explanation: "Informal 'du' vs formal 'Sie' distinction; 'vergessen' meaning 'to forget about'."
  },
  {
    spoken: "Er hat völlig übertrieben.",
    written: "Er hat vollkommen übertrieben.",
    alternates: ["Er hat übertrieben."],
    explanation: "'Völlig' and 'vollkommen' are interchangeable; 'übertrieben' means to exaggerate."
  },
  {
    spoken: "Wir sollten mal drüber reden.",
    written: "Wir sollten darüber reden.",
    alternates: ["Wir sollten einmal darüber sprechen."],
    explanation: "'Mal' as discourse particle dropped in formal writing; 'drüber' is contraction of 'darüber'."
  }
];
