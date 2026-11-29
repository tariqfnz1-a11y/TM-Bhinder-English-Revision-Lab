/**
 * TM Bhinder – English Revision Lab
 * Approved Term 1 Content Data (Class 10 | Term 1 | BISE Lahore)
 *
 * Editable teacher-controlled data file aligned strictly with the Term 1 syllabus:
 *   - Textbook: Unit 1, Unit 2, Summary (My Beloved Pakistan)
 *   - Essays (5 prescribed topics ONLY): My Last Day at School, Sports and Games, My House, Courtesy, Libraries
 *   - Urdu to English Translation: Paragraphs 1–10 (editable teacher-approved fields)
 *   - Pair of Words: First 20 pairs (pp. 128–129)
 *   - Prepositions: First 30 numbered items under "Words Followed by Appropriate Preposition" (pp. 110–111)
 *   - Narration: Assertive sentences ONLY (Rules 1–3 & 7, pp. 123–124 & 127–128)
 *
 * Copyright Notice:
 *   Extensive copyrighted passages, poem verses, and essay bodies from PECTAA / PCTB are NOT
 *   republished verbatim. Explanations, takeaways, example sentences, and quiz items are original.
 *   Use the `teacherContent` / `teacherApproved*` fields below to insert classroom-approved text.
 */

export const T1_SYLLABUS_META = {
  term: 'Term 1',
  grade: 'Class 10',
  board: 'BISE Lahore',
  sources: {
    textbook: 'English 10 (PECTAA Web Version, Jan 2026)',
    grammar: 'English Grammar and Composition 9–10 (PCTB)',
  },
};

export const T1_UNITS = [
  {
    id: 'unit-1',
    unitNumber: 1,
    sourceRef: 'PECTAA English 10, Unit 1, Book pp. 1–15 (PDF pp. 5–19)',
    title: "Hazrat Muhammad's (ﷺ) Social Reforms for the Rights of Women, Orphans and Slaves",
    urduTitle: 'خواتین، یتیموں اور غلاموں کے حقوق کے لیے حضرت محمد ﷺ کی سماجی اصلاحات',
    theme: 'Ethics & Values · Social Justice',
    genre: 'Historical Essay (13 Paragraphs)',
    highlightWords: ['women', 'orphans', 'slaves', 'inheritance', 'emancipation', 'accountable', 'dignity'],
    overview:
      'An original study guide to Unit 1: examines how the Holy Prophet (ﷺ) transformed seventh-century Arabian society by establishing legal, financial, and humane protections for women, orphans, and enslaved people.',
    urduOverview:
      'اس سبق میں بیان کیا گیا ہے کہ حضرت محمد ﷺ نے عدل و رحمت کے ذریعے خواتین کو وراثت و عزت، یتیموں کو تحفظ اور غلاموں کو برابری و آزادی کے حقوق عطا فرمائے۔',
    teacherPassageSlot:
      '[Teacher Editable Field] Paste classroom-approved Unit 1 reading excerpts or paragraph translation notes here if authorized.',
    keyTakeaways: [
      'Before Islam, tribal and patriarchal customs denied basic legal protections to women, orphans, and enslaved people.',
      'Women gained inheritance rights, consent in marriage, fair maintenance in divorce, and encouragement to pursue knowledge.',
      'Orphans received accountable guardianship protecting both their personal dignity and inherited wealth.',
      'Enslaved people were granted humane equality ("feed and clothe them as you do yourselves"), legal protections, and gradual pathways to freedom.',
    ],
    memoryTip:
      'Anchor Unit 1 around three protected groups: Women (inheritance & consent), Orphans (wealth accountability), Slaves (brotherhood & emancipation).',
    skillsCovered: [
      'Figures of speech (simile, metaphor, personification, hyperbole, onomatopoeia, oxymoron, idiom) — Book pp. 8–11',
      'Context clues & unknown words — Book p. 9',
      'Hyphenated compound nouns/adjectives & "-ough" pronunciations — Book p. 13',
      'Process paragraph writing (brainstorming, mind-mapping, structuring, drafting) — Book pp. 14–15',
    ],
    glossary: [
      {
        word: 'accountable',
        partOfSpeech: 'Adjective',
        meaning: 'Expected to explain and take responsibility for one’s actions or trust.',
        example: 'Every guardian was made accountable for keeping an orphan’s savings safe.',
      },
      {
        word: 'elevated',
        partOfSpeech: 'Verb / Adjective',
        meaning: 'Lifted to a higher, more respected position or status.',
        example: 'Fair laws elevated the dignity of vulnerable citizens across the community.',
      },
      {
        word: 'emancipation',
        partOfSpeech: 'Noun',
        meaning: 'The process of gaining freedom from legal or social bondage.',
        example: 'Encouraging kindness and freeing captives promoted steady emancipation.',
      },
      {
        word: 'emphasized',
        partOfSpeech: 'Verb',
        meaning: 'Gave special stress or clear importance to an idea.',
        example: 'The speaker emphasized honesty and fairness in every transaction.',
      },
      {
        word: 'inherit',
        partOfSpeech: 'Verb',
        meaning: 'To lawfully receive property or assets from a relative after their passing.',
        example: 'Under fair legal rules, daughters and wives clearly inherit fixed shares.',
      },
      {
        word: 'inseparable',
        partOfSpeech: 'Adjective',
        meaning: 'Closely connected and impossible to divide.',
        example: 'Faith and compassionate action are treated as inseparable values.',
      },
      {
        word: 'mutual',
        partOfSpeech: 'Adjective',
        meaning: 'Shared or experienced equally by two or more people.',
        example: 'Healthy family life grows out of mutual respect and cooperation.',
      },
      {
        word: 'oppressed',
        partOfSpeech: 'Adjective',
        meaning: 'Treated cruelly or kept down by unfair power.',
        example: 'Social reforms stood firmly beside oppressed communities.',
      },
      {
        word: 'patriarchal',
        partOfSpeech: 'Adjective',
        meaning: 'Describing a system where men hold dominant authority over family and society.',
        example: 'Old patriarchal customs often ignored the voice of daughters.',
      },
      {
        word: 'reforms',
        partOfSpeech: 'Noun',
        meaning: 'Targeted changes introduced to make laws or society fairer.',
        example: 'Thoughtful educational reforms help every student succeed.',
      },
    ],
    shortQuestions: [
      {
        question: 'What social injustices did marginalized groups face before the reforms discussed in Unit 1?',
        modelAnswer:
          'Women were denied basic dignity and inheritance, orphans risked having their property seized, and enslaved people had no legal protection.',
      },
      {
        question: 'Name three key rights affirmed for women in Unit 1.',
        modelAnswer:
          'Women were granted fixed shares in inheritance, the right of consent before marriage, financial maintenance in divorce, and encouragement to seek education.',
      },
      {
        question: 'How were guardians instructed to look after an orphan’s property?',
        modelAnswer:
          'Guardians were held strictly accountable for preserving the orphan’s wealth honestly and handing it over with witnesses once the orphan matured.',
      },
      {
        question: 'How did the reforms encourage humane treatment and freedom for enslaved people?',
        modelAnswer:
          'Masters were instructed to treat enslaved people like brothers and sisters, avoid overburdening them, and earn spiritual reward by setting them free.',
      },
    ],
    starterQuiz: [
      {
        id: 'u1-q1',
        category: 'Unit 1 Vocabulary',
        prompt: 'Which word best matches "changes introduced to make a law or system fairer"?',
        options: ['Reforms', 'Enmities', 'Tribes', 'Witnesses'],
        correctIndex: 0,
        explanation: '"Reforms" refers to structured improvements made to laws, institutions, or social practices.',
      },
      {
        id: 'u1-q2',
        category: 'Unit 1 Figures of Speech (p. 8–9)',
        prompt: 'Identify the figure of speech in: "The desert wind howled like a hungry wolf."',
        options: ['Oxymoron', 'Simile', 'Hyperbole', 'Alliteration'],
        correctIndex: 1,
        explanation: 'Comparing the wind directly to a wolf using "like" creates a simile.',
      },
      {
        id: 'u1-q3',
        category: 'Unit 1 Hyphens & -ough Words (p. 13)',
        prompt: 'Which sentence correctly uses a hyphenated compound adjective?',
        options: [
          'She wrote a well-structured paragraph for class.',
          'The well structured-paragraph earned praise.',
          'We walked slow-ly to the library.',
          'He bought a new-notebook yesterday.',
        ],
        correctIndex: 0,
        explanation: 'Compound adjectives appearing before a noun ("well-structured paragraph") take a hyphen.',
      },
    ],
  },
  {
    id: 'unit-2',
    unitNumber: 2,
    sourceRef: 'PECTAA English 10, Unit 2, Book pp. 16–25 (PDF pp. 20–29)',
    title: 'My Beloved Pakistan',
    urduTitle: 'میرا پیارا پاکستان',
    theme: 'Patriotism · National Unity · Youth Responsibility',
    genre: 'Patriotic Poem (Anonymous, 5 Stanzas)',
    highlightWords: ['snowy peaks', 'glowing deserts', 'beacon', 'flag', 'unite', 'strive', 'peace'],
    overview:
      'An original study guide to Unit 2: explores the five-stanza patriotic poem celebrating Pakistan’s mountains, rivers, deserts, and national flag while motivating young citizens to unite, study, and serve.',
    urduOverview:
      'اس نظم میں پاکستان کی قدرتی خوبصورتی، سبز ہلالی پرچم کی روشنی اور نوجوانوں کے اتحاد، علم اور محنت کے جذبے کو بیان کیا گیا ہے۔',
    teacherPassageSlot:
      '[Teacher Editable Field] Insert classroom-approved Unit 2 poem text or reading passage ("The Forgotten Garden") if authorized.',
    keyTakeaways: [
      'Stanzas 1–2 praise Pakistan’s natural grandeur from high northern snowy peaks to glowing southern deserts and blooming trees.',
      'Stanza 3 treats the green-and-white crescent flag as a shining beacon of guidance and belonging.',
      'Stanzas 4–5 call on youth to work, learn, and stand united in peace and devotion.',
      'Unit 2 language skills cover word families (verb/noun/adjective forms), dictionary skills, inferring word meaning from context, and paragraph cohesion.',
    ],
    memoryTip:
      'Remember Unit 2’s geographic contrast: Snowy Peaks (North) ↔ Glowing Deserts (South), united beneath one flag.',
    skillsCovered: [
      'Word Family Detective: verb → noun → adjective (e.g., analyze → analysis → analytical) — Book p. 21',
      'Glossary & Dictionary usage (pronunciation, part of speech, etymology, synonym) — Book p. 21',
      'Inferring meanings from context clues — Book pp. 21–22',
      'Paragraph cohesion (main idea, supporting details, conclusion) & proofreading — Book pp. 19–25',
    ],
    glossary: [
      {
        word: 'beacon',
        partOfSpeech: 'Noun',
        meaning: 'A guiding light or signal visible from afar.',
        example: 'Good teachers act as a steady beacon for students preparing for board exams.',
      },
      {
        word: 'blooming',
        partOfSpeech: 'Adjective / Participle',
        meaning: 'Producing flowers; flourishing with fresh life.',
        example: 'Warm spring mornings fill our neighbourhood parks with blooming roses.',
      },
      {
        word: 'glowing',
        partOfSpeech: 'Adjective / Participle',
        meaning: 'Shining softly with warmth, colour, or bright light.',
        example: 'Evening sunlight left a glowing golden band over the desert dunes.',
      },
      {
        word: 'peace',
        partOfSpeech: 'Noun',
        meaning: 'Calm harmony free from conflict or violence.',
        example: 'Respecting neighbours helps build lasting peace in any town.',
      },
      {
        word: 'pride',
        partOfSpeech: 'Noun',
        meaning: 'A deep feeling of honour and satisfaction in something worthwhile.',
        example: 'Students stood with quiet pride during the national flag ceremony.',
      },
      {
        word: 'soar',
        partOfSpeech: 'Verb',
        meaning: 'To rise high into the air or climb rapidly in spirit.',
        example: 'Eagles soar effortlessly above the northern mountain valleys.',
      },
      {
        word: 'strive',
        partOfSpeech: 'Verb',
        meaning: 'To make sincere, steady effort toward a worthy goal.',
        example: 'Class 10 learners strive daily to improve both grammar and handwriting.',
      },
    ],
    shortQuestions: [
      {
        question: 'Which natural landscapes of Pakistan are highlighted in Unit 2?',
        modelAnswer:
          'The poem celebrates green lands, wide skies, blue rivers, towering northern snowy peaks, southern glowing deserts, and blooming trees.',
      },
      {
        question: 'What symbolic meaning does the national flag carry in the poem?',
        modelAnswer:
          'The green-and-white flag with its star and crescent shines like a guiding beacon in darkness, representing shared pride and belonging.',
      },
      {
        question: 'How does Unit 2 define the role of young people in shaping Pakistan’s future?',
        modelAnswer:
          'Young people are urged to work sincerely, keep learning, stand united as one, and serve the country with peace and devotion.',
      },
    ],
    starterQuiz: [
      {
        id: 'u2-q1',
        category: 'Unit 2 Comprehension (p. 18)',
        prompt: 'What is the central theme of "My Beloved Pakistan"?',
        options: [
          'Urban transport planning',
          'Patriotism, unity, and love for the homeland',
          'Ancient sea trade',
          'Seasonal rainfall measurement',
        ],
        correctIndex: 1,
        explanation: 'Unit 2 emphasizes love for Pakistan, pride in its landscapes, and unity among citizens.',
      },
      {
        id: 'u2-q2',
        category: 'Unit 2 Word Families (p. 21)',
        prompt: 'Choose the correct Verb → Noun → Adjective family:',
        options: [
          'decide → decision → decisive',
          'decide → decisive → decision',
          'decisive → decide → decision',
          'decision → decide → decisive',
        ],
        correctIndex: 0,
        explanation: '"Decide" is the verb, "decision" is the noun, and "decisive" is the adjective.',
      },
      {
        id: 'u2-q3',
        category: 'Unit 2 Vocabulary (p. 17–18)',
        prompt: 'Which word means "to make great, determined efforts to achieve something"?',
        options: ['Soar', 'Glow', 'Strive', 'Bloom'],
        correctIndex: 2,
        explanation: '"Strive" means to exert earnest, persistent effort toward an aim.',
      },
    ],
  },
];

export const T1_SUMMARY = {
  poemTitle: 'My Beloved Pakistan',
  urduTitle: 'خلاصہ: میرا پیارا پاکستان',
  sourceRef: 'PECTAA English 10, Unit 2, Book pp. 17–18 (PDF pp. 21–22) · BISE Q-4 (5 Marks)',
  unitLabel: 'Unit 2 · Poetry & Summary',
  poetNote: 'Anonymous · Term 1 Prescribed Summary',
  highlightWords: ['Present Simple', 'beacon', 'North', 'South', 'deserts', 'unity', 'peace'],
  urduSummaryTip:
    'امتحان میں نظم کا خلاصہ ہمیشہ فعل حال مطلق (Present Simple) میں تین مختصر پیراگراف میں لکھیں۔',
  teacherPoemNotice:
    'Full copyrighted poem lines are omitted from public distribution. Use the editable teacherText field per stanza if classroom reproduction is authorized.',
  stanzas: [
    {
      stanzaNumber: 1,
      focusHeading: 'Land of Green, Skies & Mountains',
      teacherPoemLines: [
        '[Teacher Editable Slot — Stanza 1 lines if authorized for classroom handout]',
      ],
      paraphrase:
        'An original explanation: The opening stanza greets Pakistan as a fertile, faithful green homeland crowned with wide skies, blue rivers, and proud high mountains whose spirit rises above the clouds.',
      poeticDevice: 'Apostrophe (direct address to the homeland) & Visual Imagery',
    },
    {
      stanzaNumber: 2,
      focusHeading: 'From Northern Peaks to Southern Deserts',
      teacherPoemLines: [
        '[Teacher Editable Slot — Stanza 2 lines if authorized for classroom handout]',
      ],
      paraphrase:
        'An original explanation: Sweeping geographically from the snow-covered peaks of the North down to the warm, glowing deserts of the South, every grain of soil and flowering tree whispers love and freedom.',
      poeticDevice: 'North–South Spatial Contrast & Personification ("whispers of love")',
    },
    {
      stanzaNumber: 3,
      focusHeading: 'The Flag as a Guiding Beacon',
      teacherPoemLines: [
        '[Teacher Editable Slot — Stanza 3 lines if authorized for classroom handout]',
      ],
      paraphrase:
        'An original explanation: The green flag with its white star and crescent shines like a guiding beacon through darkness, held proudly by a united people who carry the country’s name in every heart.',
      poeticDevice: 'Simile ("shines like a beacon in the night") & Symbolism',
    },
    {
      stanzaNumber: 4,
      focusHeading: 'Call to Youth: Work, Learn, Unite',
      teacherPoemLines: [
        '[Teacher Editable Slot — Stanza 4 lines if authorized for classroom handout]',
      ],
      paraphrase:
        'An original explanation: Honouring all citizens who serve with grace, the stanza urges young learners to work diligently, seek knowledge, and stand together until bright national hopes are fulfilled.',
      poeticDevice: 'Anaphora / Parallelism ("we\'ll work, we\'ll learn, we\'ll stand")',
    },
    {
      stanzaNumber: 5,
      focusHeading: 'Lifelong Pledge of Peace & Devotion',
      teacherPoemLines: [
        '[Teacher Editable Slot — Stanza 5 lines if authorized for classroom handout]',
      ],
      paraphrase:
        'An original explanation: The speaker concludes with a personal promise to stand loyally by the homeland forever and serve with peace and sincere affection.',
      poeticDevice: 'Personal Pledge & Rhyme Closure',
    },
  ],
  modelSummary: [
    'The patriotic poem "My Beloved Pakistan" honours the natural beauty, resilience, and unifying spirit of our homeland. It opens by praising the country’s lush green fields, clear rivers, wide skies, and lofty mountains that symbolize high national aspirations.',
    'Moving across the map from the snow-covered ranges of the North to the sunlit deserts of the South, the poem presents every region as alive with love and liberty. Beneath this diverse landscape waves the green-and-white national flag, compared to a bright guiding beacon that unites every citizen’s heart.',
    'In its closing lines, the poem inspires students and youth to work honestly, gain knowledge, and stand together in peace so Pakistan continues to flourish.',
  ],
  keyThemes: [
    'Natural diversity across northern snowy peaks, rivers, and southern deserts',
    'The green-and-white flag as a guiding beacon of hope and unity',
    'Civic duty of youth through hard work, education, and harmony',
    'Lifelong personal devotion to peace and national progress',
  ],
  examinerTip:
    'For BISE Lahore Q-4 (5 Marks), write 3 concise connected paragraphs in the Present Simple tense ("The poem celebrates...", "The speaker urges...") without copying rhyming lines word-for-word.',
  quickCheck: [
    {
      id: 'sum-q1',
      prompt: 'Which tense is standard when writing a board-exam poem summary?',
      options: [
        'Past Continuous Tense',
        'Present Simple Tense',
        'Future Perfect Tense',
        'Past Perfect Continuous',
      ],
      correctIndex: 1,
      explanation:
        'Poem summaries describe enduring themes in the Present Simple tense (e.g., "The poem highlights...").',
    },
    {
      id: 'sum-q2',
      prompt: 'Which two contrasting regions of Pakistan are paired in Stanza 2?',
      options: [
        'Northern snowy peaks and southern glowing deserts',
        'Eastern factories and western harbours',
        'Urban highways and underground tunnels',
        'Island reefs and Arctic glaciers',
      ],
      correctIndex: 0,
      explanation: 'Stanza 2 contrasts the snowy peaks of the North with the glowing deserts of the South.',
    },
  ],
};

export const T1_ESSAY_RUBRIC = [
  { criterion: 'Introduction', marks: 3, guide: 'Clear opening defining the topic and central idea.' },
  { criterion: 'Body', marks: 6, guide: '2–3 well-linked paragraphs with concrete details or examples.' },
  { criterion: 'Conclusion', marks: 2, guide: 'Balanced closing remark reinforcing your main message.' },
  { criterion: 'Sentence Structure', marks: 2, guide: 'Accurate tense consistency, punctuation, and varied connectors.' },
  { criterion: 'Vocabulary & Spellings', marks: 2, guide: 'Correct spellings and appropriate idiomatic phrasing.' },
];

/**
 * STRICTLY FIVE PRESCRIBED TERM 1 ESSAY TOPICS ONLY
 * Source: Grammar & Composition 9–10, Chapter 10, Book pp. 182–185 (PDF pp. 188–191)
 */
export const T1_ESSAYS = [
  {
    id: 'essay-last-day',
    title: 'My Last Day at School',
    urduTitle: 'اسکول میں میرا آخری دن',
    highlightWords: ['farewell', 'Class 9', 'Principal', 'gratitude', 'memories'],
    sourceRef: 'Grammar & Composition 9–10, Ch. 10 (i), Book pp. 182–183 (PDF pp. 188–189)',
    targetWords: '150–200 words',
    outlinePoints: [
      'Contrast between nervousness on the first day and calm readiness on the final day',
      'Arriving at school relaxed without heavy textbooks and meeting classmates',
      'Farewell gathering hosted by Class 9 students with speeches and refreshments',
      'Headteacher’s closing advice on hard work, character, and gratitude',
    ],
    openingHook:
      'While the first day at school arrives with shy hesitation, the final day brings a quiet mix of gratitude, pride, and fond memories.',
    keyQuotations: [
      '"Parting is such sweet sorrow." — William Shakespeare',
      '"Education is the passport to the future."',
    ],
    guidedParagraphFrame: [
      'Paragraph 1 (Introduction): Compare your early days as a newcomer with the confident feeling of completing Class 10.',
      'Paragraph 2 (Main Event): Describe the farewell gathering organized by Class 9 juniors, thoughtful speeches, and warm conversations with classmates.',
      'Paragraph 3 (Conclusion): Summarize the Principal’s inspiring advice on honesty and dedication as you step toward board examinations.',
    ],
    teacherApprovedModelText:
      '[Teacher Editable Field] Paste classroom-approved model essay for "My Last Day at School" here if authorized.',
  },
  {
    id: 'essay-sports-games',
    title: 'Sports and Games',
    urduTitle: 'کھیل اور تفریح',
    highlightWords: ['discipline', 'teamwork', 'fitness', 'playgrounds', 'cricket', 'hockey'],
    sourceRef: 'Grammar & Composition 9–10, Ch. 10 (ii), Book p. 183 (PDF p. 189)',
    targetWords: '150–200 words',
    outlinePoints: [
      'Why physical activity is as vital to student growth as study and nutrition',
      'Popular school and outdoor sports in Pakistan (cricket, hockey, football, athletics, hiking)',
      'Character benefits: teamwork, self-discipline, patience in defeat, humility in victory',
      'Need for proper school playgrounds and balanced daily study-play schedules',
    ],
    openingHook:
      'A healthy mind thrives inside an active body, making regular sports and games indispensable for every student’s education.',
    keyQuotations: [
      '"All work and no play makes Jack a dull boy."',
      '"A sound mind in a sound body."',
    ],
    guidedParagraphFrame: [
      'Paragraph 1 (Introduction): Explain why balanced physical exercise complements classroom learning.',
      'Paragraph 2 (Benefits & Examples): Mention organized team sports like hockey, cricket, football, and badminton alongside athletics.',
      'Paragraph 3 (Conclusion): Highlight how fair play teaches discipline, cooperation, and resilience for everyday life.',
    ],
    teacherApprovedModelText:
      '[Teacher Editable Field] Paste classroom-approved model essay for "Sports and Games" here if authorized.',
  },
  {
    id: 'essay-my-house',
    title: 'My House',
    urduTitle: 'میرا گھر',
    highlightWords: ['garden', 'ventilation', 'sunlight', 'peaceful', 'family'],
    sourceRef: 'Grammar & Composition 9–10, Ch. 10 (iii), Book pp. 183–184 (PDF pp. 189–190)',
    targetWords: '150–200 words',
    outlinePoints: [
      'Value of a peaceful, welcoming home for rest, study, and family life',
      'Location, exterior entrance, courtyard or small front garden',
      'Clean layout of rooms: guest room, kitchen, bedrooms, sunlight, and fresh air',
      'Shared family care in keeping the lawn and rooms neat and orderly',
    ],
    openingHook:
      'A modest, clean, and peaceful house is one of life’s greatest comforts, turning daily routine into warmth and security.',
    keyQuotations: [
      '"East or west, home is best."',
      '"A house is built of bricks and stone; a home is built of love and care."',
    ],
    guidedParagraphFrame: [
      'Paragraph 1 (Introduction): Introduce where your house sits and what makes a home special.',
      'Paragraph 2 (Description): Walk clearly from the gate and small front garden through the airy living room and quiet study space.',
      'Paragraph 3 (Conclusion): Describe how family members share upkeep and why you treasure living there.',
    ],
    teacherApprovedModelText:
      '[Teacher Editable Field] Paste classroom-approved model essay for "My House" here if authorized.',
  },
  {
    id: 'essay-courtesy',
    title: 'Courtesy',
    urduTitle: 'خوش اخلاقی',
    highlightWords: ['polite', 'respect', 'greetings', 'queues', 'elders', 'harmony'],
    sourceRef: 'Grammar & Composition 9–10, Ch. 10 (iv), Book pp. 184–185 (PDF pp. 190–191)',
    targetWords: '150–200 words',
    outlinePoints: [
      'Definition of courtesy: gentle speech, polite manners, and genuine respect for others',
      'Warm greetings (such as "Assalam-o-Alaikum") wishing peace and goodwill',
      'Everyday civic manners: waiting in queues, helping elders, offering seats on buses',
      'How polite behaviour builds trust, harmony, and pleasant communities',
    ],
    openingHook:
      'Courtesy costs nothing at all, yet polite words and thoughtful manners soften hardships and win lasting respect.',
    keyQuotations: [
      '"Politeness is the flower of humanity."',
      '"Speak kindly to people." — Guiding civic & moral principle',
    ],
    guidedParagraphFrame: [
      'Paragraph 1 (Introduction): Define courtesy as respect in both speech and action.',
      'Paragraph 2 (Everyday Examples): Illustrate polite greetings, patient listening, respecting queues, and assisting elderly or needy neighbours.',
      'Paragraph 3 (Conclusion): Conclude by explaining how small acts of politeness transform schools and neighbourhoods.',
    ],
    teacherApprovedModelText:
      '[Teacher Editable Field] Paste classroom-approved model essay for "Courtesy" here if authorized.',
  },
  {
    id: 'essay-libraries',
    title: 'Libraries',
    urduTitle: 'کتب خانے (لائبریریاں)',
    highlightWords: ['literacy', 'reading rooms', 'curiosity', 'research', 'books'],
    sourceRef: 'Grammar & Composition 9–10, Ch. 10 (v), Book p. 185 (PDF p. 191)',
    targetWords: '150–200 words',
    outlinePoints: [
      'Why public and school libraries democratize knowledge for all students',
      'Rising demand for quality books alongside expanding literacy',
      'Common gaps when school libraries stay locked or lack fresh reading material',
      'How vibrant reading rooms nurture curiosity, research habits, and quiet focus',
    ],
    openingHook:
      'Libraries open doors to centuries of wisdom, allowing every eager student to learn freely regardless of family income.',
    keyQuotations: [
      '"A room without books is like a body without a soul." — Cicero',
      '"Reading is to the mind what exercise is to the body." — Richard Steele',
    ],
    guidedParagraphFrame: [
      'Paragraph 1 (Introduction): Explain why libraries matter as literacy grows across Pakistan.',
      'Paragraph 2 (Challenges & Value): Note why schools must keep libraries open, well-lit, and stocked with engaging titles.',
      'Paragraph 3 (Conclusion): Emphasize how reading rooms cultivate lifelong study habits and thoughtful citizenship.',
    ],
    teacherApprovedModelText:
      '[Teacher Editable Field] Paste classroom-approved model essay for "Libraries" here if authorized.',
  },
];

/**
 * URDU TO ENGLISH TRANSLATION — PARAGRAPHS 1 TO 10
 * Source: Grammar & Composition 9–10, Ch. 3, Book pp. 89–91 (PDF pp. 95–97)
 * Visual inspection confirmed scanned Urdu Nastaliq paragraphs + printed English Vocabulary clues.
 * Solved English keys are NOT printed in the source PDF -> marked NEEDS TEACHER VERIFICATION.
 */
export const T1_TRANSLATION_PARAGRAPHS = [
  {
    id: 'trans-1',
    paragraphNumber: 1,
    title: 'Paragraph 1 · Garden in Front of My House',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 89 (PDF p. 95)',
    boardReference: 'Lahore Board 1980',
    tenseFocus: 'Present Simple & Existential "There is / There are"',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Describes a neighbourhood garden filled with plants, spring blossoms, evening visitors, running children, and attentive gardeners.',
    vocabularyClues: [
      { index: 1, english: 'plants' },
      { index: 2, english: 'Spring' },
      { index: 3, english: 'to bloom' },
      { index: 4, english: 'fragrance' },
      { index: 5, english: 'to spread' },
      { index: 6, english: 'to enjoy' },
      { index: 7, english: 'moment' },
      { index: 8, english: 'corner' },
      { index: 9, english: 'to look after' },
    ],
    grammarTip:
      'Use "There is / There are" for sentences introducing existence, and keep habitual actions in the Present Indefinite.',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 89, Paragraph 1 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 1]',
  },
  {
    id: 'trans-2',
    paragraphNumber: 2,
    title: 'Paragraph 2 · Perseverance Through Hardship',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 89 (PDF p. 95)',
    boardReference: 'Lahore Board 1980 Group II',
    tenseFocus: 'Present Simple & Modal Advice ("should")',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Reflects on moments of despair in life’s ups and downs, reminding readers that all human progress springs from courage and perseverance.',
    vocabularyClues: [
      { index: 1, english: 'ups and down' },
      { index: 2, english: 'moments' },
      { index: 3, english: 'to lose hope' },
      { index: 4, english: 'to face' },
      { index: 5, english: 'power' },
      { index: 6, english: 'dignity' },
      { index: 7, english: 'progress' },
      { index: 8, english: 'determination' },
      { index: 9, english: 'perseverance' },
      { index: 10, english: 'to lose heart' },
      { index: 11, english: 'manly' },
      { index: 12, english: 'failures' },
    ],
    grammarTip:
      'Translate "انسان کو چاہیے کہ..." cleanly using "One should..." or "Man should never lose heart..." followed by base verbs.',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 89, Paragraph 2 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 2]',
  },
  {
    id: 'trans-3',
    paragraphNumber: 3,
    title: 'Paragraph 3 · The Jackal and the Camel',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 89 (PDF p. 95)',
    boardReference: 'Lahore Board 1981',
    tenseFocus: 'Past Indefinite & Past Continuous (Storytelling)',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Narrative paragraph about a jackal wanting melons across a deep river, riding his camel friend’s back to reach the melon field.',
    vocabularyClues: [
      { index: 1, english: 'jackal' },
      { index: 2, english: 'melons' },
      { index: 3, english: 'deep' },
      { index: 4, english: 'wide' },
      { index: 5, english: 'to cross' },
      { index: 6, english: 'thankful' },
      { index: 7, english: 'to agree' },
      { index: 8, english: 'to jump' },
      { index: 9, english: 'to wade through' },
    ],
    grammarTip:
      'Start with "Once upon a time..." and keep narrative verbs in Past Simple ("lived", "wanted", "agreed", "waded through"), preserving direct speech in quotation marks.',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 89, Paragraph 3 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 3]',
  },
  {
    id: 'trans-4',
    paragraphNumber: 4,
    title: 'Paragraph 4 · Conserving the World’s Oil Reserves',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 90 (PDF p. 96)',
    boardReference: 'Lahore Board 1981 Group II',
    tenseFocus: 'Present Continuous, Modals ("cannot / should") & Passive Infinitives',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Discusses fears that oil reserves may run out, noting why private consumption should be trimmed and public buses prioritized over imported cars.',
    vocabularyClues: [
      { index: 1, english: 'run out' },
      { index: 2, english: 'more' },
      { index: 3, english: 'reserves' },
      { index: 4, english: 'to discover' },
      { index: 5, english: 'how far' },
      { index: 6, english: 'the need of the hour' },
      { index: 7, english: 'requirements' },
      { index: 8, english: 'to cut short' },
      { index: 9, english: 'industry' },
      { index: 10, english: 'agriculture' },
      { index: 11, english: 'consumption' },
      { index: 12, english: 'private needs' },
      { index: 13, english: 'import' },
      { index: 14, english: 'facility' },
    ],
    grammarTip:
      'Watch passive modal phrasing such as "cannot be reduced" and "so that bus facilities may be improved".',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 90, Paragraph 4 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 4]',
  },
  {
    id: 'trans-5',
    paragraphNumber: 5,
    title: 'Paragraph 5 · My Class 10 School and Teacher',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 90 (PDF p. 96)',
    boardReference: 'Board Year Not Printed in Source',
    tenseFocus: 'Present Indefinite & Relative Clauses ("where / who")',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'A Class 10 student describes four capable teachers at a well-known city school, praising Mr. Zaid’s clear English and Maths lessons.',
    vocabularyClues: [
      { index: 1, english: 'famous' },
      { index: 2, english: 'teach' },
      { index: 3, english: 'able' },
      { index: 4, english: 'method of teaching' },
      { index: 5, english: 'hundred percent' },
    ],
    grammarTip:
      'Translate "جس سکول میں، میں پڑھتا ہوں" smoothly as "The school in which I study..." or "The school where I study...".',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 90, Paragraph 5 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 5]',
  },
  {
    id: 'trans-6',
    paragraphNumber: 6,
    title: 'Paragraph 6 · The Clever Miser and His Lost Purse',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 90 (PDF p. 96)',
    boardReference: 'Board Year Not Printed in Source',
    tenseFocus: 'Past Simple & Direct Quotation ("I had... you have already...")',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'A miser loses a purse of one hundred rupees, offers ten as reward, then tricks the honest farmer who returns it.',
    vocabularyClues: [
      { index: 1, english: 'miser' },
      { index: 2, english: 'to lose' },
      { index: 3, english: 'announce' },
      { index: 4, english: 'to find' },
      { index: 5, english: 'reward' },
      { index: 6, english: 'already' },
    ],
    grammarTip:
      'Keep narration outside the quotation marks in Past Simple ("announced", "asked", "replied") and use Present Perfect inside for "you have already taken".',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 90, Paragraph 6 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 6]',
  },
  {
    id: 'trans-7',
    paragraphNumber: 7,
    title: 'Paragraph 7 · Anarkali Bazaar, Lahore',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book pp. 90–91 (PDF pp. 96–97)',
    boardReference: 'Board Year Not Printed in Source',
    tenseFocus: 'Present Simple & Superlative Descriptions ("busiest")',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Describes Lahore’s bustling Anarkali Bazaar, late-night shops, street hawkers selling everyday items, and a warning about pickpockets.',
    vocabularyClues: [
      { index: 1, english: 'busiest' },
      { index: 2, english: 'to crowd' },
      { index: 3, english: 'to remain open till late at night' },
      { index: 4, english: 'kind' },
      { index: 5, english: 'recreation' },
      { index: 6, english: 'hawkers' },
      { index: 7, english: 'laces' },
      { index: 8, english: 'clips' },
      { index: 9, english: 'pickpockets' },
      { index: 10, english: 'beware of' },
    ],
    grammarTip:
      'Remember "beware of" always takes "of", and "most" in "busiest" takes "the" ("the busiest bazaar of Lahore").',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 90, Paragraph 7 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 7]',
  },
  {
    id: 'trans-8',
    paragraphNumber: 8,
    title: 'Paragraph 8 · Moral Duty Toward Parents',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 91 (PDF p. 97)',
    boardReference: 'Lahore Board 1982 Group II · 1981 Group II',
    tenseFocus: 'Gerund Subject ("Respecting...") & Present Indefinite',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Explains our moral duty to honour parents who feed, clothe, care for, and educate us so we can serve them in return.',
    vocabularyClues: [
      { index: 1, english: 'to respect' },
      { index: 2, english: 'moral' },
      { index: 3, english: 'duty' },
      { index: 4, english: 'to care' },
      { index: 5, english: 'to feed' },
      { index: 6, english: 'to provide' },
      { index: 7, english: 'comfort' },
    ],
    grammarTip:
      'Opening with "It is our moral duty to respect our parents" or "Respecting parents is..." both work naturally.',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 91, Paragraph 8 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 8]',
  },
  {
    id: 'trans-9',
    paragraphNumber: 9,
    title: 'Paragraph 9 · Two Friends and the Bear',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 91 (PDF p. 97)',
    boardReference: 'Lahore Board 1982 Group I',
    tenseFocus: 'Past Simple Narrative & Indirect Promise ("would help")',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Two travellers promise mutual help, encounter a bear in a forest, one climbs a tree while the other lies still holding his breath.',
    vocabularyClues: [
      { index: 1, english: 'journey' },
      { index: 2, english: 'set off' },
      { index: 3, english: 'to promise' },
      { index: 4, english: 'to help' },
      { index: 5, english: 'bear' },
      { index: 6, english: 'to climb' },
      { index: 7, english: 'to hold breath' },
    ],
    grammarTip:
      'Note the past promise shifts "will help" to "would help" ("promised that they would help each other in trouble").',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 91, Paragraph 9 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 9]',
  },
  {
    id: 'trans-10',
    paragraphNumber: 10,
    title: 'Paragraph 10 · Early Morning Life in Our Village',
    sourceRef: 'Grammar & Composition 9–10, Ch. 3, Book p. 91 (PDF p. 97)',
    boardReference: 'Lahore Board 1982 Group II',
    tenseFocus: 'Past Habitual ("used to" / Past Indefinite)',
    verificationStatus: 'NEEDS TEACHER VERIFICATION',
    summaryCue:
      'Recalls happy village life before moving to the city: waking early, washing up, praying, walking through green fields, resting in shade, and a cool stream.',
    vocabularyClues: [
      { index: 1, english: 'happy' },
      { index: 2, english: 'get up' },
      { index: 3, english: 'offer (confirm "offer prayers" with teacher)' },
      { index: 4, english: 'shade' },
      { index: 5, english: 'stream' },
    ],
    grammarTip:
      'Use Past Simple or "used to" consistently for repeated past routines ("We used to get up early...").',
    teacherUrduPassage:
      '[Teacher Editable Field — Book p. 91, Paragraph 10 Urdu text if authorized for display]',
    teacherApprovedTranslation:
      '[NEEDS TEACHER VERIFICATION — Enter teacher-approved English translation for Paragraph 10]',
  },
];

/**
 * PAIR OF WORDS — FIRST 20 NUMBERED PAIRS ONLY
 * Source: Grammar & Composition 9–10, Ch. 4, Book pp. 128–129 (PDF pp. 134–135)
 * Fresh original example sentences & original challenges.
 */
export const T1_PAIR_OF_WORDS = [
  {
    id: 'pow-1',
    itemNumber: 1,
    wordA: 'affect',
    meaningA: 'Verb — to influence or bring a change in',
    sentenceA: 'Sudden cold weather can affect delicate garden plants.',
    wordB: 'effect',
    meaningB: 'Noun — the result or outcome of an action',
    sentenceB: 'Daily revision had a positive effect on her test score.',
    memoryTip: 'A for Action (affect = verb) · E for End result (effect = noun).',
    challengePrompt: 'Heavy traffic did not ______ our morning arrival at school.',
    correctChoice: 'A',
  },
  {
    id: 'pow-2',
    itemNumber: 2,
    wordA: 'advice',
    meaningA: 'Noun — helpful guidance or recommendation',
    sentenceA: 'Sound advice from an elder helps prevent careless mistakes.',
    wordB: 'advise',
    meaningB: 'Verb — to counsel or recommend a course of action',
    sentenceB: 'Teachers advise students to check spellings before submitting papers.',
    memoryTip: 'AdvICE (noun, ends in -ce) vs AdvISE (verb, ends in -se).',
    challengePrompt: 'I strongly ______ you to prepare a neat revision timetable.',
    correctChoice: 'B',
  },
  {
    id: 'pow-3',
    itemNumber: 3,
    wordA: 'alter',
    meaningA: 'Verb — to change or modify slightly',
    sentenceA: 'We had to alter our picnic date because of rain.',
    wordB: 'altar',
    meaningB: 'Noun — a raised sacred table in a place of worship',
    sentenceB: 'Candles and fresh flowers rested beside the stone altar.',
    memoryTip: 'AltEr = Edit/change · AltAr = sacred tAble.',
    challengePrompt: 'No one can ______ the official examination schedule now.',
    correctChoice: 'A',
  },
  {
    id: 'pow-4',
    itemNumber: 4,
    wordA: 'altogether',
    meaningA: 'Adverb — completely; considering everything',
    sentenceA: 'Skipping breakfast before an exam is altogether unwise.',
    wordB: 'all together',
    meaningB: 'Phrase — everyone or everything in one place at the same time',
    sentenceB: 'The classmates stood all together for their group photograph.',
    memoryTip: 'One word "altogether" = completely; two words "all together" = in a group.',
    challengePrompt: 'Our whole cricket squad walked onto the ground ______.',
    correctChoice: 'B',
  },
  {
    id: 'pow-5',
    itemNumber: 5,
    wordA: 'angel',
    meaningA: 'Noun — a spiritual messenger of God',
    sentenceA: 'Many stories speak of an angel bringing guidance to prophets.',
    wordB: 'angle',
    meaningB: 'Noun — the space between two intersecting lines or viewpoints',
    sentenceB: 'A right angle always measures ninety degrees.',
    memoryTip: 'AngEL = celEstial messenger · AngLE = geometrIc corner (l-e).',
    challengePrompt: 'Draw a forty-five-degree ______ neatly with your protractor.',
    correctChoice: 'B',
  },
  {
    id: 'pow-6',
    itemNumber: 6,
    wordA: 'bale',
    meaningA: 'Noun — a large tightly tied bundle (such as cotton or hay)',
    sentenceA: 'Workers loaded every cotton bale onto the freight truck.',
    wordB: 'bail',
    meaningB: 'Noun — security money paid for temporary release from custody',
    sentenceB: 'The lawyer filed an urgent request for bail before noon.',
    memoryTip: 'Bale = bundle of hay/cotton; Bail = court release.',
    challengePrompt: 'Stacks of dried hay were packed into each square ______.',
    correctChoice: 'A',
  },
  {
    id: 'pow-7',
    itemNumber: 7,
    wordA: 'bare',
    meaningA: 'Adjective — uncovered, plain, or without shoes/covering',
    sentenceA: 'Do not step onto hot pavement with bare feet.',
    wordB: 'bear',
    meaningB: 'Noun/Verb — a large wild mammal; also means to endure',
    sentenceB: 'We spotted a brown bear pacing near the mountain reserve.',
    memoryTip: '"Bare" = uncovered (like bare walls); "Bear" = wild animal or carry weight.',
    challengePrompt: 'Winter stripped the tall orchard trees completely ______.',
    correctChoice: 'A',
  },
  {
    id: 'pow-8',
    itemNumber: 8,
    wordA: 'berth',
    meaningA: 'Noun — a sleeping bunk on a train or ship',
    sentenceA: 'Father booked an upper berth for the overnight train journey.',
    wordB: 'birth',
    meaningB: 'Noun — the beginning of life; emergence of a baby',
    sentenceB: 'Verify your date of birth carefully on the school form.',
    memoryTip: 'bErth = train bEd · bIrth = lIfe beginning.',
    challengePrompt: 'Please bring an official ______ certificate during admission.',
    correctChoice: 'B',
  },
  {
    id: 'pow-9',
    itemNumber: 9,
    wordA: 'beside',
    meaningA: 'Preposition — next to or at the side of',
    sentenceA: 'Keep a glass of water beside your study desk.',
    wordB: 'besides',
    meaningB: 'Preposition/Adverb — in addition to; moreover',
    sentenceB: 'Besides English, we revise science diagrams every evening.',
    memoryTip: 'No -s ("beside") = next to one spot; extra -s ("besides") = extra/in addition.',
    challengePrompt: '______ essays, Term 1 includes ten Urdu-to-English paragraphs.',
    correctChoice: 'B',
  },
  {
    id: 'pow-10',
    itemNumber: 10,
    wordA: 'brake',
    meaningA: 'Noun/Verb — device that slows or stops a wheel or vehicle',
    sentenceA: 'Always check your bicycle brake before riding downhill.',
    wordB: 'break',
    meaningB: 'Verb/Noun — to split into pieces; or a short rest period',
    sentenceB: 'Students relax in the courtyard during the morning break.',
    memoryTip: 'Car brAKE stops motion; Glass brEAKs into pieces.',
    challengePrompt: 'Handle the fragile science beaker gently lest it ______.',
    correctChoice: 'B',
  },
  {
    id: 'pow-11',
    itemNumber: 11,
    wordA: 'cool',
    meaningA: 'Adjective — pleasantly fresh and moderately low in temperature',
    sentenceA: 'A cool evening breeze rustled through the courtyard neem tree.',
    wordB: 'cold',
    meaningB: 'Adjective — uncomfortably or sharply low in temperature',
    sentenceB: 'January mornings in Murree feel bitterly cold.',
    memoryTip: 'Cool = pleasant freshness; Cold = freezing or chilly discomfort.',
    challengePrompt: 'After a warm afternoon, the ______ mountain breeze felt refreshing.',
    correctChoice: 'A',
  },
  {
    id: 'pow-12',
    itemNumber: 12,
    wordA: 'cloth',
    meaningA: 'Noun — unstitched woven fabric or material',
    sentenceA: 'Mother bought soft cotton cloth to stitch summer shirts.',
    wordB: 'clothes',
    meaningB: 'Noun (plural) — finished garments worn on the body',
    sentenceB: 'Children wore neat, clean clothes for the morning assembly.',
    memoryTip: 'Cloth = raw fabric; Clothes = stitched garments.',
    challengePrompt: 'Pack warm woollen ______ before leaving for the northern hills.',
    correctChoice: 'B',
  },
  {
    id: 'pow-13',
    itemNumber: 13,
    wordA: 'cell',
    meaningA: 'Noun — a tiny biological unit, battery unit, or small locked room',
    sentenceA: 'Every living leaf contains thousands of microscopic cells.',
    wordB: 'sell',
    meaningB: 'Verb — to exchange goods or services for money',
    sentenceB: 'Local shopkeepers sell fresh fruit and stationery.',
    memoryTip: 'Cell (starts with C) = chamber / unit; Sell (starts with S) = shop/sale.',
    challengePrompt: 'The corner bookstore plans to ______ past board papers.',
    correctChoice: 'B',
  },
  {
    id: 'pow-14',
    itemNumber: 14,
    wordA: 'compare',
    meaningA: 'Verb — to examine similarities (and differences) between two things',
    sentenceA: 'Let us compare village mornings with busy city routines.',
    wordB: 'contrast',
    meaningB: 'Noun/Verb — a sharp difference between two things',
    sentenceB: 'There is a striking contrast between careless haste and patient work.',
    memoryTip: 'Compare examines how items stand side-by-side; Contrast highlights differences.',
    challengePrompt: 'The poem draws a clear ______ between snowy northern peaks and glowing southern deserts.',
    correctChoice: 'B',
  },
  {
    id: 'pow-15',
    itemNumber: 15,
    wordA: 'device',
    meaningA: 'Noun — a tool, plan, or instrument built for a task',
    sentenceA: 'A solar lamp is a helpful device during power outages.',
    wordB: 'devise',
    meaningB: 'Verb — to invent or carefully plan out a method',
    sentenceB: 'Our study group will devise a smart weekly revision plan.',
    memoryTip: 'DevICE (noun, -ce) vs DevISE (verb, -se) — just like advice/advise!',
    challengePrompt: 'Engineers hope to ______ a cleaner way to filter rainwater.',
    correctChoice: 'B',
  },
  {
    id: 'pow-16',
    itemNumber: 16,
    wordA: 'denied',
    meaningA: 'Verb — declared that a statement or accusation is untrue',
    sentenceA: 'The witness firmly denied seeing anyone near the gate.',
    wordB: 'refused',
    meaningB: 'Verb — declined to accept an offer or carry out a request',
    sentenceB: 'She politely refused extra dessert after dinner.',
    memoryTip: 'Deny = say a claim is false; Refuse = say no to an offer or command.',
    challengePrompt: 'He ______ taking the spare library key without permission.',
    correctChoice: 'A',
  },
  {
    id: 'pow-17',
    itemNumber: 17,
    wordA: 'diary',
    meaningA: 'Noun — a personal notebook for daily thoughts and appointments',
    sentenceA: 'Writing a short diary entry improves English fluency.',
    wordB: 'dairy',
    meaningB: 'Noun/Adjective — a place where milk, butter, and cheese are handled',
    sentenceB: 'Fresh butter and yogurt arrived early from the local dairy.',
    memoryTip: 'dIAry = I record my day; dAIry = milk from a farm.',
    challengePrompt: 'Note tomorrow’s homework inside your school ______.',
    correctChoice: 'A',
  },
  {
    id: 'pow-18',
    itemNumber: 18,
    wordA: 'dew',
    meaningA: 'Noun — tiny water drops formed on cool grass overnight',
    sentenceA: 'Morning dew sparkled across the cricket pitch at sunrise.',
    wordB: 'due',
    meaningB: 'Adjective — owed, scheduled, or caused by something',
    sentenceB: 'The library book is due back on Friday morning.',
    memoryTip: 'Dew = water drops (wet!); Due = owed or caused by.',
    challengePrompt: 'The match was postponed ______ to heavy overnight rain.',
    correctChoice: 'B',
  },
  {
    id: 'pow-19',
    itemNumber: 19,
    wordA: 'die',
    meaningA: 'Verb — to stop living',
    sentenceA: 'Brave deeds keep noble ideals alive long after heroes die.',
    wordB: 'dye',
    meaningB: 'Verb/Noun — to colour fabric or wool using liquid pigment',
    sentenceB: 'The artisan used natural indigo to dye the cotton scarf.',
    memoryTip: 'dIe = end of lIfe; dYe = Yellow/colour pigment.',
    challengePrompt: 'We plan to ______ the faded curtains deep navy blue.',
    correctChoice: 'B',
  },
  {
    id: 'pow-20',
    itemNumber: 20,
    wordA: 'dose',
    meaningA: 'Noun — a measured amount of medicine taken at one time',
    sentenceA: 'Take one measured dose of syrup after breakfast.',
    wordB: 'doze',
    meaningB: 'Verb — to sleep lightly or nod off briefly',
    sentenceB: 'Do not doze during the afternoon grammar lecture.',
    memoryTip: 'doSe = Spoonful of medicine; doZe = Zzz light sleep.',
    challengePrompt: 'Tired commuters sometimes ______ briefly on long bus rides.',
    correctChoice: 'B',
  },
];

/**
 * PREPOSITIONS — FIRST 30 NUMBERED ITEMS UNDER "WORDS FOLLOWED BY APPROPRIATE PREPOSITION"
 * Source: Grammar & Composition 9–10, Ch. 4, Book pp. 110–111 (PDF pp. 116–117)
 * Fresh original example sentences & original quiz prompts.
 */
export const T1_PREPOSITIONS = [
  {
    id: 'prep-1',
    itemNumber: 1,
    headword: 'abide',
    preposition: 'by',
    meaning: 'Follow and respect a rule, promise, or decision',
    example: 'Every student must abide by the library silence rules.',
    memoryTip: 'Pair "abide" with "by" whenever referring to rules or laws.',
    quizPrompt: 'All team members agreed to abide ______ the referee’s decision.',
    options: ['with', 'by', 'on', 'to'],
    correctIndex: 1,
  },
  {
    id: 'prep-2',
    itemNumber: 2,
    headword: 'absent',
    preposition: 'from',
    meaning: 'Away or missing from a class, meeting, or place',
    example: 'Tariq was absent from school because of a mild fever.',
    memoryTip: 'Absent FROM a place (never "in" or "of").',
    quizPrompt: 'Two debaters were absent ______ the morning rehearsal.',
    options: ['from', 'of', 'at', 'by'],
    correctIndex: 0,
  },
  {
    id: 'prep-3',
    itemNumber: 3,
    headword: 'accused',
    preposition: 'of',
    meaning: 'Charged with committing an offence or mistake',
    example: 'Nobody should be accused of wrongdoing without solid proof.',
    memoryTip: 'Accused OF / guilty OF / ashamed OF.',
    quizPrompt: 'The careless driver was accused ______ ignoring the red signal.',
    options: ['for', 'with', 'of', 'from'],
    correctIndex: 2,
  },
  {
    id: 'prep-4',
    itemNumber: 4,
    headword: 'act',
    preposition: 'upon',
    meaning: 'Follow advice, instructions, or a suggestion seriously',
    example: 'Wise learners act upon their parents’ guidance promptly.',
    memoryTip: 'Act UPON advice or counsel.',
    quizPrompt: 'You will succeed if you act ______ your teacher’s advice.',
    options: ['upon', 'in', 'with', 'from'],
    correctIndex: 0,
  },
  {
    id: 'prep-5',
    itemNumber: 5,
    headword: 'agree',
    preposition: 'with',
    meaning: 'Share the same opinion as a person',
    example: 'I completely agree with my study partner on this grammar rule.',
    memoryTip: 'Agree WITH a person · Agree TO a proposal.',
    quizPrompt: 'Do you agree ______ me about revising essays first?',
    options: ['to', 'with', 'on', 'by'],
    correctIndex: 1,
  },
  {
    id: 'prep-6',
    itemNumber: 6,
    headword: 'angry (behaviour/thing)',
    preposition: 'at',
    meaning: 'Annoyed because of someone’s conduct, remark, or event',
    example: 'Our coach was angry at the team’s careless lateness.',
    memoryTip: 'Item #6 vs #7: Angry AT behaviour/thing · Angry WITH a person.',
    quizPrompt: 'The librarian was angry ______ the torn pages left on the desk.',
    options: ['with', 'at', 'for', 'from'],
    correctIndex: 1,
  },
  {
    id: 'prep-7',
    itemNumber: 7,
    headword: 'angry (person)',
    preposition: 'with',
    meaning: 'Displeased with an individual',
    example: 'My elder sister was briefly angry with me for borrowing her pen.',
    memoryTip: 'Item #7: Use "angry with" before a person.',
    quizPrompt: 'Father was angry ______ my cousin for skipping practice.',
    options: ['with', 'at', 'of', 'to'],
    correctIndex: 0,
  },
  {
    id: 'prep-8',
    itemNumber: 8,
    headword: 'appear',
    preposition: 'before',
    meaning: 'Present oneself formally in front of an authority or court',
    example: 'The applicant will appear before the interview panel at nine.',
    memoryTip: 'Appear BEFORE a judge, committee, or officer.',
    quizPrompt: 'Witnesses must appear ______ the magistrate tomorrow morning.',
    options: ['on', 'before', 'with', 'into'],
    correctIndex: 1,
  },
  {
    id: 'prep-9',
    itemNumber: 9,
    headword: 'arrive',
    preposition: 'at',
    meaning: 'Reach a specific building, station, or small place',
    example: 'Our bus arrived at the museum gate right on schedule.',
    memoryTip: 'Arrive AT a station/building · Arrive IN a country or big city.',
    quizPrompt: 'The morning express arrived ______ the railway platform on time.',
    options: ['to', 'at', 'on', 'from'],
    correctIndex: 1,
  },
  {
    id: 'prep-10',
    itemNumber: 10,
    headword: 'ashamed',
    preposition: 'of',
    meaning: 'Feeling embarrassed or guilty about a mistake',
    example: 'He felt deeply ashamed of speaking rudely to a classmate.',
    memoryTip: 'Always pair "ashamed" with "of".',
    quizPrompt: 'No honest student should be ashamed ______ asking a sincere question.',
    options: ['from', 'with', 'of', 'about'],
    correctIndex: 2,
  },
  {
    id: 'prep-11',
    itemNumber: 11,
    headword: 'assure',
    preposition: 'of',
    meaning: 'Promise or convince someone confidently about something',
    example: 'I assure you of my full cooperation during the science fair.',
    memoryTip: 'Assure [person] OF [support/truth].',
    quizPrompt: 'Our captain assured us ______ fair selection in the trials.',
    options: ['of', 'for', 'with', 'on'],
    correctIndex: 0,
  },
  {
    id: 'prep-12',
    itemNumber: 12,
    headword: 'aware',
    preposition: 'of',
    meaning: 'Having clear knowledge or notice of a fact or situation',
    example: 'Every Grade 10 candidate should be aware of the 75-mark paper pattern.',
    memoryTip: 'Aware OF = informed about.',
    quizPrompt: 'Are you aware ______ the updated Term 1 essay syllabus?',
    options: ['for', 'of', 'with', 'to'],
    correctIndex: 1,
  },
  {
    id: 'prep-13',
    itemNumber: 13,
    headword: 'begging (beg)',
    preposition: 'for',
    meaning: 'Asking earnestly or pleading for food, mercy, or help',
    example: 'Stray kittens sat near the kitchen door begging for warm milk.',
    memoryTip: 'Beg FOR help/alms · Beg [someone] FOR pardon.',
    quizPrompt: 'Poor travellers stood outside the inn begging ______ food.',
    options: ['of', 'with', 'for', 'at'],
    correctIndex: 2,
  },
  {
    id: 'prep-14',
    itemNumber: 14,
    headword: 'believe',
    preposition: 'in',
    meaning: 'Have firm faith or trust in a principle or Creator',
    example: 'Students who believe in steady effort rarely panic before exams.',
    memoryTip: 'Believe IN faith, truth, or effort.',
    quizPrompt: 'We strongly believe ______ honesty and hard work.',
    options: ['on', 'with', 'in', 'for'],
    correctIndex: 2,
  },
  {
    id: 'prep-15',
    itemNumber: 15,
    headword: 'belong',
    preposition: 'to',
    meaning: 'Be the rightful property or member of someone or a group',
    example: 'These annotated dictionaries belong to the school reference shelf.',
    memoryTip: 'Belong TO — never "belong with" for ownership.',
    quizPrompt: 'That blue geometry box belongs ______ my younger brother.',
    options: ['with', 'to', 'for', 'of'],
    correctIndex: 1,
  },
  {
    id: 'prep-16',
    itemNumber: 16,
    headword: 'born (to parents)',
    preposition: 'to',
    meaning: 'Used when stating the parents to whom a child is born',
    example: 'A healthy baby girl was born to the young couple last spring.',
    memoryTip: 'Item #16 vs #17: Born TO parents · Born IN a family or place.',
    quizPrompt: 'Twin daughters were born ______ our neighbours last month.',
    options: ['in', 'to', 'of', 'with'],
    correctIndex: 1,
  },
  {
    id: 'prep-17',
    itemNumber: 17,
    headword: 'born (in family/place)',
    preposition: 'in',
    meaning: 'Used when naming a family background, town, or year of birth',
    example: 'Allama Iqbal was born in Sialkot in 1877.',
    memoryTip: 'Item #17: Born IN a city, year, or family.',
    quizPrompt: 'She was born ______ a scholarly family known for hospitality.',
    options: ['to', 'at', 'in', 'from'],
    correctIndex: 2,
  },
  {
    id: 'prep-18',
    itemNumber: 18,
    headword: 'care',
    preposition: 'for',
    meaning: 'Feel affection for, look after, or desire something',
    example: 'Thoughtful citizens care for elderly neighbours in their street.',
    memoryTip: 'Care FOR people/needs (or "take care of").',
    quizPrompt: 'Kind hosts always care ______ the comfort of their guests.',
    options: ['for', 'to', 'at', 'by'],
    correctIndex: 0,
  },
  {
    id: 'prep-19',
    itemNumber: 19,
    headword: 'careful',
    preposition: 'about',
    meaning: 'Paying watchful attention to avoid harm or error',
    example: 'Athletes remain careful about proper sleep and hydration.',
    memoryTip: 'Source p. 111 uses "careful about his health".',
    quizPrompt: 'Be careful ______ checking every verb form in Section A.',
    options: ['to', 'about', 'from', 'into'],
    correctIndex: 1,
  },
  {
    id: 'prep-20',
    itemNumber: 20,
    headword: 'complaint',
    preposition: 'against',
    meaning: 'Formal report of wrongdoing directed toward someone',
    example: 'No one ever lodged a complaint against the courteous clerk.',
    memoryTip: 'Complaint AGAINST a person · Complain ABOUT/OF a problem.',
    quizPrompt: 'Residents filed a written complaint ______ noisy street construction.',
    options: ['against', 'with', 'to', 'by'],
    correctIndex: 0,
  },
  {
    id: 'prep-21',
    itemNumber: 21,
    headword: 'confidence',
    preposition: 'in',
    meaning: 'Firm trust or faith placed in someone’s ability or honesty',
    example: 'Teachers inspire confidence in shy students through encouragement.',
    memoryTip: 'Item #21 vs #22: Confidence IN (noun) · Confident OF (adjective).',
    quizPrompt: 'Our Principal has full confidence ______ the Class 10 prefects.',
    options: ['of', 'in', 'on', 'to'],
    correctIndex: 1,
  },
  {
    id: 'prep-22',
    itemNumber: 22,
    headword: 'confident',
    preposition: 'of',
    meaning: 'Feeling sure about achieving a favourable result',
    example: 'After revising all ten units, Nadia felt confident of strong marks.',
    memoryTip: 'Confident OF success (adjective + of).',
    quizPrompt: 'Having practiced daily, the players are confident ______ victory.',
    options: ['in', 'of', 'on', 'with'],
    correctIndex: 1,
  },
  {
    id: 'prep-23',
    itemNumber: 23,
    headword: 'congratulate',
    preposition: 'on',
    meaning: 'Express warm praise for someone’s success or happy milestone',
    example: 'Let me congratulate you on earning full stars in narration.',
    memoryTip: 'Always "congratulate someone ON an achievement" — never "for" in BISE exams.',
    quizPrompt: 'All classmates congratulated Bilal ______ winning the essay prize.',
    options: ['for', 'at', 'with', 'on'],
    correctIndex: 3,
  },
  {
    id: 'prep-24',
    itemNumber: 24,
    headword: 'conscious',
    preposition: 'of',
    meaning: 'Fully noticing or aware of a situation or fault',
    example: 'Good writers stay conscious of both clarity and punctuation.',
    memoryTip: 'Conscious OF = aware OF.',
    quizPrompt: 'She was well conscious ______ the time limit during the test.',
    options: ['of', 'with', 'for', 'at'],
    correctIndex: 0,
  },
  {
    id: 'prep-25',
    itemNumber: 25,
    headword: 'control',
    preposition: 'over',
    meaning: 'Authority or power to guide or restrain someone or something',
    example: 'Calm breathing helps speakers keep control over nervousness.',
    memoryTip: 'Have control OVER (noun) · Control (verb takes no preposition).',
    quizPrompt: 'A wise captain keeps steady control ______ the team’s discipline.',
    options: ['on', 'over', 'for', 'at'],
    correctIndex: 1,
  },
  {
    id: 'prep-26',
    itemNumber: 26,
    headword: 'dear',
    preposition: 'to',
    meaning: 'Deeply loved, cherished, or precious to someone',
    example: 'Our green homeland is forever dear to every patriotic heart.',
    memoryTip: 'Dear TO someone.',
    quizPrompt: 'Honest friendship remains very dear ______ all of us.',
    options: ['for', 'with', 'to', 'of'],
    correctIndex: 2,
  },
  {
    id: 'prep-27',
    itemNumber: 27,
    headword: 'depend',
    preposition: 'on',
    meaning: 'Rely upon someone or be determined by a factor',
    example: 'Exam success will depend on steady preparation rather than luck.',
    memoryTip: 'Depend ON (or upon) — never "depend at" or "depend with".',
    quizPrompt: 'Young plants depend ______ regular sunlight and clean water.',
    options: ['in', 'on', 'at', 'to'],
    correctIndex: 1,
  },
  {
    id: 'prep-28',
    itemNumber: 28,
    headword: 'delivered',
    preposition: 'to',
    meaning: 'Handed over or carried safely to a recipient',
    example: 'The invitation parcel was delivered to our front gate at noon.',
    memoryTip: 'Deliver something TO a recipient.',
    quizPrompt: 'Notice letters were promptly delivered ______ every parent.',
    options: ['at', 'with', 'to', 'by'],
    correctIndex: 2,
  },
  {
    id: 'prep-29',
    itemNumber: 29,
    headword: 'die (of illness)',
    preposition: 'of',
    meaning: 'Lose life because of a disease or illness',
    example: 'Clean drinking water prevents many patients from dying of cholera.',
    memoryTip: 'Item #29 vs #30: Die OF a disease · Die FOR a noble cause/country.',
    quizPrompt: 'In past centuries, thousands used to die ______ untreated malaria.',
    options: ['from', 'of', 'for', 'with'],
    correctIndex: 1,
  },
  {
    id: 'prep-30',
    itemNumber: 30,
    headword: 'die (for a cause)',
    preposition: 'for',
    meaning: 'Sacrifice one’s life for a country, faith, or noble ideal',
    example: 'Brave defenders stand ready to die for their homeland’s freedom.',
    memoryTip: 'Item #30: Die FOR one’s country or noble cause.',
    quizPrompt: 'True patriots are prepared to live honestly and even die ______ their nation.',
    options: ['of', 'from', 'for', 'by'],
    correctIndex: 2,
  },
];

/**
 * NARRATION — ASSERTIVE SENTENCES ONLY (TERM 1 SYLLABUS)
 * Source: Grammar & Composition 9–10, Ch. 4, Rules 1–3 & 7, Book pp. 123–125 & 127–128
 * Strictly excludes Interrogative (Rule 4), Imperative (Rule 5), and Exclamatory/Optative (Rule 6).
 */
export const T1_NARRATION_RULES = [
  {
    id: 'rule-tense',
    sourceRef: 'Grammar & Composition, Rule 1 (a–e), Book p. 123',
    ruleTitle: '1. Tense Backshift (Past Reporting Verb "said")',
    directRule:
      'Present Indefinite → Past Indefinite | Present Continuous → Past Continuous | Present Perfect → Past Perfect | Past Indefinite → Past Perfect | will/shall → would/should',
    indirectRule: 'Connect the statement with "that" (use "told" if "said to + object" is present).',
    exampleDirect: 'Amina said, "I revise two essays daily."',
    exampleIndirect: 'Amina said that she revised two essays daily.',
  },
  {
    id: 'rule-pronoun',
    sourceRef: 'Grammar & Composition, Rule 2, Book pp. 123–124',
    ruleTitle: '2. Pronoun Changes in Assertive Statements (SON Rule)',
    directRule: '1st person (I, we, my) → Speaker (Subject) | 2nd person (you, your) → Listener (Object) | 3rd person → Unchanged',
    indirectRule: 'Always check both subject pronouns and possessive adjectives ("my", "our", "your").',
    exampleDirect: 'He said to me, "You have completed your summary."',
    exampleIndirect: 'He told me that I had completed my summary.',
  },
  {
    id: 'rule-time',
    sourceRef: 'Grammar & Composition, Rule 3, Book p. 124',
    ruleTitle: '3. Nearness-to-Distance Time & Place Words',
    directRule: 'this · here · now · thus · today · tomorrow · yesterday · last night · ago',
    indirectRule:
      'that · there · then · so · that day · the next day · the day before · the night before · before',
    exampleDirect: 'Farhan said, "I finished my map yesterday."',
    exampleIndirect: 'Farhan said that he had finished his map the day before.',
  },
  {
    id: 'rule-present-future',
    sourceRef: 'Grammar & Composition, Rule 7, Book pp. 127–128',
    ruleTitle: '4. Present / Future Reporting Verb & Universal Truths',
    directRule: 'Reporting verb in Present ("says / has said") or Future ("will say"), OR universal truth',
    indirectRule: 'Retain the original tense inside the reported statement; adjust pronouns as usual.',
    exampleDirect: 'The teacher says, "Honesty builds lasting trust."',
    exampleIndirect: 'The teacher says that honesty builds lasting trust.',
  },
];

export const T1_NARRATION_QUIZ = [
  {
    id: 'nar-1',
    sentenceType: 'Assertive · Present Indefinite → Past Indefinite',
    directSpeech: 'Sana said, "I prefer quiet libraries."',
    options: [
      'Sana said that she prefers quiet libraries.',
      'Sana said that she preferred quiet libraries.',
      'Sana told that I preferred quiet libraries.',
      'Sana said if she preferred quiet libraries.',
    ],
    correctIndex: 1,
    explanation:
      'Past reporting verb "said" shifts Present Indefinite ("prefer") to Past Indefinite ("preferred"), and "I" becomes "she".',
  },
  {
    id: 'nar-2',
    sentenceType: 'Assertive · Present Continuous & Time Shift',
    directSpeech: 'Bilal said, "I am revising Unit 2 today."',
    options: [
      'Bilal said that he was revising Unit 2 that day.',
      'Bilal said that he is revising Unit 2 today.',
      'Bilal told that he was revising Unit 2 that day.',
      'Bilal said that I was revising Unit 2 that day.',
    ],
    correctIndex: 0,
    explanation:
      '"am revising" becomes "was revising", "I" changes to "he", and "today" shifts to "that day".',
  },
  {
    id: 'nar-3',
    sentenceType: 'Assertive · 2nd Person Pronoun Shift',
    directSpeech: 'The mentor said to me, "You write very neat essays."',
    options: [
      'The mentor told me that you wrote very neat essays.',
      'The mentor said me that I write very neat essays.',
      'The mentor told me that I wrote very neat essays.',
      'The mentor told to me that I had written very neat essays.',
    ],
    correctIndex: 2,
    explanation:
      '"said to me" becomes "told me", 2nd person "you" matches listener "me" → "I", and "write" shifts to "wrote".',
  },
  {
    id: 'nar-4',
    sentenceType: 'Assertive · Past Indefinite → Past Perfect',
    directSpeech: 'Zainab said, "I bought a pocket dictionary yesterday."',
    options: [
      'Zainab said that she bought a pocket dictionary yesterday.',
      'Zainab said that she had bought a pocket dictionary the day before.',
      'Zainab told that she has bought a pocket dictionary the day before.',
      'Zainab said that she had bought a pocket dictionary the next day.',
    ],
    correctIndex: 1,
    explanation:
      'Rule 1(d): Past Indefinite ("bought") shifts to Past Perfect ("had bought"), and "yesterday" changes to "the day before".',
  },
  {
    id: 'nar-5',
    sentenceType: 'Assertive · Present Reporting Verb (Rule 7)',
    directSpeech: 'The coach says, "The players have practised hard."',
    options: [
      'The coach says that the players had practised hard.',
      'The coach said that the players have practised hard.',
      'The coach says that the players have practised hard.',
      'The coach tells that the players practised hard.',
    ],
    correctIndex: 2,
    explanation:
      'Rule 7: When the reporting verb ("says") is in the Present tense, the reported tense ("have practised") does not shift back.',
  },
];

/**
 * PRACTICE TESTS & EXAM SIMULATOR — STRICTLY ALIGNED WITH T1 SYLLABUS
 * (Only Unit 1, Unit 2, T1 Prepositions 1–30, T1 Pairs 1–20, Assertive Narration)
 */
export const T1_PRACTICE_TEST = [
  {
    id: 'pt-1',
    category: 'Verb Form · Q-1(a)',
    prompt: 'By the time the bell rang, the students ______ their summary.',
    options: ['finish', 'had finished', 'are finishing', 'will finish'],
    correctIndex: 1,
    explanation:
      'An earlier past action completed before another past moment takes Past Perfect ("had finished").',
  },
  {
    id: 'pt-2',
    category: 'Unit 1 Spelling · Q-1(b)',
    prompt: 'Select the correctly spelled word from the Unit 1 Glossary:',
    options: ['Accountible', 'Accountable', 'Acountable', 'Accountebel'],
    correctIndex: 1,
    explanation: 'From Unit 1 Glossary (p. 6): "Accountable" is spelled A-c-c-o-u-n-t-a-b-l-e.',
  },
  {
    id: 'pt-3',
    category: 'Unit 2 Synonym · Q-1(c)',
    prompt: 'In Unit 2, the word "strive" most nearly means:',
    options: ['Rest quietly', 'Make sincere efforts', 'Drift away', 'Speak loudly'],
    correctIndex: 1,
    explanation: 'From Unit 2 Glossary (p. 18): "strive" means to make great efforts to achieve something.',
  },
  {
    id: 'pt-4',
    category: 'T1 Preposition · Q-1(d)',
    prompt: 'Every citizen should abide ______ traffic laws for public safety.',
    options: ['with', 'by', 'on', 'for'],
    correctIndex: 1,
    explanation: 'Preposition #1 (p. 110): "abide" is followed by "by".',
  },
  {
    id: 'pt-5',
    category: 'T1 Pair of Words · Q-7',
    prompt: 'Always check the bicycle ______ before riding down a steep street.',
    options: ['break', 'brake', 'birch', 'bail'],
    correctIndex: 1,
    explanation: 'Pair #10 (p. 128–129): "brake" is the stopping device on a vehicle.',
  },
  {
    id: 'pt-6',
    category: 'T1 Assertive Narration · Q-6',
    prompt: 'Choose the correct Indirect Assertive statement for: Tariq said, "I will revise Courtesy tomorrow."',
    options: [
      'Tariq said that he will revise Courtesy tomorrow.',
      'Tariq said that he would revise Courtesy the next day.',
      'Tariq asked if he would revise Courtesy the next day.',
      'Tariq told that I would revise Courtesy the next day.',
    ],
    correctIndex: 1,
    explanation:
      'In Assertive speech with "said", "will" shifts to "would", "I" becomes "he", and "tomorrow" changes to "the next day".',
  },
];

export const BISE_EXAM_BLUEPRINT = [
  {
    questionNo: 'Q-1',
    title: 'Objective Paper: Verbs (5), Spellings (4), Meanings (5), Grammar (5)',
    marks: 19,
    timeHint: '20 mins',
    choiceRule: 'Compulsory · 19 MCQs (1 mark each)',
  },
  {
    questionNo: 'Q-2',
    title: 'Short Answer Questions (Units 1 & 2 covered in T1)',
    marks: 10,
    timeHint: '22 mins',
    choiceRule: 'Attempt any 5 out of 8 questions (2 marks each)',
  },
  {
    questionNo: 'Q-3',
    title: 'Translate 1 of 2 Paragraphs into Urdu OR Rewrite in Simple English',
    marks: 8,
    timeHint: '18 mins',
    choiceRule: 'Attempt 1 out of 2 given textbook paragraphs',
  },
  {
    questionNo: 'Q-4',
    title: 'Poem Summary ("My Beloved Pakistan" in T1) OR Stanza Reference to Context',
    marks: 5,
    timeHint: '15 mins',
    choiceRule: 'Attempt Summary OR Stanza Explanation',
  },
  {
    questionNo: 'Q-5',
    title: 'Essay (150–200 words — 5 T1 Topics) OR Paragraph (100–150 words)',
    marks: 15,
    timeHint: '30 mins',
    choiceRule: 'Attempt 1 Essay (of 3) OR 1 Paragraph (of 3)',
  },
  {
    questionNo: 'Q-6',
    title: 'Direct and Indirect Narration (Assertive Only in T1)',
    marks: 5,
    timeHint: '12 mins',
    choiceRule: 'Change any 5 out of 8 sentences into indirect narration',
  },
  {
    questionNo: 'Q-7',
    title: 'Pair of Words in Own Sentences (First 20 pairs in T1)',
    marks: 5,
    timeHint: '12 mins',
    choiceRule: 'Use any 5 out of 8 pairs in your own sentences',
  },
  {
    questionNo: 'Q-8',
    title: 'Urdu-to-English Translation (P1–10 in T1) OR English-Medium Alternative',
    marks: 8,
    timeHint: '16 mins (+5m review)',
    choiceRule: 'Translate 1 Urdu paragraph (or prescribed English-medium alternative)',
  },
];

export const T1_EXAM_SIMULATOR_OBJECTIVE = [
  {
    id: 'sim-1',
    category: 'Verb Form · Q-1(a)',
    prompt: 'It ______ steadily since early morning.',
    options: ['rains', 'rained', 'has been raining', 'will rain'],
    correctIndex: 2,
    explanation: '"Since early morning" requires Present Perfect Continuous ("has been raining").',
  },
  {
    id: 'sim-2',
    category: 'Unit 1 Spelling · Q-1(b)',
    prompt: 'Select the correctly spelled word:',
    options: ['Emancipasion', 'Emancipation', 'Emancipetion', 'Imancipation'],
    correctIndex: 1,
    explanation: 'Unit 1 Glossary (p. 6): E-m-a-n-c-i-p-a-t-i-o-n.',
  },
  {
    id: 'sim-3',
    category: 'Unit 1 Synonym · Q-1(c)',
    prompt: 'The word "elevated" in Unit 1 most nearly means:',
    options: ['Lowered', 'Raised in dignity or rank', 'Hidden', 'Broken'],
    correctIndex: 1,
    explanation: 'Unit 1 Glossary (p. 6): "elevated" means raised to a higher level or status.',
  },
  {
    id: 'sim-4',
    category: 'T1 Preposition · Q-1(d)',
    prompt: 'Good friends always remain confident ______ each other’s honesty.',
    options: ['at', 'with', 'of', 'by'],
    correctIndex: 2,
    explanation: 'Preposition #22 (p. 111): "confident" is followed by "of".',
  },
  {
    id: 'sim-5',
    category: 'Unit 1 -ough Sound · Q-1(d)',
    prompt: 'In which word does "-ough" sound like "oh"?',
    options: ['Tough', 'Though', 'Cough', 'Through'],
    correctIndex: 1,
    explanation: 'Unit 1 (p. 13): "Though" rhymes with "oh", whereas tough ("uff"), cough ("off"), through ("oo").',
  },
];

export {
  MODULE_A_UNIT_EXTRAS,
  MODULE_A_SUMMARY_EXTRAS,
  MODULE_B_ESSAY_EXTRAS,
  MODULE_C_TRANSLATION_EXTRAS,
  MODULE_D_PAIR_EXTRAS,
  MODULE_D_INCORRECT_USAGE_DRILLS,
  MODULE_E_PREP_COMMON_MISTAKES,
  MODULE_E_CORRECTION_DRILLS,
  MODULE_F_NARRATION_EXTRAS,
  MODULE_G_QUICK_REVISION_SHEETS,
} from './englishT1Extras';

