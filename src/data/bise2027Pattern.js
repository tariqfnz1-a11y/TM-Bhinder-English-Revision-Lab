/**
 * TM Bhinder – English Revision Lab
 * Official BISE Lahore / PECTAA Grade 10 English 2027 Board Pattern Reference
 *
 * Strictly separates:
 *   - OPTION 1: T1 SYLLABUS TEST (7 prescribed Term 1 areas ONLY)
 *   - OPTION 2: BISE 2027 BOARD PATTERN FAMILIARIZATION (75 Marks · 2h 30m)
 *   - UNDERSTANDING THE BISE LAHORE ENGLISH PAPER
 *
 * No unprovided annual textbook chapters are fabricated to complete a 75-mark paper.
 * Uncovered annual components are clearly marked BOARD PREPARATION EXTENSION.
 */

export const BISE_2027_META = {
  referenceTitle: 'PECTAA Grade 10 English Model Paper & Pairing Scheme (2027 Annual)',
  board: 'BISE Lahore',
  totalMarks: 75,
  totalTimeLabel: '2 hours 30 minutes',
  objectiveMarks: 19,
  objectiveTimeLabel: '20 minutes',
  subjectiveMarks: 56,
  subjectiveTimeLabel: '2 hours 10 minutes',
  t1HonestNotice:
    'A Term 1-only test assesses only your seven prescribed Term 1 areas and is NOT a complete annual 75-mark board paper. Additional annual components below are clearly labeled BOARD PREPARATION EXTENSION.',
};

export const T1_SEVEN_AREAS = [
  {
    id: 't1-area-1',
    number: 1,
    title: 'Textbook Units 1 and 2',
    boardMapping: 'Q-1(b/c) Objective & Q-2 / Q-3 Subjective',
    t1Scope: 'Unit 1 (Social Reforms of Hazrat Muhammad ﷺ) & Unit 2 (My Beloved Pakistan)',
    targetSection: 'units',
  },
  {
    id: 't1-area-2',
    number: 2,
    title: 'Summary – My Beloved Pakistan',
    boardMapping: 'Q-4 Subjective (5 Marks)',
    t1Scope: '5-stanza summary in Present Simple tense (3 short connected paragraphs)',
    targetSection: 'summary',
  },
  {
    id: 't1-area-3',
    number: 3,
    title: 'Essays – Five Prescribed Topics',
    boardMapping: 'Q-5 Subjective (15 Marks)',
    t1Scope: 'My Last Day at School, Sports and Games, My House, Courtesy, Libraries ONLY',
    targetSection: 'essays',
  },
  {
    id: 't1-area-4',
    number: 4,
    title: 'Urdu to English Translation',
    boardMapping: 'Q-8 Subjective (8 Marks)',
    t1Scope: 'Paragraphs 1–10 (Grammar & Composition Ch. 3, pp. 89–91)',
    targetSection: 'translation',
  },
  {
    id: 't1-area-5',
    number: 5,
    title: 'Pair of Words',
    boardMapping: 'Q-7 Subjective (5 Marks)',
    t1Scope: 'First 20 prescribed pairs (#1–20, pp. 128–129)',
    targetSection: 'pair-of-words',
  },
  {
    id: 't1-area-6',
    number: 6,
    title: 'Prepositions (Grammar Integration + Separate Module)',
    boardMapping: 'Q-1(d) Grammar Objective (Integrated in 5 Marks)',
    t1Scope: 'First 30 numbered items under Words Followed by Appropriate Preposition (pp. 110–111)',
    targetSection: 'prepositions',
  },
  {
    id: 't1-area-7',
    number: 7,
    title: 'Direct & Indirect Narration',
    boardMapping: 'Q-6 Subjective (5 Marks)',
    t1Scope: 'Assertive sentences ONLY (Rules 1–3 & 7, pp. 123–128)',
    targetSection: 'narration',
  },
];

export const BISE_2027_OBJECTIVE_PAPER = [
  {
    part: 'Q-1(a)',
    title: 'Correct forms of verbs',
    marks: 5,
    format: '5 MCQs · 1 mark each',
    t1Status: 'PARTIALLY T1-COVERED',
    t1Detail:
      'Term 1 practises core tense time signals (Present/Past Indefinite, Continuous, Perfect & "since/for" / "by the time").',
    extensionDetail:
      'BOARD PREPARATION EXTENSION: Annual Q-1(a) draws across all active/passive verb sequences from Grammar & Composition.',
  },
  {
    part: 'Q-1(b)',
    title: 'Correct spellings',
    marks: 4,
    format: '4 MCQs · 1 mark each',
    t1Status: 'T1-COVERED (Units 1–2)',
    t1Detail:
      'Words selected from Unit 1 and Unit 2 glossaries and lessons (e.g., accountable, emancipation, patriarchal, beacon).',
    extensionDetail:
      'BOARD PREPARATION EXTENSION: Annual exam adds spellings from later textbook units (Units 3 onwards).',
  },
  {
    part: 'Q-1(c)',
    title: 'Meanings of underlined words',
    marks: 5,
    format: '5 MCQs · 1 mark each',
    t1Status: 'T1-COVERED (Units 1–2)',
    t1Detail:
      'Synonyms, contextual meanings, and word-family clues from Unit 1 and Unit 2.',
    extensionDetail:
      'BOARD PREPARATION EXTENSION: Annual exam expands vocabulary items to the rest of the textbook.',
  },
  {
    part: 'Q-1(d)',
    title: 'Grammar (Prepositions, Parts of Speech, Clauses & -ough)',
    marks: 5,
    format: '5 MCQs · 1 mark each',
    t1Status: 'T1-COVERED (Prepositions #1–30 + Unit 1–2 Grammar)',
    t1Detail:
      'Integrates Prepositions #1–30, hyphenated compound adjectives, "-ough" sounds, and word families (plus a dedicated Prepositions module).',
    extensionDetail:
      'BOARD PREPARATION EXTENSION: Annual Q-1(d) also includes later-term clauses, conditionals, and pronouns.',
  },
];

export const BISE_2027_SUBJECTIVE_PAPER = [
  {
    qNo: 'Q2',
    title: 'Short questions (attempt five out of eight)',
    marks: 10,
    choiceRule: 'Attempt any 5 of 8 · 2 marks each',
    timeTarget: '22 mins',
    wordLimit: '2–4 concise sentences per answer',
    t1Coverage: 'T1-COVERED: Questions from Textbook Unit 1 and Unit 2',
    extensionNote:
      'BOARD PREPARATION EXTENSION: The remaining questions in an 8-question annual set come from textbook units taught after Term 1.',
    practiceSection: 'units',
    practiceLabel: 'Practise Units 1 & 2 Questions',
  },
  {
    qNo: 'Q3',
    title: 'Translate one of two paragraphs into Urdu or rewrite in simple English',
    marks: 8,
    choiceRule: 'Attempt 1 out of 2 textbook prose passages',
    timeTarget: '18 mins',
    wordLimit: 'Full faithful translation of the chosen paragraph',
    t1Coverage: 'T1-COVERED: Unit 1 comprehension & key terms (English-medium rewrite option explained)',
    extensionNote:
      'BOARD PREPARATION EXTENSION: Full annual Q3 selects two prose paragraphs across the complete textbook; extensive copyrighted textbook pages are not republished here.',
    practiceSection: 'units',
    practiceLabel: 'Review Unit 1 Context',
  },
  {
    qNo: 'Q4',
    title: 'Poem summary or explanation of a stanza with reference to context',
    marks: 5,
    choiceRule: 'Summary of prescribed poem OR Reference-to-Context explanation',
    timeTarget: '15 mins',
    wordLimit: '100–120 words (3 short paragraphs for Summary)',
    t1Coverage: 'T1-COVERED: Summary of "My Beloved Pakistan" (Present Simple tense)',
    extensionNote:
      'BOARD PREPARATION EXTENSION: Explains the Reference-to-Context stanza format and later annual poems taught beyond Term 1.',
    practiceSection: 'summary',
    practiceLabel: 'Practise My Beloved Pakistan Summary',
  },
  {
    qNo: 'Q5',
    title: 'Essay of 150–200 words or paragraph of 100–150 words',
    marks: 15,
    choiceRule: 'Write 1 Essay (from 3 choices) OR 1 Paragraph (from 3 choices)',
    timeTarget: '30 mins',
    wordLimit: 'Essay: 150–200 words · Paragraph alternative: 100–150 words',
    t1Coverage:
      'T1-COVERED: Strictly the 5 prescribed essays (Last Day, Sports & Games, My House, Courtesy, Libraries)',
    extensionNote:
      'BOARD PREPARATION EXTENSION: Annual Q5 adds further essays from Ch. 10 plus the 100–150 word single-paragraph option.',
    practiceSection: 'essays',
    practiceLabel: 'Practise 5 Prescribed Essays',
  },
  {
    qNo: 'Q6',
    title: 'Change five out of eight sentences into indirect narration',
    marks: 5,
    choiceRule: 'Attempt any 5 of 8 sentences · 1 mark each',
    timeTarget: '12 mins',
    wordLimit: 'One complete indirect sentence per item',
    t1Coverage: 'T1-COVERED: Assertive sentences ONLY (Rules 1–3 & 7)',
    extensionNote:
      'BOARD PREPARATION EXTENSION: Later terms add Interrogative, Imperative, Exclamatory, and Optative narration (excluded from T1 test).',
    practiceSection: 'narration',
    practiceLabel: 'Practise Assertive Narration',
  },
  {
    qNo: 'Q7',
    title: 'Use five out of eight pairs of words in your own sentences',
    marks: 5,
    choiceRule: 'Attempt any 5 of 8 pairs · 1 mark each (0.5 per word)',
    timeTarget: '12 mins',
    wordLimit: 'Two clear original sentences per pair (both words used)',
    t1Coverage: 'T1-COVERED: First 20 prescribed pairs (#1–20)',
    extensionNote:
      'BOARD PREPARATION EXTENSION: Annual exam tests across the full 78-pair list in Grammar & Composition.',
    practiceSection: 'pair-of-words',
    practiceLabel: 'Practise First 20 Pairs',
  },
  {
    qNo: 'Q8',
    title: 'Urdu-to-English translation or prescribed alternative for English-medium candidates',
    marks: 8,
    choiceRule: 'Translate 1 Urdu paragraph (or write 10-sentence / topic alternative for English-medium)',
    timeTarget: '16 mins',
    wordLimit: 'Faithful sentence-by-sentence paragraph (~80–120 words)',
    t1Coverage: 'T1-COVERED: Urdu Paragraphs 1–10 (Grammar & Composition pp. 89–91)',
    extensionNote:
      'BOARD PREPARATION EXTENSION: Annual Q8 adds Paragraphs 11–40 plus the English-medium alternative paragraph format.',
    practiceSection: 'translation',
    practiceLabel: 'Practise Paragraphs 1–10',
  },
];

export const UNDERSTANDING_BISE_PAPER = {
  title: 'UNDERSTANDING THE BISE LAHORE ENGLISH PAPER',
  urduTitle: 'لاہور بورڈ انگریزی پرچے کو سمجھنے کی مکمل رہنمائی',
  overviewPoints: [
    {
      label: 'Two-Part Hall Structure',
      detail:
        'You receive the 19-mark Objective Paper first (20 minutes) and fill bubbles on the OMR sheet. Once collected, you receive the 56-mark Subjective Paper for 2 hours 10 minutes.',
    },
    {
      label: 'Marks Concentration Rule',
      detail:
        'Q-1 Objective (19 marks) + Q-5 Essay (15 marks) + Q-2 Short Questions (10 marks) = 44 out of 75 marks (nearly 59% of the entire paper).',
    },
    {
      label: 'Smart Choice Margin (5 of 8)',
      detail:
        'Questions Q-2, Q-6, and Q-7 ask for 5 out of 8 items. Attempt your strongest 5 cleanly first; only write a 6th if time permits after proofreading.',
    },
  ],
  wordLimitsGuide: [
    {
      question: 'Q-2 · Short Answers (5 × 2 marks)',
      limit: '2–4 sentences (25–45 words each)',
      tip: 'Answer directly using the question’s tense; avoid copying whole textbook paragraphs.',
    },
    {
      question: 'Q-4 · Poem Summary (5 marks)',
      limit: '100–130 words (3 connected paragraphs)',
      tip: 'Write in Present Simple tense; mention title, natural beauty, flag beacon, and youth pledge.',
    },
    {
      question: 'Q-5 · Essay OR Paragraph (15 marks)',
      limit: 'Essay: 150–200 words · Paragraph: 100–150 words',
      tip: 'Use 3–4 neat paragraphs for an essay (Intro, Body, Conclusion) + 1 relevant quotation.',
    },
    {
      question: 'Q-7 · Pair of Words (5 × 1 mark)',
      limit: '1 sentence per word (2 sentences per pair)',
      tip: 'Make the meaning unmistakable from context ("brake" stops a bicycle; do not write vague "I like brake").',
    },
    {
      question: 'Q-8 · Urdu Translation / Alternative (8 marks)',
      limit: 'Sentence-by-sentence match (~80–120 words)',
      tip: 'Check the Urdu tense ending first before writing each English sentence.',
    },
  ],
  timeAllocationPlan: [
    { step: 'Objective Paper · Q-1(a)–(d)', marks: '19', minutes: '20 mins', focus: '5m verbs, 4m spellings, 5m meanings, 5m grammar + bubble check' },
    { step: 'Subjective · Q-2 Short Questions (5 of 8)', marks: '10', minutes: '22 mins', focus: '~4 minutes per answer; pick your best 5 immediately' },
    { step: 'Subjective · Q-3 Passage Translation / Simple English', marks: '8', minutes: '18 mins', focus: 'Read both choices, pick the clearer passage, translate line by line' },
    { step: 'Subjective · Q-4 Summary / Stanza Explanation', marks: '5', minutes: '15 mins', focus: 'Present Simple tense, 3 short paragraphs, zero verse copying' },
    { step: 'Subjective · Q-5 Essay (150–200 words)', marks: '15', minutes: '30 mins', focus: '3m outline, 24m neat drafting, 3m spelling check' },
    { step: 'Subjective · Q-6 Indirect Narration (5 of 8)', marks: '5', minutes: '12 mins', focus: 'Verify reporting verb, "that", pronoun SON rule, and time words' },
    { step: 'Subjective · Q-7 Pair of Words (5 of 8)', marks: '5', minutes: '12 mins', focus: 'Underline each target word cleanly inside its own sentence' },
    { step: 'Subjective · Q-8 Urdu → English Translation', marks: '8', minutes: '16 mins', focus: 'Lock main tense first and check fixed prepositions ("beware of")' },
    { step: 'Final Paper Proofreading', marks: '—', minutes: '5 mins', focus: 'Verify question numbering, margins, spellings, and punctuation' },
  ],
  examTechniques: [
    'On the Objective Bubble Sheet, solve easy sure-shot MCQs first, circle doubtful numbers on your question paper, then return before shading ink permanently.',
    'In Q-2, underline key terms in your 2–4 line answer so the examiner spots the exact textbook point instantly.',
    'In Q-4 Summary, never start with "Once upon a time" or past tense verbs—use Present Simple ("The poem celebrates...").',
    'In Q-5 Essay, memorize 5 heading ideas + 1 quotation per topic so you write fluent, natural paragraphs without panic.',
    'In Q-6 Narration (Term 1 Assertive), double-check that you never write "told to me" or leave "tomorrow/yesterday" unchanged after "said".',
    'In Q-7 Pair of Words, underline both words clearly and double-check -ce (noun: advice/device) vs -se (verb: advise/devise).',
    'Never leave a compulsory question blank—even partial accurate translation sentences in Q-8 earn step marking.',
  ],
};

export const BOARD_EXTENSION_DEMOS = [
  {
    id: 'ext-q1d',
    badge: 'BOARD PREPARATION EXTENSION · Q-1(d) Grammar Format (with T1 Prepositions #1–30)',
    title: 'How Q-1(d) Combines Prepositions & Grammar in the 2027 Paper',
    description:
      'In the BISE Lahore Objective Paper, Q-1(d) tests 5 grammar MCQs including appropriate prepositions, hyphenated modifiers, and sound/clause checks. Try these T1-safe grammar items in official Q-1(d) format:',
    quizItems: [
      {
        id: 'ext-q1d-1',
        category: 'Q-1(d) Preposition #23',
        prompt: 'All teachers congratulated Zara ______ her neat handwriting.',
        options: ['for', 'with', 'on', 'at'],
        correctIndex: 2,
        explanation: 'T1 Preposition #23: "congratulate" takes "on" in board objective exams.',
      },
      {
        id: 'ext-q1d-2',
        category: 'Q-1(d) Preposition #29 vs #30',
        prompt: 'True patriots are ready to die ______ the honour of their homeland.',
        options: ['of', 'for', 'from', 'with'],
        correctIndex: 1,
        explanation: 'T1 Preposition #30: Use "die for" a country or noble cause ("die of" is for illness).',
      },
      {
        id: 'ext-q1d-3',
        category: 'Q-1(d) Compound Modifier (Unit 1)',
        prompt: 'Choose the correctly hyphenated sentence:',
        options: [
          'She gave a well-reasoned answer in class.',
          'She gave a well reasoned-answer in class.',
          'She gave a well-reasoned-answer in class.',
          'She gave well reasoned answer in class.',
        ],
        correctIndex: 0,
        explanation: 'Unit 1 Grammar (p. 13): Join a compound adjective before a noun ("well-reasoned answer").',
      },
    ],
  },
  {
    id: 'ext-q4-rtc',
    badge: 'BOARD PREPARATION EXTENSION · Q-4 Alternative Format',
    title: 'Understanding Q-4: Summary vs Stanza Explanation (Reference to Context)',
    description:
      'Term 1 prescribes the Summary of "My Beloved Pakistan". On the annual board paper, Q-4 also offers an alternative choice: explaining a given stanza with Reference to Context. Learn the three mandatory headings used for Reference to Context:',
    steps: [
      {
        heading: '1. Reference (1 Mark)',
        sample:
          'These lines have been taken from the patriotic poem "My Beloved Pakistan" prescribed in Unit 2 of Class 10 English.',
      },
      {
        heading: '2. Context (1–2 Marks)',
        sample:
          'Throughout the poem, the poet celebrates Pakistan’s varied geography and urges citizens—especially youth—to live in unity, knowledge, and peace.',
      },
      {
        heading: '3. Explanation (2–3 Marks)',
        sample:
          'Explain the ideas of the given stanza in clear simple prose (Present Simple tense) without repeating rhyming verse words verbatim.',
      },
    ],
  },
  {
    id: 'ext-q5-para',
    badge: 'BOARD PREPARATION EXTENSION · Q-5 Alternative Format',
    title: 'Understanding Q-5: 150–200 Word Essay vs 100–150 Word Paragraph',
    description:
      'In Term 1, you prepare the 5 prescribed essays. In the full BISE 2027 paper, Q-5 lets candidates choose either 1 Essay (150–200 words) OR 1 single-block Paragraph (100–150 words). Compare the structure:',
    comparison: [
      {
        label: 'Essay (150–200 words · T1 Covered)',
        rule: '3–4 connected paragraphs (Introduction, 1–2 Body paragraphs, Conclusion) + 1 relevant quotation.',
      },
      {
        label: 'Paragraph (100–150 words · Board Preparation Extension)',
        rule: '1 single unified paragraph (no multi-paragraph breaks): Topic sentence → 4–5 tight supporting sentences → closing sentence.',
      },
    ],
  },
];
