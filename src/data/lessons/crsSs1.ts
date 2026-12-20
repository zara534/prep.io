import { TopicLesson } from './types';

export const CRS_SS1: TopicLesson[] = [
  {
    topicId: '6-1-0',
    readMinutes: 10,
    diagramId: 'crs-timeline-explorer',
    definitions: [
      {
        term: 'Creation Ex Nihilo & Sovereignty of God',
        definition:
          'God brought the entire universe into ordered existence out of nothing ("creatio ex nihilo") solely by His spoken Word ("Let there be…"), declaring all creation good and resting on the seventh day (Gen 1–2).',
      },
      {
        term: 'Imago Dei (Image of God) & Stewardship',
        definition:
          'In Genesis 1:26–28, humanity alone is created in God’s image and likeness (moral sense, reason, spiritual capacity) and commissioned to "be fruitful, multiply, subdue and care for" the Garden of Eden (Gen 2:15).',
      },
      {
        term: 'The Fall & Consequences (Gen 3)',
        definition:
          'Adam and Eve’s wilful disobedience in eating from the forbidden Tree of the Knowledge of Good and Evil fractured harmony between God and humanity, bringing spiritual death, hard labour, pain in childbirth, and expulsion from Eden—yet accompanied by the first promise of redemption (Gen 3:15).',
      },
    ],
    bigIdea:
      'Genesis 1–3 reveals BOTH our astonishing dignity and our deepest dilemma: humans are NOT accidental accidents of nature—we carry God’s royal stamp (Imago Dei) as caretakers of creation! Yet abusing free will through pride and blame-shifting ("The woman you gave me…") broke our harmony with God until redemption restores it.',
    sections: [
      {
        title: '1. The Six Days of Creation & Garden Mandate (Gen 1–2)',
        paragraphs: [
          'Notice the deliberate order—God creates environments (Days 1–3) first, then fills them with inhabitants (Days 4–6):',
        ],
        table: {
          headers: ['Day', 'Environments Created (Days 1–3)', 'Inhabitants Created (Days 4–6)'],
          rows: [
            ['Day 1 vs Day 4', 'Day 1: Light separated from Darkness', 'Day 4: Sun, Moon, and Stars (rulers of day & night)'],
            ['Day 2 vs Day 5', 'Day 2: Firmament/Sky separating Waters above & below', 'Day 5: Birds of the air and Sea creatures'],
            ['Day 3 vs Day 6', 'Day 3: Dry Land (Earth), Seas & Vegetation', 'Day 6: Land Animals & Man/Woman (Imago Dei, crown of creation!)'],
            ['Day 7 (Sabbath)', 'God rested, blessed, and sanctified the seventh day', 'Established the rhythm of worship, rest, and stewardship'],
          ],
        },
      },
      {
        title: '2. Temptation, The Fall & Blame-Shifting (Gen 3)',
        paragraphs: [
          'Trace how temptation unfolds and what lessons WAEC examiners connect to daily moral choices:',
        ],
        bullets: [
          {
            label: 'How the Serpent Distorted Truth',
            detail: 'First sowed doubt ("Did God actually say…?"); then denied God’s warning ("You will NOT surely die"); finally accused God of selfishness ("God knows your eyes will be opened, making you like God").',
          },
          {
            label: 'Immediate Effects of Sin',
            detail: 'Shame & hiding (fig leaves), fear of God’s voice, mutual blame (Adam blamed BOTH Eve and God: "The woman WHOM YOU GAVE me"; Eve blamed the Serpent), loss of Eden.',
          },
          {
            label: 'Distinct Punishments Pronounced (Gen 3:14–19)',
            detail: 'Serpent: crawl on belly & enmity with woman’s offspring (Gen 3:15 Protoevangelium); Woman: pain in childbearing & relational strain; Man/Ground: cursed ground yielding thorns & hard toil ("by the sweat of your face you shall eat bread") until physical return to dust.',
          },
        ],
      },
      {
        title: '3. Watch Out for Genesis 1 vs Genesis 2 Accounts!',
        paragraphs: [
          'Examiners often compare the complementary emphasis of Genesis 1 and Genesis 2:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Cosmic Panorama (Gen 1) vs Intimate Garden (Gen 2)!',
          body: '• Genesis 1 gives the majestic 6-day cosmic order where God speaks ("And God said…") and creates male and female together as the climax.\n• Genesis 2 zooms closely into Eden: God forms Adam intimately from dust and breathes the breath of life (ruach/neshamah), plants Eden, lets Adam name animals (authority/language), and forms Eve from Adam’s rib as an equal helper ("bone of my bones").',
        },
      },
    ],
    examTraps: [
      'Adam was NOT given dominion to exploit or pollute Earth selfishly—Gen 2:15 commands him "to till AND KEEP (steward/care for) it"!',
      'Notice the two creation-day pattern: Sun/Moon/Stars were made on Day 4, NOT Day 1 (Day 1 created Light itself!).',
      'God’s curse fell upon the Serpent and the GROUND, NOT directly upon Adam’s soul—showing God’s mercy alongside justice (Gen 3:15 & tunics of skin in 3:21).',
    ],
    recap: [
      'God created the universe freely and purposefully by His Word out of nothing, declaring it very good.',
      'Humans bear God’s image (Imago Dei) and hold responsible stewardship over creation and institution of marriage.',
      'Disobedience (the Fall) brought alienation from God, guilt, blame-shifting, hard toil, and expulsion from Eden.',
      'Despite judgement, God clothed Adam and Eve and promised victory over evil through the woman’s seed (Gen 3:15).',
    ],
    quiz: [
      {
        id: '6-1-0-q1',
        question: 'In Genesis 1, on which day were the sun, moon, and stars created?',
        options: ['Day 1', 'Day 3', 'Day 4', 'Day 6'],
        correctIndex: 2,
        explanation: 'Light was created on Day 1, whereas the luminaries (sun, moon, stars) were placed in the expanse on Day 4.',
      },
      {
        id: '6-1-0-q2',
        question: 'What does it mean that human beings are created in the "Image of God" (Imago Dei, Gen 1:26–27)?',
        options: [
          'Humans have physical wings like cherubim',
          'Humans possess moral conscience, rationality, free will, and spiritual capacity to represent God’s stewardship on Earth',
          'Humans never need rest or food',
          'Only kings bear God’s image',
        ],
        correctIndex: 1,
        explanation: 'Imago Dei denotes humanity’s spiritual, moral, and relational capacity as God’s earthly stewards.',
      },
      {
        id: '6-1-0-q3',
        question: 'How did Adam respond when God questioned him about eating the forbidden fruit (Gen 3:12)?',
        options: [
          'He confessed immediately with tears and took full blame',
          'He shifted blame onto both Eve and God ("The woman whom You gave to be with me…")',
          'He blamed Cain and Abel',
          'He stayed silent throughout',
        ],
        correctIndex: 1,
        explanation: 'Sin triggered immediate blame-shifting rather than honest repentance.',
      },
      {
        id: '6-1-0-q4',
        question: 'Which statement captures humanity’s environmental responsibility taught in Genesis 2:15?',
        options: [
          'Exploit forests and rivers recklessly because Earth is temporary',
          'Work and carefully protect/steward God’s creation ("to till it and keep it")',
          'Avoid all agriculture completely',
          'Destroy every animal except livestock',
        ],
        correctIndex: 1,
        explanation: 'Biblical stewardship commands responsible cultivation and conservation of God’s Earth.',
      },
      {
        id: '6-1-0-q5',
        question: 'In Genesis 2, how did God signify that Eve was Adam’s equal companion and partner rather than a servant?',
        options: [
          'By forming her from dust far outside Eden',
          'By forming her from Adam’s side/rib—neither head to rule over him nor foot to be trampled',
          'By naming her after the serpent',
          'By barring her from the garden',
        ],
        correctIndex: 1,
        explanation: 'Adam declared "bone of my bones and flesh of my flesh," affirming deep unity and partnership.',
      },
      {
        id: '6-1-0-q6',
        question: 'How did God demonstrate continuing mercy even while sentencing Adam and Eve in Genesis 3?',
        options: [
          'By letting them stay inside Eden forever without consequences',
          'By promising the woman’s offspring would bruise the serpent’s head (Gen 3:15) and making garments of skin to clothe them',
          'By turning the serpent into gold',
          'By erasing the Ten Commandments',
        ],
        correctIndex: 1,
        explanation: 'Genesis 3:15 (the Protoevangelium) and God clothing their shame reveal mercy even within judgement.',
      },
      {
        id: '6-1-0-q7',
        question: 'What distinct honour was bestowed upon the SEVENTH DAY after creation was completed?',
        options: [
          'God created whales on that day',
          'God rested, blessed it, and made it holy (the Sabbath principle)',
          'Adam fell into sin on Day 7',
          'Noah built the ark on Day 7',
        ],
        correctIndex: 1,
        explanation: 'Genesis 2:2–3 establishes the Sabbath pattern of sacred rest and worship.',
      },
      {
        id: '6-1-0-q8',
        question: 'Which moral lesson for society today emerges most directly from the Fall of Adam and Eve?',
        options: [
          'Curiosity is always evil',
          'Accepting personal responsibility and obeying moral boundaries prevents broken trust and blame-shifting',
          'Never listen to spouses',
          'Trees should never be planted in gardens',
        ],
        correctIndex: 1,
        explanation: 'Resisting deception, respecting boundaries, and owning faults honestly rather than shifting blame uphold moral integrity.',
      },
    ],
  },
  {
    topicId: '6-1-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Call of Abraham (Gen 12:1–9)',
        definition:
          'At age 75 in Haran (originally from Ur of the Chaldeans), God commanded Abram to leave his country, kindred, and father’s house to an unknown land—promising him a great nation, personal fame, and global blessing ("in you all families of the earth shall be blessed").',
      },
      {
        term: 'Faith Reckoned as Righteousness (Gen 15:6)',
        definition:
          'Though childless in extreme old age, Abram trusted God’s promise of descendants numerous as the stars—and God credited his trust as righteousness.',
      },
      {
        term: 'Test of Abraham on Mount Moriah (Gen 22)',
        definition:
          'God tested Abraham’s loyalty by asking him to sacrifice Isaac, the long-awaited child of promise. Abraham obeyed completely; God stopped his hand and provided a ram caught in a thicket, earning the place the name Jehovah-Jireh ("The Lord will provide").',
      },
    ],
    bigIdea:
      'Think of Abraham as stepping off a cliff into fog purely on God’s word! Leave your hometown at 75? Believe for a baby at 100? Place Isaac on Mount Moriah’s altar trusting "God Himself will provide"? That is why Scripture crowns Abraham the Father of Faith—showing real faith always moves your feet into obedience!',
    sections: [
      {
        title: '1. Milestones in Abraham’s Journey of Faith',
        paragraphs: [
          'Follow every geographic stop and covenant promise in Abraham’s narrative (Gen 12–22):',
        ],
        table: {
          headers: ['Stage / Passage', 'Event & Location', 'Spiritual & Moral Significance'],
          rows: [
            ['Gen 12:1–9', 'Call at Haran → Shechem → Bethel (built altars)', 'Unconditional obedience; leaving comfort/idolatry to trust God’s unseen guidance'],
            ['Gen 13', 'Peaceful Separation from Lot (Jordan plain vs Canaan hills)', 'Generosity & peacemaking: elder Abraham gave younger Lot first choice to avoid strife!'],
            ['Gen 17', 'Name change (Abram → Abraham; Sarai → Sarah) + Circumcision', '"Father of a multitude"; circumcision marks everlasting covenant identity'],
            ['Gen 18', 'Three visitors at Mamre + Intercession for Sodom', 'Hospitality rewarded; compassionate prayer for the righteous inside wicked cities'],
            ['Gen 21–22', 'Birth of Isaac & Trial on Mount Moriah (Jehovah-Jireh)', 'Total trust that God keeps promises even unto death ("God will provide the lamb")'],
          ],
        },
      },
      {
        title: '2. Comparing Abraham’s Strengths and Human Lapses',
        paragraphs: [
          'WAEC expects honest engagement with Abraham’s entire story—including moments where his faith faltered before growing stronger:',
        ],
        bullets: [
          {
            label: 'Impatience With Hagar (Gen 16)',
            detail: 'Taking Sarah’s Egyptian maid Hagar produced Ishmael and family jealousy—teaching that trying to "help God" via human shortcuts creates lasting conflict.',
          },
          {
            label: 'Courageous Rescue & Tithe to Melchizedek (Gen 14)',
            detail: 'Rescued captive Lot from four kings and refused the king of Sodom’s loot so no mortal could boast "I made Abram rich."',
          },
          {
            label: 'Mount Moriah Lesson ("The Lord Will Provide")',
            detail: 'Isaac asked "Where is the lamb for a burnt offering?" Abraham replied "God will provide for Himself the lamb"—prefiguring God’s own sacrifice of His Son!',
          },
        ],
      },
      {
        title: '3. Watch Out for Shechem vs Bethel vs Mount Moriah!',
        paragraphs: [
          'Place names and specific numbers frequently show up in CRS Objective questions:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Key Names & Numbers in Abraham’s Life!',
          body: '• Left Haran at age 75; Isaac born when Abraham was 100 and Sarah was 90!\n• Nephew’s name: LOT; Wife: SARAI/SARAH; Hagar’s son: ISHMAEL; Promise son: ISAAC.\n• Mount MORIAH = where Isaac was bound ("Jehovah-Jireh" = The Lord will provide)!',
        },
      },
    ],
    examTraps: [
      'God NEVER intended actual human sacrifice on Mount Moriah—it was strictly a TEST of Abraham’s supreme love and trust over his dearest gift, ended by the angel substituting a ram!',
      'Abraham was 75 when called at Haran and 100 when Isaac was born (Ishmael was born when Abraham was 86).',
      'Jehovah-Jireh means "The Lord will provide", NOT "The Lord is my banner" (Jehovah-Nissi under Moses!).',
    ],
    recap: [
      'God called Abraham from Ur/Haran to Canaan with sevenfold promises of land, nationhood, and universal blessing.',
      'Abraham demonstrated faith by leaving home, humility in giving Lot first choice, and obedience on Mount Moriah.',
      'Ishmael’s birth via Hagar illustrates the consequences of impatience rather than waiting on God’s timing.',
      'Jehovah-Jireh commemorates God providing the ram in place of Isaac.',
    ],
    quiz: [
      {
        id: '6-1-1-q1',
        question: 'How old was Abram when God called him to leave Haran for the land of Canaan (Gen 12:4)?',
        options: ['40 years', '75 years', '99 years', '100 years'],
        correctIndex: 1,
        explanation: 'Genesis 12:4 records that Abram was seventy-five years old when he departed from Haran.',
      },
      {
        id: '6-1-1-q2',
        question: 'Why did Abraham allow his younger nephew Lot to pick land first when their herdsmen quarrelled (Gen 13)?',
        options: [
          'Lot threatened Abraham with a sword',
          'To preserve family peace ("Let there be no strife between you and me, for we are kinsmen")',
          'Abraham disliked fertile soil',
          'Lot was older than Abraham',
        ],
        correctIndex: 1,
        explanation: 'Abraham placed peaceful kinship above selfish material gain.',
      },
      {
        id: '6-1-1-q3',
        question: 'Where did Abraham take Isaac to offer him as a burnt offering, and what name did he give the site after God provided the ram?',
        options: [
          'Mount Sinai — Jehovah-Nissi',
          'Mount Carmel — El-Shaddai',
          'Mount Moriah — Jehovah-Jireh ("The Lord will provide")',
          'Beersheba — Bethel',
        ],
        correctIndex: 2,
        explanation: 'Genesis 22:2–14 names the land of Moriah and the altar "The Lord will provide" (Jehovah-Jireh).',
      },
      {
        id: '6-1-1-q4',
        question: 'What physical sign did God institute in Genesis 17 as the outward token of His everlasting covenant with Abraham and his descendants?',
        options: ['Passover lamb', 'Rainbow in the clouds', 'Circumcision of every male at 8 days old', 'Ten stone tablets'],
        correctIndex: 2,
        explanation: 'Genesis 17 establishes circumcision alongside renaming Abram/Sarai to Abraham/Sarah.',
      },
      {
        id: '6-1-1-q5',
        question: 'After defeating the four kings and rescuing Lot, which king-priest blessed Abraham and received a tenth (tithe) from him?',
        options: ['Pharaoh', 'Abimelech', 'Melchizedek, king of Salem', 'Nebuchadnezzar'],
        correctIndex: 2,
        explanation: 'Melchizedek, king of Salem and priest of God Most High, brought bread and wine and blessed Abram (Gen 14:18–20).',
      },
      {
        id: '6-1-1-q6',
        question: 'What moral lesson arises from Sarah and Abraham using Hagar to obtain an heir (Gen 16)?',
        options: [
          'Impatience and bypassing God’s promises through human schemes bring domestic tension and strife',
          'Slavery is always ideal',
          'Prayer never works',
          'Elders must ignore promises',
        ],
        correctIndex: 0,
        explanation: 'Trying to force God’s promise early produced bitterness between Sarah and Hagar.',
      },
      {
        id: '6-1-1-q7',
        question: 'When Abraham interceded for Sodom in Genesis 18, at what minimum number of righteous citizens did God promise to spare the city?',
        options: ['Fifty', 'Twenty', 'Ten', 'One'],
        correctIndex: 2,
        explanation: 'Abraham pleaded respectfully down from fifty to ten righteous people.',
      },
      {
        id: '6-1-1-q8',
        question: 'Which promise in God’s call to Abraham (Gen 12:3) points directly beyond Israel to Christians of all nations?',
        options: [
          '"You shall defeat Pharaoh"',
          '"In you all the families of the earth shall be blessed"',
          '"You shall build Solomon’s temple"',
          '"Your wealth shall stay inside Ur"',
        ],
        correctIndex: 1,
        explanation: 'The universal blessing through Abraham’s seed fulfils God’s salvation plan for all nations (Gal 3:8).',
      },
    ],
  },
  {
    topicId: '6-1-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Biblical Covenant (Hebrew: Berith)',
        definition:
          'A solemn, binding, sacred agreement initiated by God with human partners—establishing mutual obligations, solemn oath/sacrifice, a visible sign, promises for faithfulness, and consequences for betrayal.',
      },
      {
        term: 'Unconditional vs Conditional Covenants',
        definition:
          'Unconditional covenants (Noahic, Abrahamic, Davidic) depend purely on God’s faithful pledge ("I will…"); Conditional covenants (Mosaic/Sinai Law) rest on "IF you obey my voice and keep my covenant…".',
      },
      {
        term: 'New Covenant (Jer 31:31–34 & Luke 22:20)',
        definition:
          'Prophesied by Jeremiah and sealed by Jesus at the Last Supper ("This cup is the new covenant in my blood"): God writes His law directly upon human hearts by the Spirit rather than on external stone tablets!',
      },
    ],
    bigIdea:
      'A Covenant is NOT a casual business contract where two strangers argue terms to protect themselves—it is a solemn relational bond where God takes the initiative to rescue, guide, and adopt a people ("I will be your God, and you shall be my people")!',
    sections: [
      {
        title: '1. Major Biblical Covenants Compared Side-by-Side',
        paragraphs: [
          'Trace how God’s covenant plan unfolds sequentially across Scripture:',
        ],
        table: {
          headers: ['Covenant', 'Key Partner & Scripture', 'Visible Sign / Seal', 'Core Promise & Condition'],
          rows: [
            ['Noahic Covenant', 'Noah & all living creatures (Gen 9:8–17)', 'Rainbow in the clouds', 'Unconditional pledge NEVER again to destroy all flesh by a flood'],
            ['Abrahamic Covenant', 'Abraham & descendants (Gen 12, 15, 17)', 'Circumcision (and smoking firepot Gen 15)', 'Land of Canaan, countless offspring, universal blessing'],
            ['Mosaic / Sinai Covenant', 'Nation of Israel via Moses (Ex 19–24)', 'Sabbath observance & Blood sprinkled at Sinai', 'Conditional ("IF you obey…"): treasured possession, kingdom of priests'],
            ['Davidic Covenant', 'King David (2 Sam 7:12–16)', 'Royal throne / lineage', 'Unconditional pledge of an enduring eternal dynasty culminating in Messiah'],
            ['New Covenant', 'All believers in Christ (Jer 31:31; Luke 22:20)', 'Holy Communion / Blood of Christ & Holy Spirit', 'Law written on hearts, complete forgiveness of sins, direct knowledge of God'],
          ],
        },
      },
      {
        title: '2. Why Did the Old (Sinai) Covenant Give Way to the New Covenant?',
        paragraphs: [
          'Understanding Jeremiah 31 and Hebrews 8 unlocks both Old and New Testament CRS essays:',
        ],
        bullets: [
          {
            label: 'External Law vs Internal Transformation',
            detail: 'Sinai laws carved on stone told people WHAT was right yet gave no inner power to obey, so Israel repeatedly broke the covenant through idolatry and injustice.',
          },
          {
            label: 'Repeated Animal Sacrifices vs Once-for-All Sacrifice',
            detail: 'Temporary bulls and goats pointed ahead to Christ’s decisive, once-for-all sacrificial death sealing eternal forgiveness.',
          },
          {
            label: 'Ethnic Nation vs Universal Family',
            detail: 'Under the New Covenant, salvation embraces Gentiles as well as Jews by faith rather than exclusively through physical descent or circumcision.',
          },
        ],
      },
      {
        title: '3. Watch Out for Covenant Signs!',
        paragraphs: [
          'Objective exams frequently test exact covenant signs one-to-one:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Four Famous Covenant Signs!',
          body: '• Noah → RAINBOW\n• Abraham → CIRCUMCISION\n• Moses / Sinai → SABBATH (and blood of sacrificial oxen)\n• Jesus / New Covenant → BREAD & WINE / CUP ("New covenant in my blood")!',
        },
      },
    ],
    examTraps: [
      'A covenant differs from an ordinary commercial contract because covenants are sacred relational commitments anchored by solemn oath/sacrifice rather than pure profit exchange.',
      'The rainbow was God’s covenant sign to NOAH (all living things), NOT to Moses.',
      'Jeremiah 31:31 promised the New Covenant will be written on HUMAN HEARTS, not stone tablets.',
    ],
    recap: [
      'Biblical covenants are binding sacred relationships initiated by God with visible signs and promises.',
      'Major covenants advance through Noah (rainbow), Abraham (circumcision), Moses/Sinai (Law/Sabbath), David (dynasty), and Christ (New Covenant).',
      'Mosaic covenant was conditional upon obedience ("If you obey…"), whereas Noahic and Abrahamic covenants highlighted unconditional grace.',
      'The New Covenant internalises God’s law on the heart and removes sins permanently through Christ’s blood.',
    ],
    quiz: [
      {
        id: '6-1-2-q1',
        question: 'What visible sign did God set in the sky as the perpetual reminder of the Noahic Covenant?',
        options: ['A pillar of fire', 'A rainbow in the clouds', 'A burning bush', 'Two stone tablets'],
        correctIndex: 1,
        explanation: 'Genesis 9:13 establishes the rainbow as the sign that floodwaters will never again destroy all earth.',
      },
      {
        id: '6-1-2-q2',
        question: 'How does the Mosaic (Sinai) Covenant differ structurally from the Noahic Covenant?',
        options: [
          'Sinai applied only to birds',
          'Sinai was explicitly CONDITIONAL on Israel’s obedience ("If you will obey my voice…"), whereas Noah’s pledge was unconditional',
          'Sinai had no commandments',
          'Noah’s covenant was written on stone',
        ],
        correctIndex: 1,
        explanation: 'Exodus 19:5 explicitly sets obedience as the condition for Israel remaining God’s treasured kingdom of priests.',
      },
      {
        id: '6-1-2-q3',
        question: 'Which Old Testament prophet explicitly foretold a "New Covenant" written upon human hearts rather than stone?',
        options: ['Elijah', 'Amos', 'Jeremiah (Jer 31:31–34)', 'Jonah'],
        correctIndex: 2,
        explanation: 'Jeremiah 31:31–34 is the pivotal Old Testament prophecy of the New Covenant quoted in the New Testament.',
      },
      {
        id: '6-1-2-q4',
        question: 'In Genesis 15, when Abraham fell into a deep sleep, what passed alone between the divided animal halves to show God taking sole responsibility to keep His promise?',
        options: [
          'An angel with a silver trumpet',
          'A smoking firepot and a flaming torch',
          'Noah’s dove',
          'Moses’ bronze serpent',
        ],
        correctIndex: 1,
        explanation: 'Passing alone between cut pieces signified God swearing by Himself to uphold the Abrahamic covenant unconditionally.',
      },
      {
        id: '6-1-2-q5',
        question: 'Which observable weekly sign was uniquely associated with the Mosaic Covenant at Sinai (Ex 31:13–17)?',
        options: ['Observance of the Sabbath', 'Lighting a rainbow', 'Wearing purple robes', 'Fasting forty days yearly'],
        correctIndex: 0,
        explanation: 'Keeping the Sabbath holy served as the perpetual sign between God and Israel at Sinai.',
      },
      {
        id: '6-1-2-q6',
        question: 'At the Last Supper, how did Jesus Christ inaugurate the New Covenant?',
        options: [
          'By circumscribing Mount Sinai',
          'Over the shared cup saying, "This cup is the new covenant in my blood, poured out for you"',
          'By writing new stone tablets',
          'By demanding animal burnt offerings',
        ],
        correctIndex: 1,
        explanation: 'Jesus explicitly fulfilled Jeremiah’s New Covenant promise through His sacrificial death commemorated in the Eucharist.',
      },
      {
        id: '6-1-2-q7',
        question: 'What did God promise King David in the Davidic Covenant (2 Sam 7)?',
        options: [
          'David would live 900 years',
          'His royal house, kingdom, and throne would be established forever—fulfilled ultimately in the Messiah',
          'Israel would return to Egypt',
          'Circumcision would end immediately',
        ],
        correctIndex: 1,
        explanation: '2 Samuel 7 promises an enduring dynasty culminating in Jesus Christ, "Son of David."',
      },
      {
        id: '6-1-2-q8',
        question: 'What moral lesson does God’s covenant faithfulness teach citizens and leaders today?',
        options: [
          'Break promises whenever convenient',
          'Honouring agreements, oaths of office, and mutual trust sustains stable communities',
          'Only written contracts matter without integrity',
          'Never forgive anyone',
        ],
        correctIndex: 1,
        explanation: 'Covenant ethics teach reliability, integrity in leadership pledges, and faithful accountability.',
      },
    ],
  },
  {
    topicId: '6-1-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Call of Moses at the Burning Bush (Ex 3–4)',
        definition:
          'At Mount Horeb (Sinai) while tending Jethro’s sheep, Moses saw a bush burning without being consumed. God revealed His sacred covenant name "I AM WHO I AM" (Yahweh) and commissioned reluctant Moses—giving him Aaron as spokesman and miraculous signs.',
      },
      {
        term: 'The Ten Plagues & First Passover (Ex 7–12)',
        definition:
          'Ten escalating judgements demonstrating Yahweh’s supremacy over Egyptian gods (Nile to blood → frogs → gnats → flies → livestock pestilence → boils → hail → locusts → darkness → Death of Firstborn). On Passover night, unblemished lamb blood smeared on doorposts caused the destroyer to "pass over" Israelite homes.',
      },
      {
        term: 'Exodus & Crossing of the Red Sea (Ex 14–15)',
        definition:
          'Guided by a pillar of cloud by day and fire by night, Moses stretched out his staff to part the Red Sea; Israel crossed on dry ground while pursuing Egyptian chariots drowned, inspiring the Song of Moses and Miriam.',
      },
    ],
    bigIdea:
      'Moses started with FIVE excuses at the Burning Bush ("Who am I?", "What is Your name?", "They won’t believe me", "I am slow of speech", "Send someone else!")—yet God answers excuses not by praising our strength, but by promising His presence ("Certainly I WILL BE WITH YOU")!',
    sections: [
      {
        title: '1. Moses’ Early Training, Call & Ten Plagues Overview',
        paragraphs: [
          'Follow the turning points shaping Moses from a Hebrew baby in a reed basket to Israel’s liberator:',
        ],
        table: {
          headers: ['Stage', 'Biblical Reference', 'Key Details & Significance'],
          rows: [
            ['Preservation & Egyptian Palace', 'Ex 2:1–10', 'Midwives Shiphrah & Puah defied Pharaoh; Moses’ sister Miriam arranged Jochebed (his real mother!) to nurse him'],
            ['Flight to Midian (40 yrs shepherd)', 'Ex 2:11–25', 'Killed Egyptian taskmaster; fled to priest Jethro (Reuel) & married Zipporah'],
            ['Burning Bush at Mount Horeb', 'Ex 3–4', 'Take off sandals (holy ground); Yahweh ("I AM WHO I AM"); staff → serpent, leprous hand, Aaron appointed'],
            ['The Ten Plagues', 'Ex 7–12', 'Systematically discredited Egyptian deities (Nile, sun-god Ra, fertility); climaxed in 10th plague'],
            ['Passover & Red Sea', 'Ex 12–15', 'Passover feast (unleavened bread, bitter herbs, blood on lintel); Red Sea rescue'],
          ],
        },
      },
      {
        title: '2. Passover Ritual & New Testament Fulfilment',
        paragraphs: [
          'Notice how every detail of Exodus 12 carries deep significance for Christians today:',
        ],
        bullets: [
          {
            label: 'Unblemished Lamb & Doorpost Blood',
            detail: 'Blood on the two doorposts and lintel shielded insiders from judgement—foreshadowing Christ as "the Lamb of God" (1 Cor 5:7: "Christ, our Passover lamb, has been sacrificed").',
          },
          {
            label: 'Unleavened Bread & Roasted Meat Eaten in Haste',
            detail: 'Zero time for dough to rise because liberation arrived suddenly; belts fastened, sandals on, staffs in hand!',
          },
          {
            label: 'Wilderness Provision (Ex 16–17)',
            detail: 'Bitter waters of Marah sweetened; Manna (bread from heaven) & Quails; Water struck from the rock at Rephidim (Massah & Meribah).',
          },
        ],
      },
      {
        title: '3. Watch Out for Moses’ Excuses & Jethro vs Aaron!',
        paragraphs: [
          'Keep Moses’ supporting cast and specific plague order distinct:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Key Figures in the Exodus Narrative!',
          body: '• Heroic Hebrew Midwives: SHIPHRAH and PUAH (feared God over Pharaoh’s decree!).\n• Moses’ Father-in-law: JETHRO (Reuel), priest of Midian; Wife: ZIPPORAH; Firstborn son: GERSHOM.\n• Brother & Spokesman: AARON; Sister & Prophetess: MIRIAM.\n• Plague #1: Water turned to BLOOD; Plague #9: Three days of DARKNESS; Plague #10: Death of Egyptian FIRSTBORN.',
        },
      },
    ],
    examTraps: [
      'Moses did NOT go straight from Egypt’s palace to rescue Israel—he spent years hiding as a humble shepherd in Midian learning patience before Mount Horeb!',
      'Pharaoh’s "hardened heart" initially hardened by his OWN stubborn pride before God judicially confirmed his choice.',
      'Israelite homes were spared in the 10th plague ONLY by obedience to the lamb-blood sign on doorposts, NOT simply by ethnicity.',
    ],
    recap: [
      'God preserved infant Moses through courageous women (Jochebed, Miriam, Pharaoh’s daughter, Shiphrah & Puah).',
      'At Mount Horeb’s Burning Bush, God revealed Himself as "I AM" (Yahweh) and overcame Moses’ five excuses.',
      'Ten plagues broke Pharaoh’s resistance and proved Yahweh’s supremacy over Egyptian idols; Passover commemorates Israel’s deliverance.',
      'God parted the Red Sea and sustained Israel in the wilderness with manna, quails, and water from the rock.',
    ],
    quiz: [
      {
        id: '6-1-3-q1',
        question: 'Where did Moses encounter the Burning Bush that was not consumed, and what divine name did God reveal?',
        options: [
          'Mount Carmel — Baal-Zebub',
          'Mount Horeb (Sinai) — "I AM WHO I AM" (Yahweh)',
          'Mount Moriah — Jehovah-Jireh',
          'Goshen — El-Elyon',
        ],
        correctIndex: 1,
        explanation: 'At Mount Horeb ("mountain of God"), God told Moses His memorial name "I AM WHO I AM" (Ex 3:14).',
      },
      {
        id: '6-1-3-q2',
        question: 'Who were the two courageous Hebrew midwives who refused Pharaoh’s order to kill newborn Israelite boys?',
        options: [
          'Miriam and Deborah',
          'Ruth and Naomi',
          'Shiphrah and Puah',
          'Rachel and Leah',
        ],
        correctIndex: 2,
        explanation: 'Exodus 1:15–17 honours Shiphrah and Puah for fearing God and sparing newborn boys.',
      },
      {
        id: '6-1-3-q3',
        question: 'Whom did God appoint to serve as Moses’ spokesman ("mouth") before Pharaoh when Moses complained of slow speech?',
        options: ['Joshua', 'Caleb', 'Aaron, Moses’ brother', 'Jethro'],
        correctIndex: 2,
        explanation: 'God told Moses "Is there not Aaron, your brother, the Levite? I know that he can speak well" (Ex 4:14).',
      },
      {
        id: '6-1-3-q4',
        question: 'What was the decisive TENTH plague that finally forced Pharaoh to release the Israelites?',
        options: [
          'Locusts devouring crops',
          'Three days of thick darkness',
          'Death of every Egyptian firstborn (from Pharaoh’s throne to livestock)',
          'Hail mixed with fire',
        ],
        correctIndex: 2,
        explanation: 'The death of the firstborn (Ex 11–12) broke Pharaoh’s resistance and birthed the Passover.',
      },
      {
        id: '6-1-3-q5',
        question: 'What does the feast of PASSOVER literally commemorate?',
        options: [
          'Moses’ wedding in Midian',
          'God’s destroyer passing over Israelite houses marked with lamb’s blood on the night of Exodus',
          'Crossing the River Jordan into Jericho',
          'Building Solomon’s temple',
        ],
        correctIndex: 1,
        explanation: '"When I see the blood, I will pass over you" (Ex 12:13).',
      },
      {
        id: '6-1-3-q6',
        question: 'Why did Moses originally flee Egypt to Midian before his Burning Bush call?',
        options: [
          'To trade Egyptian spices',
          'After killing an Egyptian taskmaster beating a Hebrew and fearing Pharaoh’s execution',
          'Pharaoh sent him as ambassador',
          'To search for Joseph’s bones',
        ],
        correctIndex: 1,
        explanation: 'Exodus 2:11–15 explains how Moses slew an abusive Egyptian and fled to Midian where he married Zipporah.',
      },
      {
        id: '6-1-3-q7',
        question: 'Which miracle immediately sweetened the undrinkable bitter water at Marah in the wilderness (Ex 15:23–25)?',
        options: [
          'Aaron poured wine into the spring',
          'God showed Moses a tree/log to throw into the water, turning it sweet',
          'Miriam struck the water with a tambourine',
          'Rainfall washed the pool away',
        ],
        correctIndex: 1,
        explanation: 'Moses threw the tree God showed him into the bitter water at Marah and it became potable.',
      },
      {
        id: '6-1-3-q8',
        question: 'Which leadership quality is highlighted when God calls reluctant Moses despite his five excuses?',
        options: [
          'Only eloquent politicians are useful to God',
          'Divine strength equips humble, willing servants even when they feel inadequate',
          'Excuses excuse people from all civic duties',
          'Running away solves oppression permanently',
        ],
        correctIndex: 1,
        explanation: 'God calls and equips ordinary people ("Certainly I will be with you") rather than waiting for self-confident perfection.',
      },
    ],
  },
  {
    topicId: '6-1-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'The Decalogue (Ten Commandments, Ex 20:1–17)',
        definition:
          'The core moral laws spoken directly by God and inscribed on two stone tablets on Mount Sinai, divided into Duties to GOD (Commandments 1–4) and Duties to NEIGHBOURS/SOCIETY (Commandments 5–10).',
      },
      {
        term: 'Two Tablets Structure',
        definition:
          'Commandments 1–4 (No other gods, No graven idols, Do not misuse God’s name, Remember Sabbath) govern vertical reverence toward God; Commandments 5–10 (Honour parents, No murder, No adultery, No stealing, No false witness, No coveting) govern horizontal human justice.',
      },
      {
        term: 'The Golden Calf Incident (Ex 32)',
        definition:
          'While Moses stayed 40 days on Mount Sinai receiving the Law, impatient Israelites pressured Aaron into casting a golden calf idol—causing Moses to shatter the first tablets in righteous anger before interceding for Israel and receiving renewed tablets.',
      },
    ],
    bigIdea:
      'Notice the ORDER in Exodus 20:1–2! God did NOT shout "Obey these 10 rules first, and THEN maybe I’ll rescue you from Egypt!" God said FIRST: "I AM the Lord your God WHO BROUGHT YOU OUT OF EGYPT—THEREFORE have no other gods before Me!" Grace comes FIRST; loving obedience is Israel’s grateful response—summed up by Jesus as Love God + Love Neighbour!',
    sections: [
      {
        title: '1. Complete Breakdown of the Ten Commandments (Ex 20)',
        paragraphs: [
          'Know the exact sequence, category, and modern civic application of all ten:',
        ],
        table: {
          headers: ['#', 'Commandment (Ex 20)', 'Category & Modern Civic Relevance'],
          rows: [
            ['1–2', 'No other gods before Me · No carved idols/images', 'Duties to God: Exclusive loyalty; rejecting materialism/superstition'],
            ['3–4', 'Do not take Lord’s name in vain · Remember the Sabbath holy', 'Duties to God: Reverent speech/oaths; balance of honest work & sacred rest'],
            ['5', 'Honour your father and mother ("the first commandment with a promise!")', 'Bridge to Neighbours: Respecting elders & family stability ("that your days may be long")'],
            ['6–7', 'You shall not murder · You shall not commit adultery', 'Respect for sacred human life & marital fidelity/family purity'],
            ['8–9', 'You shall not steal · You shall not bear false witness', 'Respect for property/anti-corruption & truthful testimony in court/society'],
            ['10', 'You shall not covet your neighbour’s house, spouse, or goods', 'Heart discipline: Tackles greed & envy at the root BEFORE theft/fraud happens!'],
          ],
        },
      },
      {
        title: '2. Golden Calf Crisis & Moses’ Intercession (Ex 32–34)',
        paragraphs: [
          'Observe the contrast between Aaron’s weak leadership and Moses’ selfless intercession:',
        ],
        bullets: [
          {
            label: 'Why the People Built the Golden Calf',
            detail: 'Impatience ("As for this Moses… we do not know what has become of him") and craving visible pagan-style security; Aaron compromised under crowd pressure instead of standing firm.',
          },
          {
            label: 'Moses’ Bold Intercessory Prayer',
            detail: 'When God threatened to wipe out Israel and start anew from Moses alone, Moses refused personal ambition and pleaded: "Blot me out of Your book… forgive their sin!"—a stunning portrait of selfless servant leadership!',
          },
          {
            label: 'Jesus’ Summary of the Decalogue (Matt 22:37–40)',
            detail: 'Jesus distilled Commandments 1–4 into "Love the Lord your God with all your heart, soul, and mind" and Commandments 5–10 into "Love your neighbour as yourself."',
          },
        ],
      },
      {
        title: '3. Watch Out for Commandment #5 & Commandment #10!',
        paragraphs: [
          'Two specific commandments appear disproportionately in WAEC/JAMB questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Special Commandments to Spotlight!',
          body: '• Commandment 5 ("Honour father and mother") is explicitly called by Paul (Eph 6:2) "THE FIRST COMMANDMENT WITH A PROMISE" (long life in the land!).\n• Commandment 10 ("You shall not COVET") is unique because human police cannot see inside your heart—it governs hidden desires and envy before outward crimes even occur!',
        },
      },
    ],
    examTraps: [
      'God gave the Ten Commandments AFTER delivering Israel from slavery at the Red Sea (not before as a price for rescue).',
      'Commandment 5 (Honouring parents) is the first commandment carrying an attached blessing promise.',
      'Aaron succumbed to peer/crowd pressure and falsely excused himself ("I threw gold into the fire, and out came this calf!"), whereas Moses interceded selflessly for the nation.',
    ],
    recap: [
      'The Decalogue sets Israel’s moral foundation on Mount Sinai after Exodus liberation.',
      'Commandments 1–4 govern devotion to God; Commandments 5–10 govern justice, life, marriage, property, truth, and contentment among people.',
      'The Golden Calf reveals the danger of impatience and weak leadership bowing to crowd demands.',
      'Jesus summarised all ten commandments under supreme love for God and practical love for neighbour.',
    ],
    quiz: [
      {
        id: '6-1-4-q1',
        question: 'How are the Ten Commandments naturally divided in Christian Ethics?',
        options: [
          'First 5 for priests, last 5 for kings',
          'Commandments 1–4 govern duties toward GOD; Commandments 5–10 govern duties toward FELLOW HUMANS',
          'Commandments 1–8 for Old Testament, 9–10 for New Testament',
          'First 2 for adults, last 8 for children',
        ],
        correctIndex: 1,
        explanation: 'The two tablets pair vertical duties to God (1–4) with horizontal social/moral duties to neighbours (5–10).',
      },
      {
        id: '6-1-4-q2',
        question: 'Which commandment is described in the New Testament (Eph 6:2) as "the first commandment with a promise"?',
        options: [
          'Do not steal',
          'Remember the Sabbath day',
          'Honour your father and mother ("that your days may be long")',
          'Do not covet',
        ],
        correctIndex: 2,
        explanation: 'Commandment 5 explicitly attaches the promise of longevity and well-being in the land.',
      },
      {
        id: '6-1-4-q3',
        question: 'What makes the TENTH commandment ("You shall not covet") uniquely searching compared to murder or theft?',
        options: [
          'It applies only to kings',
          'It addresses hidden inward greed and envy in the heart before outward crime takes place',
          'It carries no moral weight',
          'It bans owning houses',
        ],
        correctIndex: 1,
        explanation: 'While civil courts punish outward theft or perjury, the tenth commandment convicts inward desire.',
      },
      {
        id: '6-1-4-q4',
        question: 'Who yielded to the impatient Israelites at the foot of Mount Sinai and fashioned the Golden Calf while Moses was delayed?',
        options: ['Joshua', 'Caleb', 'Aaron', 'Hur'],
        correctIndex: 2,
        explanation: 'Exodus 32 records that Aaron collected gold earrings and moulded the golden calf under pressure from the crowd.',
      },
      {
        id: '6-1-4-q5',
        question: 'How did Moses demonstrate selfless servant leadership right after the Golden Calf rebellion (Ex 32:31–32)?',
        options: [
          'He accepted God’s offer to destroy Israel and make Moses alone a great nation',
          'He rejected personal fame and offered to be blotted out of God’s book if God would forgive Israel',
          'He stayed permanently on Mount Sinai',
          'He blamed Joshua',
        ],
        correctIndex: 1,
        explanation: 'Moses pleaded heroically for the people’s pardon rather than seizing selfish advancement.',
      },
      {
        id: '6-1-4-q6',
        question: 'Which specific social problem in Nigeria is directly condemned by the NINTH commandment ("You shall not bear false witness")?',
        options: [
          'Perjury in law courts, character assassination, and spreading malicious rumours',
          'Working six days a week',
          'Respecting elders',
          'Agricultural irrigation',
        ],
        correctIndex: 0,
        explanation: 'Bearing false witness destroys innocent reputations and corrupts judicial justice.',
      },
      {
        id: '6-1-4-q7',
        question: 'In Matthew 22:37–40, how did Jesus summarise the entire Law and Prophets (including the Ten Commandments)?',
        options: [
          'Offer two lambs every morning',
          'Love God wholeheartedly and love your neighbour as yourself',
          'Fast three times weekly',
          'Build tall synagogues',
        ],
        correctIndex: 1,
        explanation: 'Love for God and love for neighbour are the two great pillars hanging all commandments together.',
      },
      {
        id: '6-1-4-q8',
        question: 'What primary failure of leadership is exposed by Aaron’s conduct during the Golden Calf crisis?',
        options: [
          'Praying too loudly',
          'Bowing to popular pressure to commit wrongdoing and refusing personal accountability ("out came this calf")',
          'Refusing to build an altar',
          'Leading too strictly',
        ],
        correctIndex: 1,
        explanation: 'Moral leaders must uphold truth against misguided majority pressure and accept honest responsibility.',
      },
    ],
  },
  {
    topicId: '6-1-5',
    readMinutes: 10,
    definitions: [
      {
        term: 'Joseph’s Early Life & Dreams (Gen 37)',
        definition:
          'Beloved son of Jacob and Rachel gifted a richly ornamented robe (coat of many colours). His two prophetic dreams (brothers’ sheaves bowing; sun, moon, and eleven stars bowing) stoked fraternal envy, leading his brothers to sell him to Ishmaelite/Midianite traders for 20 pieces of silver.',
      },
      {
        term: 'Integrity Under Trial: Potiphar’s House & Prison (Gen 39–40)',
        definition:
          'Sold to Egyptian captain Potiphar, Joseph resisted daily seduction by Potiphar’s wife ("How can I do this great wickedness and sin against God?"), choosing unjust imprisonment over moral compromise—and faithfully interpreted the cupbearer’s and baker’s dreams in prison.',
      },
      {
        term: 'Governor of Egypt & Reconciliation (Gen 41–50)',
        definition:
          'Interpreting Pharaoh’s dreams of 7 fat/lean cows & 7 healthy/blighted ears of corn (7 years of plenty followed by 7 years of severe famine), Joseph rose at age 30 to Vizier/Prime Minister (Zaphenath-paneah), stored grain wisely, tested his brothers, forgave them completely ("You meant evil against me, but God meant it for good"), and settled Jacob’s family in Goshen.',
      },
    ],
    bigIdea:
      'From the pit to Potiphar’s house to prison to Pharaoh’s palace, Joseph never lost his moral compass! Notice what anchored him when nobody from home was watching in Potiphar’s empty house: "How can I sin against GOD?"—AND when he finally held absolute power over the brothers who betrayed him, he chose forgiveness and food over revenge!',
    sections: [
      {
        title: '1. Major Turning Points in Joseph’s Life (Gen 37–50)',
        paragraphs: [
          'Track Joseph’s character growth from teenage tactlessness in Canaan to mature statesman in Egypt:',
        ],
        table: {
          headers: ['Location / Stage', 'Scripture', 'Key Event & Moral Lesson'],
          rows: [
            ['Dothan Pit (Age 17)', 'Gen 37', 'Reuben wanted to spare him; Judah suggested selling him for 20 silver shekels → Envy destroys family unity'],
            ['Potiphar’s Household', 'Gen 39:1–20', 'Refused Potiphar’s wife out of loyalty to master & fear of God → Integrity over short-term pleasure'],
            ['Royal Prison', 'Gen 40', 'Interpreted Cupbearer’s (restored in 3 days) & Baker’s (executed) dreams → Cupbearer forgot him for 2 years!'],
            ['Pharaoh’s Palace (Age 30)', 'Gen 41', 'Interpreted 7 plenty + 7 famine years; stored 20% grain tax → Strategic economic planning & humility ("God will answer")'],
            ['Reconciliation in Goshen', 'Gen 42–50', 'Tested brothers (silver cup in Benjamin’s sack → Judah offered himself!) → Full forgiveness & family restoration'],
          ],
        },
      },
      {
        title: '2. Why Did Joseph Test His Brothers Before Revealing Himself?',
        paragraphs: [
          'Joseph didn’t play cruel mind games—he wisely tested whether the brothers had truly repented after 20 years:',
        ],
        bullets: [
          {
            label: 'Simulating Favouritism Toward Benjamin (Rachel’s Other Son)',
            detail: 'By feeding Benjamin 5× larger portions and slipping the silver divining cup into Benjamin’s sack, Joseph recreated the exact trap from Gen 37: would the brothers abandon Rachel’s younger son again to save themselves?',
          },
          {
            label: 'Judah’s Transformation',
            detail: 'Years earlier Judah suggested selling Joseph; now Judah stepped forward heroically offering HIMSELF as slave in Benjamin’s place so aged Jacob wouldn’t die of grief! Seeing genuine repentance, Joseph wept aloud and revealed himself.',
          },
          {
            label: 'Divine Providence (Gen 45:5–8 & 50:20)',
            detail: '"God sent me before you to preserve life… As for you, you meant evil against me, but God meant it for good!"',
          },
        ],
      },
      {
        title: '3. Watch Out for Specific Names, Ages & Numbers in Joseph’s Story!',
        paragraphs: [
          'Verify these exact details frequently quizzed in Objective CRS papers:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Key Joseph Factsheet!',
          body: '• Sold at age 17 for 20 pieces of silver (thrown into a waterless pit at DOTHAN).\n• Brothers’ roles: REUBEN tried to rescue him; JUDAH proposed selling him (and later offered himself for Benjamin!).\n• Became Prime Minister at age 30; Egyptian name: ZAPHENATH-PANEAH; Wife: ASENATH; Two sons: MANASSEH ("forget hardship") and EPHRAIM ("fruitful in affliction").\n• Family settled in fertile GOSHEN (northeastern Nile delta).',
        },
      },
    ],
    examTraps: [
      'Joseph gave God ALL credit for dream interpretation before Pharaoh ("It is not in me; God will give Pharaoh a favourable answer")—never claiming personal magic!',
      'Notice the two sons’ names: MANASSEH ("God made me forget all my hardship") came FIRST; EPHRAIM ("God made me fruitful in the land of my affliction") came SECOND.',
      'Reuben—NOT Judah—initially convinced the brothers not to shed blood so he could secretly return Joseph to Jacob; Judah later suggested selling him to passing traders.',
    ],
    recap: [
      'Parental favouritism and tactless dreams sparked fraternal envy against 17-year-old Joseph, leading to his sale at Dothan.',
      'Joseph exemplified integrity in Potiphar’s house, diligent service in prison, and humble wisdom before Pharaoh.',
      'Wise famine management (storing 1/5th during seven abundant years) saved Egypt and Canaan.',
      'Seeing his brothers’ genuine repentance through Judah’s sacrifice, Joseph forgave freely and trusted God’s providence (Gen 50:20).',
    ],
    quiz: [
      {
        id: '6-1-5-q1',
        question: 'Which brother persuaded the others NOT to kill Joseph outright, planning secretly to rescue and return him to Jacob?',
        options: ['Simeon', 'Reuben', 'Levi', 'Dan'],
        correctIndex: 1,
        explanation: 'Reuben advised throwing Joseph into an empty pit instead of shedding blood so he could rescue him later (Gen 37:21–22).',
      },
      {
        id: '6-1-5-q2',
        question: 'What was the decisive moral reason Joseph gave when rejecting the advances of Potiphar’s wife (Gen 39:9)?',
        options: [
          'Fear of Pharaoh’s soldiers',
          '"How then can I do this great wickedness, and sin against God?"',
          'He disliked Egyptian food',
          'He wanted a higher salary first',
        ],
        correctIndex: 1,
        explanation: 'Joseph anchored his personal integrity in reverence and accountability before God.',
      },
      {
        id: '6-1-5-q3',
        question: 'What did Pharaoh’s two dreams (seven fat cows eaten by seven gaunt cows; seven plump grain ears swallowed by seven blighted ears) signify?',
        options: [
          'Seven wars followed by seven earthquakes',
          'Seven years of great agricultural abundance followed immediately by seven years of severe famine',
          'Seven Egyptian kings',
          'Seven months of Nile floods',
        ],
        correctIndex: 1,
        explanation: 'Both dreams shared one divine warning: 7 plenty years followed by 7 harsh famine years across Egypt and neighbouring lands.',
      },
      {
        id: '6-1-5-q4',
        question: 'What strategic food-security percentage did Joseph advise Pharaoh to collect and store during the seven years of plenty?',
        options: ['One-tenth (10%)', 'One-fifth (20%)', 'One-half (50%)', 'All 100%'],
        correctIndex: 1,
        explanation: 'Genesis 41:34 records Joseph’s plan to take a fifth (20%) of the harvest during the seven abundant years.',
      },
      {
        id: '6-1-5-q5',
        question: 'Why did Joseph order his silver cup hidden inside young Benjamin’s grain sack?',
        options: [
          'To steal Benjamin’s money',
          'To test whether his older brothers had truly repented or would selfishly abandon Rachel’s youngest son just as they sold Joseph',
          'Because he forgot where he kept his cup',
          'To punish Benjamin for arriving late',
        ],
        correctIndex: 1,
        explanation: 'Testing how they treated favoured Benjamin revealed Judah’s transformed willingness to sacrifice himself rather than break Jacob’s heart.',
      },
      {
        id: '6-1-5-q6',
        question: 'Which fertile region of Egypt did Pharaoh grant to Jacob’s family when they migrated during the famine?',
        options: ['Memphis', 'Thebes', 'The land of Goshen', 'Alexandria'],
        correctIndex: 2,
        explanation: 'Goshen provided rich pastureland ideal for Israelite shepherds.',
      },
      {
        id: '6-1-5-q7',
        question: 'How did Joseph console his terrified brothers after Jacob’s death in Genesis 50:20?',
        options: [
          '"Pay me back the 20 silver pieces with interest"',
          '"As for you, you meant evil against me, but God meant it for good, to bring it about that many people should be kept alive"',
          '"Return immediately to Canaan alone"',
          '"I will imprison Judah for seven years"',
        ],
        correctIndex: 1,
        explanation: 'Joseph attributed his survival and elevation to God’s overruling providence and granted complete forgiveness.',
      },
      {
        id: '6-1-5-q8',
        question: 'What primary warning for Christian parents and guardians comes from Jacob openly favouring Joseph with a special coat?',
        options: [
          'Never buy clothes for children',
          'Visible favouritism among children breeds toxic jealousy, resentment, and broken sibling unity',
          'Dreams should never be remembered',
          'Youngest children must never herd sheep',
        ],
        correctIndex: 1,
        explanation: 'Jacob’s open partiality fuelled hatred among Joseph’s brothers, warning parents to treat children fairly.',
      },
    ],
  },
];
