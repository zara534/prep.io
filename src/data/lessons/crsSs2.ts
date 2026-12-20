import { TopicLesson } from './types';

export const CRS_SS2: TopicLesson[] = [
  {
    topicId: '6-2-0',
    readMinutes: 11,
    diagramId: 'crs-timeline-explorer',
    definitions: [
      {
        term: 'Saul (Israel’s First King)',
        definition:
          'Anointed by Prophet Samuel from Benjamin’s tribe after Israel demanded a king "like other nations." Started promisingly yet was rejected by God for impatient unlawful sacrifice at Gilgal and sparing Amalekite King Agag & choice livestock ("To obey is better than sacrifice").',
      },
      {
        term: 'David ("A Man After God’s Own Heart")',
        definition:
          'Shepherd boy of Bethlehem anointed privately by Samuel; slew Philistine giant Goliath in faith; united Israel with capital Jerusalem; sinned grievously with Bathsheba & Uriah yet demonstrated deep sincere repentance (Psalm 51) when confronted by Prophet Nathan.',
      },
      {
        term: 'Solomon & Division of the Kingdom (931 BC)',
        definition:
          'Requested "an understanding heart to govern" at Gibeon; built the magnificent Jerusalem Temple; yet late-life political marriages turned his heart toward idols—causing the kingdom to split after his death under his harsh son Rehoboam (Judah/Benjamin South) and Jeroboam I (10 Northern tribes of Israel).',
      },
    ],
    bigIdea:
      'Compare how Saul, David, and Solomon handled failure—that explains EVERYTHING in 1–2 Samuel & 1 Kings! When Saul got caught disobeying, he made excuses ("the people kept the best sheep!"). When David got caught by Nathan, he broke down completely ("I have sinned against the Lord!"). Leadership isn’t perfection—it is humble accountability and single-hearted devotion!',
    sections: [
      {
        title: '1. Comparing Israel’s Three United-Monarchy Kings',
        paragraphs: [
          'Contrast strengths, decisive failures, and spiritual legacies across Saul, David, and Solomon:',
        ],
        table: {
          headers: ['King & Tribe', 'Key Achievements', 'Major Sin / Failure', 'Outcome / Lesson'],
          rows: [
            ['Saul (Benjamin)', 'Rallied tribes, rescued Jabesh-gilead, fought Philistines early', 'Presumptuous sacrifice at Gilgal; spared King Agag & Amalekite livestock (1 Sam 15); consulted Witch of Endor', 'Rejected; fell on own sword at Mount Gilboa → "To obey is better than sacrifice"'],
            ['David (Judah)', 'Slew Goliath, captured Jerusalem, spared Saul twice, brought Ark home', 'Adultery with Bathsheba & orchestrated Uriah’s death on battlefront (2 Sam 11)', 'Truly repented via Nathan ("I have sinned"); family strife followed yet dynasty endured'],
            ['Solomon (Judah)', 'Prayed for wisdom (two mothers & living baby), built First Temple, international trade', '700 wives & 300 concubines led him to build shrines for Chemosh & Molech; heavy forced labour/taxes', 'Kingdom torn in two under harsh son Rehoboam (only Judah + Benjamin remained!)'],
          ],
        },
      },
      {
        title: '2. Rehoboam’s Folly & Causes of the 931 BC Split (1 Kings 12)',
        paragraphs: [
          'Following Solomon’s death, northern elders led by Jeroboam met Rehoboam at Shechem requesting tax and forced-labour relief:',
        ],
        bullets: [
          {
            label: 'Elders’ Advice vs Young Friends’ Advice',
            detail: 'Wise Elders urged servant leadership ("Speak good words to them, and they will serve you forever"). Rehoboam rejected elders for arrogant young peers ("My little finger is thicker than my father’s waist; I will discipline you with scorpions!").',
          },
          {
            label: 'Ten Northern Tribes Break Away (Israel)',
            detail: 'Led by Jeroboam I, 10 northern tribes seceded ("To your tents, O Israel!"). Jeroboam promptly set up rival golden calves at Bethel and Dan to keep pilgrims out of Jerusalem—Institutionalising idolatry!',
          },
        ],
      },
      {
        title: '3. Watch Out for Gilgal vs Amalekites vs Gibeon!',
        paragraphs: [
          'Check exact place names and prophetic confrontations:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Who Confronted Which King?',
          body: '• Prophet SAMUEL confronted SAUL over Amalekites ("To obey is better than sacrifice, and to listen than the fat of rams", 1 Sam 15:22).\n• Prophet NATHAN confronted DAVID using the Rich Man’s Ewe Lamb parable ("You are the man!", 2 Sam 12:7).\n• Prophet AHIJAH tore his new cloak into 12 pieces, giving 10 pieces to JEROBOAM to foretell the division of Solomon’s kingdom (1 Kings 11:29–31)!',
        },
      },
    ],
    examTraps: [
      'Saul was rejected TWICE: first at Gilgal for usurping priestly sacrifice, and decisively in 1 Sam 15 for sparing Agag and best livestock against God’s clear command.',
      'Rehoboam ruled the SOUTHERN Kingdom (Judah + Benjamin); Jeroboam ruled the NORTHERN 10 tribes (Israel)—never swap them!',
      'David had TWO chances to kill hunting King Saul (in the cave at En-gedi and sleeping camp at Hachilah) and refused to touch "the Lord’s anointed."',
    ],
    recap: [
      'Israel demanded a human king out of distrust of Samuel’s corrupt sons and desire to imitate neighbours.',
      'Saul fell through impatience, partial obedience, and excuse-making; David stood out for repentance and mercy.',
      'Solomon prayed wisely for justice and built the Temple, yet heavy taxation and foreign idolatry fractured his realm.',
      'Rehoboam’s arrogant rejection of elders’ counsel caused the permanent split into Northern Israel (Jeroboam) and Southern Judah.',
    ],
    quiz: [
      {
        id: '6-2-0-q1',
        question: 'Which famous principle did Prophet Samuel announce when rejecting King Saul for sparing King Agag and Amalekite livestock (1 Sam 15:22)?',
        options: [
          '"A soft answer turns away wrath"',
          '"To obey is better than sacrifice, and to listen than the fat of rams"',
          '"Let justice roll down like waters"',
          '"Ask, and it shall be given to you"',
        ],
        correctIndex: 1,
        explanation: 'Religious rituals cannot substitute for wholehearted obedience to God’s explicit word.',
      },
      {
        id: '6-2-0-q2',
        question: 'Which prophet confronted King David over his sin with Bathsheba and Uriah using the parable of a rich man stealing a poor man’s single ewe lamb?',
        options: ['Samuel', 'Elijah', 'Nathan', 'Ahijah'],
        correctIndex: 2,
        explanation: 'Prophet Nathan pierced David’s conscience with "You are the man!" (2 Sam 12:7), leading David to confess immediately.',
      },
      {
        id: '6-2-0-q3',
        question: 'Where did young King Solomon have a dream in which God offered him anything and he asked for "an understanding mind to govern Your people"?',
        options: ['Gibeon', 'Shechem', 'Mount Carmel', 'Gilgal'],
        correctIndex: 0,
        explanation: '1 Kings 3:5–9 records Solomon’s prayer for discerning wisdom at Gibeon.',
      },
      {
        id: '6-2-0-q4',
        question: 'Which crucial mistake by Rehoboam at Shechem triggered the secession of the ten northern tribes (1 Kings 12)?',
        options: [
          'Reducing taxes too drastically',
          'Ignoring wise elders’ counsel and threatening harsher forced labour ("chastise you with scorpions")',
          'Appointing Jeroboam as High Priest',
          'Closing Jerusalem’s gates to foreigners',
        ],
        correctIndex: 1,
        explanation: 'Rehoboam’s arrogant harshness alienated the exhausted northern tribes immediately.',
      },
      {
        id: '6-2-0-q5',
        question: 'Why did Jeroboam I set up golden calves at Bethel and Dan immediately after becoming king of Northern Israel?',
        options: [
          'To teach livestock farming',
          'To stop northern citizens from travelling to Jerusalem’s Temple in Judah, lest their loyalty return to Rehoboam',
          'Solomon commanded him to do so',
          'Gold was worthless in Samaria',
        ],
        correctIndex: 1,
        explanation: 'Out of political insecurity, Jeroboam invented rival worship centres, leading Israel into chronic idolatry.',
      },
      {
        id: '6-2-0-q6',
        question: 'How did David react when he cut off the corner of King Saul’s robe inside the cave at En-gedi?',
        options: [
          'He ran back to kill Saul immediately',
          'His heart struck him with remorse, and he forbade his men from harming "the Lord’s anointed"',
          'He sent Saul’s robe to Philistia',
          'He crowned himself inside the cave',
        ],
        correctIndex: 1,
        explanation: 'David respected God’s timing and refused to seize the throne through assassination.',
      },
      {
        id: '6-2-0-q7',
        question: 'Which prophet tore a brand-new cloak into twelve pieces and handed ten to Jeroboam to symbolise the coming split of Solomon’s kingdom?',
        options: ['Gad', 'Ahijah of Shiloh', 'Elisha', 'Amos'],
        correctIndex: 1,
        explanation: '1 Kings 11:29–31 describes Prophet Ahijah dramatising the division into 10 northern tribes and 2 southern tribes.',
      },
      {
        id: '6-2-0-q8',
        question: 'What tragic flaw eroded King Solomon’s faithfulness in his later years despite his unmatched early wisdom?',
        options: [
          'Poverty',
          'Excessive taxation, forced labour, and political marriages to foreign wives who turned his heart to idols',
          'Refusal to build the Temple',
          'Military cowardice',
        ],
        correctIndex: 1,
        explanation: '1 Kings 11 notes that Solomon’s foreign wives swayed him into building pagan high places, provoking judgement.',
      },
    ],
  },
  {
    topicId: '6-2-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Elijah the Tishbite (1 Kings 17–21)',
        definition:
          'Bold 9th-century BC prophet during the reign of corrupt King Ahab and Tyrian Queen Jezebel in Northern Israel—defending pure worship of Yahweh against Baal and exposing royal abuse of justice.',
      },
      {
        term: 'Mount Carmel Contest (1 Kings 18)',
        definition:
          'Before wavering Israel ("How long will you go limping between two different opinions?"), Elijah challenged 450 prophets of Baal to call down fire on drenched altars. Baal failed all day; Yahweh consumed Elijah’s water-soaked sacrifice, altar stones, and trench water instantly!',
      },
      {
        term: 'Naboth’s Vineyard (1 Kings 21)',
        definition:
          'When King Ahab coveted Naboth’s ancestral vineyard and Jezebel forged letters framing innocent Naboth for blasphemy so he was stoned to death, Elijah boldly confronted Ahab ("Have you killed, and also taken possession?")—defending rule of law over royal tyranny!',
      },
    ],
    bigIdea:
      'Elijah teaches TWO massive truths: (1) Courage against popular idolatry at Mount Carmel ("If the Lord is God, follow Him!"), AND (2) Moral courage against corrupt political power at Naboth’s Vineyard! Even kings are NOT above God’s law—AND even fearless prophets feel exhausted afterwards (Mount Horeb’s gentle whisper)!',
    sections: [
      {
        title: '1. Four Pivotal Episodes in Elijah’s Ministry',
        paragraphs: [
          'Trace Elijah’s obedience from hidden trust at Cherith to standing alone before kings and false priests:',
        ],
        table: {
          headers: ['Episode & Passage', 'Key Characters / Place', 'Core Spiritual & Social Message'],
          rows: [
            ['1. Drought & Miraculous Provision (1 Kgs 17)', 'Brook Cherith (ravens); Widow of Zarephath in Sidon', 'God sustained Elijah AND a Gentile widow (never-empty flour jar & oil jug; raised her dead son!)'],
            ['2. Contest on Mount Carmel (1 Kgs 18)', 'Elijah vs 450 prophets of Baal & Ahab', 'Water poured 3× over altar; "The Lord, He is God!"; rain returns ending 3½-year drought'],
            ['3. Flight to Mount Horeb (1 Kgs 19)', 'Fleeing Jezebel’s death threat; angel food', 'God wasn’t in wind, earthquake, or fire—but a "still small voice" (gentle whisper); 7,000 faithful remain!'],
            ['4. Naboth’s Vineyard (1 Kgs 21)', 'Ahab, Jezebel, innocent Naboth of Jezreel', 'Condemns abuse of power, perjury, judicial murder, and coveting citizens’ ancestral rights'],
          ],
        },
      },
      {
        title: '2. Socio-Political Courage: Naboth’s Vineyard Today',
        paragraphs: [
          'WAEC regularly connects 1 Kings 21 directly to modern civic integrity and anti-corruption:',
        ],
        bullets: [
          {
            label: 'Why Naboth Refused to Sell Even at Full Price',
            detail: 'Under Mosaic law (Lev 25:23), ancestral land was a sacred trust held from God for future generations—not disposable private merchandise.',
          },
          {
            label: 'How Jezebel Subverted Justice',
            detail: 'She abused royal seals, bribed compliant town elders, hired two worthless false witnesses (mocking the law’s two-witness rule!), and murdered a law-abiding citizen under pious cover of a fast.',
          },
          {
            label: 'Elijah’s Fearless Confrontation',
            detail: 'Prophets weren’t silent palace chaplains; Elijah met Ahab right inside the stolen vineyard pronouncing divine judgement.',
          },
        ],
      },
      {
        title: '3. Watch Out for Obadiah & The "Still Small Voice"!',
        paragraphs: [
          'Note two smaller details often tested in Objective exams:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Overlooked Details in 1 Kings 18–19!',
          body: '• OBADIAH was Ahab’s righteous palace steward who risked his life hiding 100 prophets of the Lord in two caves with bread and water during Jezebel’s purge!\n• At Mount Horeb (Sinai), God gently restored burnt-out Elijah with food/sleep and commissioned three successors: Hazael (king of Syria), Jehu (king of Israel), and ELISHA (prophetic successor)!',
        },
      },
    ],
    examTraps: [
      'The Widow who fed Elijah during the famine lived in ZAREPHATH (Sidon—outside Israel!), showing God’s care even for non-Israelites (cited by Jesus in Luke 4:25–26!).',
      'At Mount Carmel, there were 450 prophets of Baal (plus 400 prophets of Asherah who did not attend the contest directly).',
      'God revealed Himself to discouraged Elijah at Mount Horeb NOT in the mighty wind, earthquake, or fire, but in a STILL SMALL VOICE (gentle whisper).',
    ],
    recap: [
      'Elijah announced a 3½-year drought against Baalism and was sustained by ravens and the Widow of Zarephath.',
      'On Mount Carmel, Yahweh’s fire vindicated true worship over 450 Baal priests and brought rain.',
      'Discouraged by Jezebel’s threat, Elijah met God’s gentle whisper at Horeb and learned 7,000 faithful remained.',
      'At Naboth’s Vineyard, Elijah courageously condemned royal greed, perjury, and judicial murder.',
    ],
    quiz: [
      {
        id: '6-2-1-q1',
        question: 'Which Sidonian town was home to the poor widow whose jar of flour and jug of oil never ran empty while feeding Elijah?',
        options: ['Bethel', 'Zarephath', 'Samaria', 'Jezreel'],
        correctIndex: 1,
        explanation: '1 Kings 17:9–16 records Elijah being sent to a widow at Zarephath in Sidon.',
      },
      {
        id: '6-2-1-q2',
        question: 'Who risked his life inside King Ahab’s own palace by hiding 100 prophets of the Lord in two caves during Queen Jezebel’s persecution?',
        options: ['Naboth', 'Obadiah', 'Micaiah', 'Elisha'],
        correctIndex: 1,
        explanation: 'Obadiah, governor of Ahab’s household, quietly fed and protected 100 prophets (1 Kgs 18:3–4).',
      },
      {
        id: '6-2-1-q3',
        question: 'Why did Elijah order four large jars of water poured THREE TIMES over the altar, wood, and bull on Mount Carmel?',
        options: [
          'To cool down the midday sun',
          'To eliminate any suspicion of hidden fire tricks and prove conclusively that only the true God sent fire',
          'To wash Baal’s prophets',
          'To end the drought immediately before praying',
        ],
        correctIndex: 1,
        explanation: 'Thoroughly drenching the wood and filling the trench proved Yahweh’s consuming fire was unmistakably miraculous.',
      },
      {
        id: '6-2-1-q4',
        question: 'In 1 Kings 19 at Mount Horeb, through which sign did God actually speak to exhausted, discouraged Elijah?',
        options: [
          'A roaring wind splitting rocks',
          'A violent earthquake',
          'Blazing mountain fire',
          'A still small voice (sound of a low whisper)',
        ],
        correctIndex: 3,
        explanation: 'God was not in the dramatic wind, quake, or fire, revealing His intimate presence in a quiet gentle whisper.',
      },
      {
        id: '6-2-1-q5',
        question: 'Why did Naboth refuse King Ahab’s generous offer to buy or exchange his vineyard in Jezreel (1 Kings 21)?',
        options: [
          'He hated all money',
          'Israelite law viewed ancestral family land as a sacred inheritance from God not to be permanently sold away',
          'The vines were poisoned',
          'Jezebel ordered him not to sell',
        ],
        correctIndex: 1,
        explanation: 'Naboth declared, "The Lord forbid that I should give you the inheritance of my fathers."',
      },
      {
        id: '6-2-1-q6',
        question: 'Which specific civic abuses did Jezebel commit to seize Naboth’s vineyard?',
        options: [
          'Fair court valuation and compensation',
          'Forging royal letters, subverting elders, bribing two false witnesses, and judicial murder',
          'Holding a democratic town referendum',
          'Buying another farm elsewhere',
        ],
        correctIndex: 1,
        explanation: '1 Kings 21:8–14 documents forged authority, perjured testimony, and misuse of religious fasts to murder Naboth.',
      },
      {
        id: '6-2-1-q7',
        question: 'Which prophet was Elijah instructed at Mount Horeb to anoint as his prophetic successor?',
        options: ['Amos', 'Hosea', 'Elisha, son of Shaphat', 'Jeremiah'],
        correctIndex: 2,
        explanation: 'God directed Elijah to anoint Elisha of Abel-meholah to succeed him (1 Kgs 19:16–19).',
      },
      {
        id: '6-2-1-q8',
        question: 'What timeless message did Elijah challenge Israel with on Mount Carmel: "How long will you go limping between two different opinions?"',
        options: [
          'Mix Baal worship and Yahweh worship equally',
          'Reject spiritual compromise and make a wholehearted, decisive commitment to the one true God',
          'Avoid worship altogether',
          'Obey whichever king rules',
        ],
        correctIndex: 1,
        explanation: 'Elijah confronted religious syncretism, demanding undivided loyalty to God.',
      },
    ],
  },
  {
    topicId: '6-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Prophet Amos (c. 760 BC)',
        definition:
          'A humble shepherd and dresser of sycamore figs from Tekoa in Southern Judah whom God sent northward to prosperous, corrupt Israel (under King Jeroboam II) to denounce social injustice, bribery, and hypocritical worship.',
      },
      {
        term: 'Social Justice ("Let Justice Roll Down Like Waters")',
        definition:
          'Amos’s signature message (Amos 5:24): wealth and packed church/temple offerings WITHOUT honesty, fair courts, and compassion for the poor offend God ("I hate, I despise your feasts!").',
      },
      {
        term: 'True vs Empty Religion & Confrontation with Amaziah',
        definition:
          'Bethel’s chief priest Amaziah accused Amos of treason and ordered him back to Judah to earn bread; Amos replied boldly that he was NOT a professional prophet-for-hire, but a herdsman irresistibly called by Yahweh.',
      },
    ],
    bigIdea:
      'Think of Amos stepping into Nigeria’s fanciest cathedral or government banquet right in the middle of luxury while poor citizens suffer outside! He thunders one unforgettable warning: God is NOT fooled by loud choir songs, flashy offerings, or extra church services if courts take bribes, merchants cheat scales, and widows get crushed on Monday morning!',
    sections: [
      {
        title: '1. Four Social Evils Condemned by Amos',
        paragraphs: [
          'Jeroboam II’s military boom flooded Samaria with ivory palaces—built on ruthless exploitation of the poor:',
        ],
        table: {
          headers: ['Evil Denounced', 'Amos’s Vivid Charge', 'Modern Equivalent'],
          rows: [
            ['1. Oppression of the Poor', '"Sell the righteous for silver, and the needy for a pair of sandals" (Amos 2:6); lazy elite women ("cows of Bashan") pressuring husbands for luxury', 'Wage theft, predatory loans, exploiting domestic staff'],
            ['2. Judicial Bribery & Perversion', '"Turn justice to wormwood… take a bribe and push aside the needy in the gate" (Amos 5:7, 12)', 'Buying verdicts in court; denying fair hearing to powerless citizens'],
            ['3. Dishonest Commerce', '"Make the ephah small and the shekel great, and deal deceitfully with false balances" (Amos 8:5)', 'Rigged measuring cups in markets, adulterated fuel/goods, impatient for church to end so cheating resumes!'],
            ['4. Hypocritical Worship', '"I hate, I despise your feasts… Take away the noise of your songs! But let justice roll down like waters" (Amos 5:21–24)', 'Lavish religious donations funded by embezzlement & fraud'],
          ],
        },
      },
      {
        title: '2. Amos’s Five Visions & Confrontation at Bethel (Amos 7–8)',
        paragraphs: [
          'God showed Amos five prophetic visions revealing approaching judgement on unrepentant Israel:',
        ],
        bullets: [
          {
            label: 'Visions 1 & 2 (Locusts & Consuming Fire)',
            detail: 'Both stayed by Amos’s compassionate intercession ("O Lord God, please forgive! How can Jacob stand? He is so small!").',
          },
          {
            label: 'Visions 3, 4 & 5 (Plumb Line, Basket of Summer Fruit, Shaken Altar)',
            detail: 'No longer spared: the Plumb Line proves Samaria’s moral wall is crooked; Summer Fruit ("qayits" sounds like "qets" = the END has come!) signals imminent Assyrian exile.',
          },
          {
            label: 'Amos vs Amaziah (Amos 7:10–17)',
            detail: 'Amaziah tried silencing Amos as a paid agitator ("Go eat bread in Judah!"). Amos declared: "I was no prophet, nor a prophet’s son, but I was a herdsman… and the Lord took me and said, ‘Go, prophesy!’"',
          },
        ],
      },
      {
        title: '3. Watch Out for Amos’s Hometown vs Ministry Field!',
        paragraphs: [
          'Do not confuse where Amos was BORN with where God sent him to PREACH:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Southern Shepherd Preaching in the Northern Shrine!',
          body: '• Amos’s Home: TEKOA in JUDAH (South) — worked as a herdsman/shepherd & sycamore-fig dresser.\n• Amos’s Target Audience: BETHEL & SAMARIA in ISRAEL (North) during prosperous King JEROBOAM II’s reign!\n• Quote Check: "Can two walk together, unless they are agreed?" (Amos 3:3) and "Let justice roll down like waters, and righteousness like an ever-flowing stream!" (Amos 5:24).',
        },
      },
    ],
    examTraps: [
      'Amos did NOT condemn genuine worship or music itself—he condemned RELIGIOUS HYPOCRISY divorced from everyday social justice and honesty!',
      'Amos came from Tekoa (JUDAH), yet preached to Northern ISRAEL (Bethel/Samaria) under Jeroboam II.',
      'In Amos 8:11, Amos warned of a coming famine—NOT of bread or water, but "of hearing the words of the Lord!"',
    ],
    recap: [
      'Amos, a Judean shepherd from Tekoa, denounced rampant greed, dishonest trade, and judicial bribery in prosperous Northern Israel.',
      'Amos 5:21–24 teaches that outward religious festivals without justice and righteousness displease God.',
      'Amaziah opposed Amos at Bethel’s royal sanctuary, yet Amos faithfully proclaimed divine judgement.',
      'True religion integrates sincere worship with fairness toward widows, workers, and the poor.',
    ],
    quiz: [
      {
        id: '6-2-2-q1',
        question: 'What was Amos’s secular occupation in Tekoa before God called him to prophesy in Northern Israel?',
        options: [
          'Royal palace priest',
          'Herdsman (shepherd) and dresser of sycamore figs',
          'Military commander',
          'Tax collector',
        ],
        correctIndex: 1,
        explanation: 'Amos 7:14 states plainly: "I was a herdsman and a dresser of sycamore figs."',
      },
      {
        id: '6-2-2-q2',
        question: 'Which famous plea in Amos 5:24 summarises the prophet’s core demand to Israel?',
        options: [
          '"Build taller golden altars at Bethel"',
          '"Let justice roll down like waters, and righteousness like an ever-flowing stream"',
          '"Double your burnt offerings every Sabbath"',
          '"Expel all foreign merchants"',
        ],
        correctIndex: 1,
        explanation: 'Amos demanded active justice and moral integrity in society rather than empty festival rituals.',
      },
      {
        id: '6-2-2-q3',
        question: 'What commercial fraud practised by greedy merchants did Amos expose in Amos 8:5?',
        options: [
          'Giving away free grain',
          'Making the measuring basket (ephah) small, making the weight (shekel) heavy, and rigging balances while impatiently waiting for Sabbaths to end',
          'Closing shops all week',
          'Refusing silver payment',
        ],
        correctIndex: 1,
        explanation: 'Merchants cheated buyers with shrunken measures and weighted scales.',
      },
      {
        id: '6-2-2-q4',
        question: 'Who was the chief priest at Bethel who accused Amos of conspiracy and ordered him back to Judah?',
        options: ['Caiaphas', 'Amaziah', 'Abiathar', 'Pashhur'],
        correctIndex: 1,
        explanation: 'Amaziah, priest of Bethel, reported Amos to King Jeroboam II and tried to silence him (Amos 7:10–13).',
      },
      {
        id: '6-2-2-q5',
        question: 'What did the vision of the PLUMB LINE (Amos 7:7–9) teach about Israel’s moral condition?',
        options: [
          'Samaria’s walls needed bricklayers',
          'Measured against God’s unbending standard of righteousness, Israel stood hopelessly crooked and ripe for judgement',
          'Israel’s economy was perfectly upright',
          'Rain would fall for ten years',
        ],
        correctIndex: 1,
        explanation: 'Just as a builder’s plumb line exposes a leaning wall, God’s justice exposed Israel’s moral corruption.',
      },
      {
        id: '6-2-2-q6',
        question: 'In Amos 8:11, what severe spiritual "famine" did Amos warn God would send upon the land?',
        options: [
          'Famine of rainwater only',
          'Not a famine of bread or thirst for water, but of hearing the words of the Lord',
          'Lack of silver coins',
          'Shortage of sycamore trees',
        ],
        correctIndex: 1,
        explanation: 'Rejecting prophetic warnings leads to tragic spiritual silence where people seek God’s word in vain.',
      },
      {
        id: '6-2-2-q7',
        question: 'Why did Amos call the indulgent wealthy women of Samaria "cows of Bashan" (Amos 4:1)?',
        options: [
          'They farmed cattle peacefully',
          'They lived in pampered luxury while pressuring their husbands to oppress the poor and crush the needy',
          'They lived in rural Tekoa',
          'They fasted weekly',
        ],
        correctIndex: 1,
        explanation: 'Amos used stark imagery to rebuke self-indulgent elites thriving on exploitation of the poor.',
      },
      {
        id: '6-2-2-q8',
        question: 'What central warning does Amos’s message speak to religious leaders and citizens today?',
        options: [
          'Wealth proves moral superiority',
          'Loud religious enthusiasm cannot cover up corruption, rigged business practices, or courtroom injustice',
          'Prayers replace fair wages',
          'Only priests may read Scripture',
        ],
        correctIndex: 1,
        explanation: 'God requires inward honesty, compassion for the weak, and public justice alongside worship.',
      },
    ],
  },
  {
    topicId: '6-2-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Prophet Hosea & Gomer (Hos 1–3)',
        definition:
          '8th-century BC prophet in Northern Israel whose personal tragedy mirrored God’s relationship with Israel: instructed to marry unfaithful Gomer, endure heartbreak, and later buy her back in faithful love—dramatising God’s unbreakable steadfast love (Hebrew: Hesed) despite Israel’s "spiritual adultery" with Baal.',
      },
      {
        term: 'Symbolic Names of Hosea’s Three Children',
        definition:
          '1. JEZREEL ("God scatters" — judgement on Jehu’s bloodshed), 2. LO-RUHAMAH ("Not pitied / No mercy"), 3. LO-AMMI ("Not my people")—each reversed in hope upon restoration ("Ammi = My people; Ruhamah = Pitied", Hos 2:23)!',
      },
      {
        term: 'Steadfast Love Over Empty Sacrifice (Hos 6:6)',
        definition:
          '"For I desire steadfast love (mercy) and not sacrifice, the knowledge of God rather than burnt offerings"—later quoted directly twice by Jesus against cold legalism (Matt 9:13; 12:7).',
      },
    ],
    bigIdea:
      'If Amos is the fiery courtroom prosecutor of God’s JUSTICE, Hosea is the heartbroken husband of God’s MERCY! Even after Gomer abandons Hosea and sinks into slavery, God commands Hosea: "Go buy her back and love her again!"—showing God disciplines sin seriously yet never stops pursuing unfaithful people with redeeming love!',
    sections: [
      {
        title: '1. Hosea’s Family as a Living Parable (Hosea 1–3)',
        paragraphs: [
          'Understand how every member and child’s name carried a sharp prophetic warning—and future hope:',
        ],
        table: {
          headers: ['Symbol / Name', 'Judgement Meaning (Hos 1)', 'Restoration Reversal (Hos 2)'],
          rows: [
            ['Marriage to Gomer', 'Israel committed spiritual harlotry chasing Baal fertility idols instead of Yahweh', 'God will allure Israel back into the wilderness & betroth her forever in faithfulness'],
            ['1st Child: Jezreel', 'Bloodshed of Jehu’s house at Jezreel valley will bring Northern monarchy’s collapse', 'God will "sow" (plant) Israel fruitfully again across the land'],
            ['2nd Child: Lo-ruhamah', '"Not pitied / No mercy" on unrepentant Israel', 'Renamed Ruhamah: "You have received mercy!"'],
            ['3rd Child: Lo-ammi', '"Not my people; and I am not your God"', 'Renamed Ammi: "You are my people!" and Israel replies "You are my God!"'],
          ],
        },
      },
      {
        title: '2. Hosea’s Diagnosis of Israel’s Spiritual Crisis',
        paragraphs: [
          'Hosea identified three root causes behind Northern Israel’s collapse toward Assyrian conquest (722 BC):',
        ],
        bullets: [
          {
            label: '1. "My People Are Destroyed for Lack of Knowledge" (Hos 4:6)',
            detail: 'Priests neglected teaching God’s true character and law, leaving ordinary people chasing superstition and moral decay.',
          },
          {
            label: '2. Shallow, Short-Lived Repentance ("Morning Mist")',
            detail: 'Hos 6:4 compares Israel’s sudden apologies to morning mist and early dew that evaporate as soon as the sun warms up!',
          },
          {
            label: '3. Foreign Alliances Over Trust in God ("Silly Dove")',
            detail: 'Israel fluttered frantically between Egypt and Assyria buying political survival ("Ephraim is a cake not turned", half-baked!) instead of returning humbly to God.',
          },
        ],
      },
      {
        title: '3. Watch Out for Hosea 6:6 & Redemption of Gomer!',
        paragraphs: [
          'Notice how Hosea’s message flows directly into the Gospels and Christian marriage ethics:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Two Essential Hosea Exam Takeaways!',
          body: '• In Hosea 3:2, Hosea redeemed Gomer out of degradation for 15 shekels of silver and barley—illustrating costly forgiving love (grace).\n• Hosea 6:6 ("I desire steadfast love/mercy, not sacrifice") is one of Jesus’ favourite Old Testament verses teaching compassion over ritualism!',
        },
      },
    ],
    examTraps: [
      'Amos emphasised God’s JUSTICE & social fairness, whereas Hosea (preaching shortly after Amos in Northern Israel!) emphasised God’s faithful LOVE (Hesed) and spiritual fidelity.',
      'Do not mix up the three children’s Hebrew names: Jezreel (son), Lo-ruhamah (daughter = No mercy), Lo-ammi (son = Not my people).',
      'Hosea 4:6 ("My people are destroyed for lack of knowledge") refers specifically to spiritual/moral ignorance of God’s covenant ways, NOT mere academic illiteracy!',
    ],
    recap: [
      'Hosea’s painful marriage to unfaithful Gomer vividly symbolised God’s faithful covenant love for unfaithful Israel.',
      'The children’s names—Jezreel, Lo-ruhamah, Lo-ammi—pronounced temporary judgement yet ended with merciful restoration promises.',
      'Hosea exposed priests’ failure to teach knowledge of God, fleeting "morning-dew" repentance, and foolish reliance on Assyria/Egypt.',
      'Hosea 6:6 ("Steadfast love and knowledge of God rather than burnt offerings") forms a bridge straight to Jesus’ ministry.',
    ],
    quiz: [
      {
        id: '6-2-3-q1',
        question: 'What deep theological truth did Hosea’s marriage to unfaithful Gomer and his eventual redemption of her symbolise?',
        options: [
          'Marriage should only last one year',
          'God’s unfailing steadfast love (Hesed) pursuing and restoring unfaithful Israel despite spiritual adultery',
          'Northern Israel would conquer Rome',
          'Priests must never marry',
        ],
        correctIndex: 1,
        explanation: 'Hosea’s personal heartbreak and costly forgiveness mirrored Yahweh’s covenant love toward idolatrous Israel.',
      },
      {
        id: '6-2-3-q2',
        question: 'What did the symbolic name of Hosea’s third child, LO-AMMI, literally mean?',
        options: ['"God scatters"', '"No mercy"', '"Not my people"', '"The Lord is peace"'],
        correctIndex: 2,
        explanation: 'Hosea 1:9 explains: "Call his name Not My People (Lo-ammi), for you are not my people."',
      },
      {
        id: '6-2-3-q3',
        question: 'According to Hosea 6:6 (quoted twice by Jesus), what does God desire far MORE than external burnt offerings?',
        options: [
          'Gold candlesticks',
          'Steadfast love (mercy) and true knowledge of God',
          'Military treaties with Egypt',
          'Tall stone palaces',
        ],
        correctIndex: 1,
        explanation: 'Inner covenant faithfulness, mercy, and genuine knowledge of God matter infinitely more than ritual sacrifices.',
      },
      {
        id: '6-2-3-q4',
        question: 'In Hosea 4:6, why did the prophet declare "My people are destroyed for lack of knowledge"?',
        options: [
          'They had no printing presses',
          'Priests and leaders rejected God’s Word, leaving the nation morally ignorant of His covenant requirements',
          'They couldn’t read Aramaic',
          'Harvests were too large',
        ],
        correctIndex: 1,
        explanation: 'Neglect of spiritual instruction caused moral collapse across Israel.',
      },
      {
        id: '6-2-3-q5',
        question: 'Why did Hosea compare Israel’s shallow religious repentance to "a morning cloud" and "dew that goes early away" (Hos 6:4)?',
        options: [
          'Israel suffered zero rainfall',
          'Their remorse appeared briefly during crisis yet vanished rapidly with zero lasting moral transformation',
          'Dew lasted all afternoon',
          'They worshipped the sun',
        ],
        correctIndex: 1,
        explanation: 'Superficial repentance disappears quickly once danger passes, unlike deep genuine conversion.',
      },
      {
        id: '6-2-3-q6',
        question: 'Which prophet’s child was named LO-RUHAMAH ("Not Pitied / No Mercy")?',
        options: ['Isaiah', 'Amos', 'Hosea', 'Jeremiah'],
        correctIndex: 2,
        explanation: 'Hosea 1:6 records the birth of Hosea and Gomer’s daughter, Lo-ruhamah.',
      },
      {
        id: '6-2-3-q7',
        question: 'In Hosea 7:8, what vivid metaphor described Israel’s compromised, half-hearted foreign alliances and worship?',
        options: [
          'A roaring lion',
          '"A cake not turned" (half-burnt, half-raw) and a silly, senseless dove',
          'An iron ploughshare',
          'A cedar of Lebanon',
        ],
        correctIndex: 1,
        explanation: 'Unbalanced syncretism left Israel spiritually ruined—neither truly faithful nor purely pagan.',
      },
      {
        id: '6-2-3-q8',
        question: 'What crucial Christian virtue for strained marriages and communities is taught by Hosea buying Gomer back in Hosea 3?',
        options: [
          'Immediate permanent revenge',
          'Patient, forgiving, restorative love paired with honest repentance',
          'Ignoring moral boundaries forever',
          'Paying dowries twice',
        ],
        correctIndex: 1,
        explanation: 'Redeeming grace seeks reconciliation and restoration rather than vengeful bitterness.',
      },
    ],
  },
  {
    topicId: '6-2-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Call & Temple Vision of Isaiah (Isa 6)',
        definition:
          'In the year King Uzziah died (740 BC), Isaiah saw the Lord high and lifted up in the Jerusalem Temple surrounded by six-winged seraphim crying "Holy, Holy, Holy!" After a burning coal touched his unclean lips, purified Isaiah answered: "Here am I! Send me."',
      },
      {
        term: 'Holiness of God & Immanuel Sign (Isa 7 & 9)',
        definition:
          'Isaiah’s trademark title for God is "The Holy One of Israel." Facing King Ahaz’s panic during the Syro-Ephraimite crisis, Isaiah urged quiet faith ("If you will not believe, surely you shall not be established") and announced the virgin-born sign IMMANUEL ("God with us") and Prince of Peace (Isa 9:6).',
      },
      {
        term: 'The Suffering Servant (Isa 52:13–53:12)',
        definition:
          'Predicts a righteous Servant despised, rejected, silent like a lamb led to slaughter, pierced for our transgressions ("by His stripes we are healed"), buried with the rich, yet vindicated to justify many—fulfilled vividly in Jesus Christ’s Passion and Resurrection.',
      },
    ],
    bigIdea:
      'Think of Isaiah as the "Eagle-Eyed Prophet of Holiness and Hope"! Before preaching a single word in Chapter 6, Isaiah first stood trembling before God’s blazing holiness ("Woe is me, a man of unclean lips!"). Once cleansed by the altar coal, Isaiah spoke unflinchingly to trembling Judean kings—AND painted the clearest Old Testament portrait of Jesus’ birth (Immanuel) and Cross (Isaiah 53)!',
    sections: [
      {
        title: '1. Four Pillars of Isaiah’s Prophetic Ministry',
        paragraphs: [
          'Connect Isaiah’s call, political counsel in Jerusalem, and messianic prophecies:',
        ],
        table: {
          headers: ['Theme & Scripture', 'Historical Setting', 'Core Theological Message'],
          rows: [
            ['Temple Call & Cleansing (Isa 6)', 'Year King Uzziah died (740 BC)', 'God’s supreme holiness demands confession and cleansing BEFORE service ("Here am I! Send me")'],
            ['Faith Over Political Panic (Isa 7 & 31)', 'Ahaz feared Syria + Israel; Hezekiah faced Assyria', '"In returning and rest you shall be saved; in quietness and trust shall be your strength" (Isa 30:15)'],
            ['Immanuel & Prince of Peace (Isa 7:14; 9:6; 11)', 'Dark days of Judah under siege', 'Promised righteous Davidic King: Wonderful Counsellor, Mighty God, Everlasting Father, Prince of Peace'],
            ['The Suffering Servant (Isa 53)', 'Exile/restoration comfort (Isa 40–55)', 'Vicarious atonement: innocent Servant bears others’ sins silently and heals humanity'],
          ],
        },
      },
      {
        title: '2. Isaiah’s Rebuke of Corrupt Leadership & Empty Religion (Isa 1 & 5)',
        paragraphs: [
          'Like Amos in the North, Isaiah condemned Judah’s elite in the Song of the Vineyard (Isa 5) and Chapter 1:',
        ],
        bullets: [
          {
            label: 'Song of the Vineyard (Isa 5:1–7)',
            detail: 'God planted Judah like a choice vine on fertile hill, expecting sweet grapes of JUSTICE—yet got sour wild grapes of bloodshed and oppression ("Looked for justice, behold bloodshed; for righteousness, behold an outcry!").',
          },
          {
            label: 'Conditional Promise of Cleansing (Isa 1:16–18)',
            detail: '"Wash yourselves; make yourselves clean… cease to do evil, learn to do good; seek justice, defend the orphan, plead for the widow… Though your sins are like scarlet, they shall be as white as snow."',
          },
          {
            label: 'Hezekiah & Sennacherib’s Siege (Isa 36–37)',
            detail: 'Unlike faithless King Ahaz, pious King Hezekiah spread Assyrian king Sennacherib’s threatening letter before the Lord in prayer—and Jerusalem was miraculously delivered!',
          },
        ],
      },
      {
        title: '3. Watch Out for Isaiah’s Signature Details!',
        paragraphs: [
          'Keep these unique Isaiah facts crystal clear for WAEC & JAMB:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Key Isaiah Checkpoints!',
          body: '• Call year: "In the year that King UZZIAH died" (Isa 6:1); Seraphim had SIX wings (2 covered face, 2 covered feet, 2 flew).\n• Signature divine title: "THE HOLY ONE OF ISRAEL".\n• Son’s symbolic names: Shear-jashub ("A remnant shall return") & Maher-shalal-hash-baz.\n• Ethiopian Eunuch was reading ISAIAH 53 when Philip explained Jesus to him in Acts 8!',
        },
      },
    ],
    examTraps: [
      'Isaiah preached primarily in SOUTHERN JUDAH (Jerusalem royal court), whereas Amos and Hosea preached in NORTHERN Israel.',
      'Seraphim in Isaiah 6 had SIX wings (covering face and feet out of reverence), NOT two.',
      'Isaiah 53’s Suffering Servant suffered NOT for his own mistakes, but vicariously ("wounded for OUR transgressions")—and was quoted directly in Acts 8 and 1 Peter 2.',
    ],
    recap: [
      'Isaiah’s call in 740 BC revealed God’s transcendent holiness and required lip-cleansing with an altar coal before commissioning.',
      'Like a choice vineyard yielding wild grapes, Judah’s rulers faced judgement unless they repented, sought justice, and defended orphans/widows.',
      'Isaiah urged kings Ahaz and Hezekiah to trust God above military pacts with Assyria or Egypt.',
      'Isaiah delivered key messianic prophecies: Immanuel (Isa 7:14), Prince of Peace (Isa 9:6), and the Suffering Servant (Isa 53).',
    ],
    quiz: [
      {
        id: '6-2-4-q1',
        question: 'In the year of which Judean king’s death did Isaiah receive his awe-inspiring Temple vision in Isaiah 6?',
        options: ['King David', 'King Uzziah', 'King Josiah', 'King Ahab'],
        correctIndex: 1,
        explanation: 'Isaiah 6:1 explicitly dates the vision: "In the year that King Uzziah died…"',
      },
      {
        id: '6-2-4-q2',
        question: 'What symbolic act purified Isaiah’s self-confessed "unclean lips" so he could answer "Here am I! Send me"?',
        options: [
          'Washing in the River Jordan seven times',
          'A seraph touched his mouth with a burning coal taken with tongs from the altar',
          'Anointing his head with olive oil',
          'Drinking water from Marah',
        ],
        correctIndex: 1,
        explanation: 'The live altar coal signified divine cleansing and pardon of guilt (Isa 6:6–7).',
      },
      {
        id: '6-2-4-q3',
        question: 'What does the messianic sign-name IMMANUEL (Isa 7:14; Matt 1:23) mean?',
        options: ['"The Lord is peace"', '"God with us"', '"Mighty warrior"', '"A remnant returns"'],
        correctIndex: 1,
        explanation: 'Immanuel means "God with us," fulfilled supremely in the incarnation of Jesus Christ.',
      },
      {
        id: '6-2-4-q4',
        question: 'In Isaiah’s "Song of the Vineyard" (Isa 5), what did the Owner expect vs what sour crop did Judah actually produce?',
        options: [
          'Expected gold coins; got silver',
          'Expected justice and righteousness; got bloodshed and a cry of distress',
          'Expected figs; got sycamores',
          'Expected barley; got wheat',
        ],
        correctIndex: 1,
        explanation: 'The vineyard stood for Judah, whose moral corruption yielded bitter fruit of oppression.',
      },
      {
        id: '6-2-4-q5',
        question: 'Which Old Testament chapter did the Ethiopian official read in his chariot before Philip preached Jesus to him (Acts 8:32–35)?',
        options: ['Amos 5', 'Hosea 3', 'Isaiah 53 (The Suffering Servant)', 'Psalm 119'],
        correctIndex: 2,
        explanation: 'Isaiah 53:7–8 ("Like a sheep he was led to the slaughter") pointed directly to Jesus’ atoning Passion.',
      },
      {
        id: '6-2-4-q6',
        question: 'How did pious King Hezekiah respond when Assyrian King Sennacherib sent a threatening letter mocking Jerusalem (Isa 37)?',
        options: [
          'Surrendered gold immediately and worshiped Assyrian gods',
          'Took the letter up to the House of the Lord, spread it before God, and prayed earnestly for deliverance',
          'Fled to Babylon alone',
          'Imprisoned Prophet Isaiah',
        ],
        correctIndex: 1,
        explanation: 'Hezekiah’s humble prayer in faith brought Isaiah’s assurance and miraculous rescue of Jerusalem.',
      },
      {
        id: '6-2-4-q7',
        question: 'What is Prophet Isaiah’s distinctive, recurring title for God throughout his book?',
        options: ['"The God of Rain"', '"The Holy One of Israel"', '"Jehovah-Nissi"', '"The Shepherd of Tekoa"'],
        correctIndex: 1,
        explanation: 'Flowing from the seraphim’s "Holy, Holy, Holy," Isaiah uniquely calls God "The Holy One of Israel" over two dozen times.',
      },
      {
        id: '6-2-4-q8',
        question: 'What moral warning in Isaiah 1:17 challenges modern society alongside religious worship?',
        options: [
          'Multiply sacrifices when stealing',
          '"Learn to do good; seek justice, correct oppression; bring justice to the fatherless, plead the widow’s cause"',
          'Ignore orphans',
          'Avoid public prayer',
        ],
        correctIndex: 1,
        explanation: 'Authentic faith expresses itself through practical mercy and justice for the vulnerable.',
      },
    ],
  },
  {
    topicId: '6-2-5',
    readMinutes: 10,
    definitions: [
      {
        term: 'Call of Jeremiah (Jer 1:4–10)',
        definition:
          'Chosen before birth ("Before I formed you in the womb I knew you") during King Josiah’s 13th year (627 BC). Youthful Jeremiah protested ("I do not know how to speak, for I am only a youth"), yet God touched his mouth and set him over nations to pluck up and to plant.',
      },
      {
        term: 'Temple Sermon & Potter’s House (Jer 7 & 18)',
        definition:
          'Jeremiah shattered Judah’s false security in saying "The temple of the Lord!" like a magic charm while committing theft, murder, and idolatry—warning Jerusalem would fall like Shiloh! At the Potter’s House (Jer 18), clay spoiled on the wheel showed God’s sovereign right to reshape—or judge—any nation based on repentance.',
      },
      {
        term: 'Persecution, Weeping Prophet & New Covenant (Jer 20, 28, 31, 38)',
        definition:
          'Struck and put in stocks by priest Pashhur, opposed by false prophet Hananiah (wooden vs iron yoke), lowered into a muddy cistern by King Zedekiah’s officials and rescued by Ethiopian Ebed-melech—yet left Judah’s brightest hope: the New Covenant written on hearts (Jer 31:31–34)!',
      },
    ],
    bigIdea:
      'Think of Jeremiah as the bravest "Whistleblower in Tears"! Nobody wanted to hear that Babylon would crush Jerusalem, so kings and court priests beat him, burnt his scroll, and dropped him down a muddy well to die! Yet he never sugar-coated truth to please crowds—AND while Jerusalem burned, he bought a plot of family land in faith proclaiming God’s New Covenant!',
    sections: [
      {
        title: '1. Sign-Acts, Sermons & Persecutions of Jeremiah',
        paragraphs: [
          'Trace how Jeremiah combined fearless words with memorable visual object lessons:',
        ],
        table: {
          headers: ['Passage / Sign-Act', 'Object / Action', 'Prophetic Meaning'],
          rows: [
            ['Jer 1:11–14 (2 Visions)', 'Almond branch (shaqed) & Boiling pot facing from the North', 'God WATCHES over His word to perform it swiftly; invasion will spill from the North (Babylon)'],
            ['Jer 7 (Temple Sermon)', 'Standing at Temple gate confronting worshippers', 'God’s house is NOT a "den of robbers"; moral reform—not superstitious bricks—saves a city!'],
            ['Jer 18–19 (Potter & Broken Flask)', 'Soft clay reshaped on wheel vs smashing a hardened clay flask', 'Repentance lets the Potter reshape Judah; stubborn pride ends in irreversible shattering'],
            ['Jer 27–28 (Wooden vs Iron Yoke)', 'Wore ox-yoke bars; false prophet Hananiah snapped wooden yoke', 'Submitting to Babylon preserves life; Hananiah died that year for false peace lies'],
            ['Jer 32 (Buying Field at Anathoth)', 'Bought cousin’s field during Babylonian siege!', 'Tangible faith act proving houses and vineyards WILL be bought again after exile!'],
          ],
        },
      },
      {
        title: '2. Suffering for Truth: Pashhur, King Jehoiakim & Ebed-melech',
        paragraphs: [
          'Notice how Jeremiah’s loyal secretary Baruch and an unexpected foreigner sustained him:',
        ],
        bullets: [
          {
            label: 'King Jehoiakim Burns the Scroll (Jer 36)',
            detail: 'Baruch wrote Jeremiah’s dictated prophecies; King Jehoiakim sliced columns with a penknife and tossed them into the brazier—yet Jeremiah & Baruch rewrote the entire scroll plus more!',
          },
          {
            label: 'Cistern Rescue by Ebed-melech (Jer 38)',
            detail: 'Royal princes sank Jeremiah in Malchiah’s muddy cistern; Ebed-melech, an Ethiopian court official, boldly pleaded with King Zedekiah and lowered old rags & ropes to rescue Jeremiah!',
          },
          {
            label: 'Individual Responsibility & New Covenant (Jer 31:29–34)',
            detail: 'Cancelled the fatalistic excuse "Fathers ate sour grapes, children’s teeth are set on edge"—each person stands accountable for their own sin under the inward New Covenant!',
          },
        ],
      },
      {
        title: '3. Watch Out for Jeremiah’s Loyalty vs False Prophets!',
        paragraphs: [
          'Examiners love contrasting true prophet Jeremiah against crowd-pleasing court prophet Hananiah:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'True Prophet vs False Crowd-Pleasers!',
          body: '• False prophets (like HANANIAH in Jer 28) cried "Peace, peace!" when there was NO peace, flattering kings for popularity.\n• True prophet JEREMIAH spoke unpopular truth about accountability and exile, wept for his people ("O that my head were waters!"), yet never abandoned them—staying behind with the devastated remnant rather than taking Babylonian VIP rewards!',
        },
      },
    ],
    examTraps: [
      'Jeremiah was from ANATHOTH (a priestly town in Benjamin just north of Jerusalem) and ministered right up to AND after Jerusalem’s 586 BC fall.',
      'An Ethiopian official named EBED-MELECH (NOT Baruch!) rescued Jeremiah from the muddy cistern using padded rags and ropes.',
      'Jeremiah 31:29–30 explicitly rejected generational blame-shifting ("sour grapes"), affirming personal moral responsibility alongside the New Covenant.',
    ],
    recap: [
      'Called before birth despite feeling "only a youth," Jeremiah boldly proclaimed both judgement and future restoration.',
      'His Temple Sermon warned that religious buildings cannot protect unrepentant oppression and dishonesty.',
      'Through dramatic object lessons (Potter’s wheel, smashed flask, yoke bars, buying Anathoth land), Jeremiah taught accountability and hope.',
      'Enduring beatings, scroll-burning, and a muddy cistern, he delivered the landmark prophecy of the New Covenant written on human hearts.',
    ],
    quiz: [
      {
        id: '6-2-5-q1',
        question: 'What personal excuse did Jeremiah offer when God revealed He had appointed him a prophet to the nations before birth (Jer 1:6)?',
        options: [
          '"I am too old to travel"',
          '"Ah, Lord God! Behold, I do not know how to speak, for I am only a youth"',
          '"I belong to the tribe of Gad"',
          '"I prefer farming figs"',
        ],
        correctIndex: 1,
        explanation: 'Young Jeremiah felt inexperienced and inadequate in speech, yet God touched his mouth and promised presence.',
      },
      {
        id: '6-2-5-q2',
        question: 'In Jeremiah’s Temple Sermon (Jer 7), what false belief did he dismantle when calling the Temple "a den of robbers"?',
        options: [
          'That God lived only in Sinai',
          'The superstitious notion that chanting "The Temple of the Lord!" kept Jerusalem safe despite theft, murder, and idolatry outside',
          'That Levites sang too softly',
          'That Solomon never built a temple',
        ],
        correctIndex: 1,
        explanation: 'Religious rituals and sacred architecture cannot shield a society practising injustice and deceit.',
      },
      {
        id: '6-2-5-q3',
        question: 'What two visions immediately followed Jeremiah’s call in Jeremiah 1:11–14?',
        options: [
          'A golden lampstand and two olive trees',
          'A rod/branch of an almond tree (watching over His word) and a boiling pot tilted away from the North',
          'Seven fat cows and seven gaunt cows',
          'Locusts and a plumb line',
        ],
        correctIndex: 1,
        explanation: 'The almond tree ("watchful") showed God swiftly fulfilling His word; the boiling pot signified invasion from the North (Babylon).',
      },
      {
        id: '6-2-5-q4',
        question: 'Who bravely intervened with King Zedekiah and used old rags and ropes to pull Jeremiah out of the muddy cistern (Jer 38)?',
        options: ['Baruch the scribe', 'Pashhur the priest', 'Ebed-melech the Ethiopian official', 'King Jehoiakim'],
        correctIndex: 2,
        explanation: 'Ebed-melech, a compassionate Cushite/Ethiopian official, risked royal favour to rescue Jeremiah from death in the mud.',
      },
      {
        id: '6-2-5-q5',
        question: 'What hopeful message did Jeremiah dramatically enact by buying his cousin Hanamel’s field in Anathoth EVEN while Babylon besieged Jerusalem (Jer 32)?',
        options: [
          'Real estate prices were booming during siege',
          'Unshakeable faith that after exile, God would restore Israel so normal property, homes, and vineyards would thrive again',
          'He planned to sell it to Nebuchadnezzar',
          'He forgot Babylon was outside the walls',
        ],
        correctIndex: 1,
        explanation: 'Investing in besieged land sealed God’s promise of future national restoration.',
      },
      {
        id: '6-2-5-q6',
        question: 'What did the Potter reshaping marred clay on his wheel (Jer 18) symbolise?',
        options: [
          'Judah was forced like robots with zero choice',
          'God holds sovereign authority to reshape a nation’s destiny—turning judgement into mercy whenever a nation genuinely repents',
          'Only ceramic trade matters',
          'Babylon would fall before attacking Judah',
        ],
        correctIndex: 1,
        explanation: 'Jeremiah 18 demonstrates divine sovereignty paired with an open door to national repentance.',
      },
      {
        id: '6-2-5-q7',
        question: 'How did King Jehoiakim react to hearing Baruch read Jeremiah’s scroll of warnings (Jer 36)?',
        options: [
          'He tore his robes in humble repentance',
          'He cut the scroll column-by-column with a scribe’s knife and burned it in the fire',
          'He built a memorial to Jeremiah',
          'He released all prisoners',
        ],
        correctIndex: 1,
        explanation: 'Hard-hearted Jehoiakim destroyed the scroll in defiance, yet God commanded Jeremiah and Baruch to rewrite it.',
      },
      {
        id: '6-2-5-q8',
        question: 'Which false proverb about generational blame ("The fathers have eaten sour grapes, and the children’s teeth are set on edge") did Jeremiah abolish in Jer 31:29–30?',
        options: [
          'Children should grow vineyards',
          'The excuse blaming parents’ sins rather than accepting personal individual moral responsibility before God',
          'All grapes are forbidden',
          'Elders bear no duties',
        ],
        correctIndex: 1,
        explanation: 'Jeremiah affirmed individual accountability alongside the New Covenant written on each believer’s heart.',
      },
    ],
  },
  {
    topicId: '6-2-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'Annunciation & Virgin Birth (Luke 1–2; Matt 1–2)',
        definition:
          'Angel Gabriel announced to Mary in Nazareth that she would conceive by the Holy Spirit and bear JESUS ("He will save His people from their sins") and EMMANUEL ("God with us"). After Joseph was reassured in a dream, Caesar Augustus’s census brought them to Bethlehem where Jesus was born in a manger.',
      },
      {
        term: 'Visit of Shepherds vs Magi + Presentation in Temple',
        definition:
          'Luke records humble nearby Shepherds guided by angels; Matthew records Eastern Wise Men (Magi) guided by a star bringing Gold (Kingship), Frankincense (Divinity/Priesthood), and Myrrh (Sacrificial Death)—triggering jealous Herod’s Massacre of Innocents & Flight to Egypt.',
      },
      {
        term: 'Baptism at Jordan & Wilderness Temptations (Matt 3–4; Luke 3–4)',
        definition:
          'Baptised by John the Baptist "to fulfil all righteousness" (opened heaven, Spirit like a dove, Father’s voice), Jesus immediately fasted 40 days and defeated Satan’s three temptations using Scripture ("It is written…").',
      },
    ],
    bigIdea:
      'Notice how Jesus’ birth and early testing shatter human pride! Born in an animal manger (honoured first by lowly shepherds AND foreign scholars!), blessed in the Temple by aged Simeon as "a light for revelation to the Gentiles," and defeating Satan in the desert WITHOUT flashy spectacles—proving Messiah conquers by obedience to God’s Word, not political shortcuts!',
    sections: [
      {
        title: '1. Birth, Childhood & Preparation Milestones',
        paragraphs: [
          'Keep Matthew’s and Luke’s complementary accounts cleanly organised:',
        ],
        table: {
          headers: ['Event & Gospel', 'Key Figures & Place', 'Theological Significance'],
          rows: [
            ['Annunciation (Luke 1; Matt 1)', 'Gabriel, Mary (Nazareth), Joseph', '"Let it be to me according to your word" — Mary’s humble faith; Divine & human nature of Jesus'],
            ['Birth & Manger (Luke 2:1–20)', 'Bethlehem ("City of David"); Shepherds', 'Fulfilled Micah 5:2 prophecy; Gospel reaches ordinary working people first'],
            ['Magi Gifts & Egypt Flight (Matt 2)', 'Wise Men, King Herod, Egypt → Nazareth', 'Gold (King), Frankincense (Priest/God), Myrrh (Suffering Death); universal welcome for Gentiles'],
            ['Temple Presentation & Boy Jesus (Luke 2:22–52)', 'Simeon & Anna; Boy Jesus at age 12', '"A light for revelation to the Gentiles" (Nunc Dimittis); Jesus knew His mission ("My Father’s house")'],
            ['Baptism & Temptation (Matt 3–4; Luke 4)', 'John the Baptist at Jordan; Wilderness (40 days)', 'Trinity revealed at Baptism; Temptations rejected selfish miracle, spectacle & political compromise'],
          ],
        },
      },
      {
        title: '2. Comparing the Three Wilderness Temptations (Matt 4 vs Luke 4)',
        paragraphs: [
          'Every temptation targeted HOW Jesus would carry out His messianic mission—and every answer quoted Deuteronomy:',
        ],
        bullets: [
          {
            label: '1. Stones into Bread (Material / Economic Shortcut)',
            detail: 'Tempted to use divine power for personal hunger and bread-king popularity. Reply: "Man shall not live by bread alone, but by every word that comes from the mouth of God" (Deut 8:3).',
          },
          {
            label: '2. Pinnacle of the Temple (Sensationalism / Testing God)',
            detail: 'Satan misquoted Psalm 91 urging a dramatic leap to force instant awe. Reply: "You shall not put the Lord your God to the test" (Deut 6:16).',
          },
          {
            label: '3. Kingdoms of the World for Bowing (Political Compromise)',
            detail: 'Offered painless global rule without the Cross if Jesus worshipped evil. Reply: "You shall worship the Lord your God and Him only shall you serve" (Deut 6:13).',
          },
        ],
      },
      {
        title: '3. Watch Out for Order Difference & Magi Gifts!',
        paragraphs: [
          'Notice two favourite CRS Objective exam details:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Gifts Meaning & Baptism Objection!',
          body: '• Magi Gifts Symbolism: GOLD = Royalty/Kingship; FRANKINCENSE = Deity/Priesthood (incense burned in worship); MYRRH = Suffering/Burial ointment (prophesying Jesus’ sacrificial death!).\n• John initially objected to baptising sinless Jesus ("I need to be baptised by you!"), until Jesus replied: "Let it be so now, for thus it is fitting for us to FULFIL ALL RIGHTEOUSNESS" (Matt 3:15)!',
        },
      },
    ],
    examTraps: [
      'Bethlehem was Jesus’ birthplace (due to Caesar Augustus’s census!), whereas Nazareth was His childhood hometown ("Jesus of Nazareth").',
      'Matthew lists the 2nd temptation as the Temple Pinnacle and 3rd as the High Mountain (Kingdoms); Luke swaps their order (Mountain 2nd, Temple 3rd)! Both start with Stones-to-Bread.',
      'In the Temple at age 12, Jesus was NOT preaching over rabbis arrogantly—Luke 2:46 notes He was "sitting among the teachers, LISTENING to them and asking them questions"!',
    ],
    recap: [
      'Jesus was conceived by the Holy Spirit, born to Virgin Mary in Bethlehem, and protected from Herod via Egypt.',
      'Magi gifts—Gold, Frankincense, Myrrh—symbolised Jesus as King, God/High Priest, and Suffering Saviour.',
      'Simeon and Anna blessed infant Jesus in the Temple; at age 12 He affirmed His devotion to His Father’s business.',
      'At Jordan Baptism the Trinity appeared, and in the 40-day desert trial Jesus defeated Satan strictly using Scripture.',
    ],
    quiz: [
      {
        id: '6-2-6-q1',
        question: 'What did the Magi’s gift of MYRRH symbolically foreshadow about Jesus’ earthly mission?',
        options: [
          'His skill as a carpenter',
          'His sacrificial suffering and burial death (as myrrh was an embalming/anointing spice)',
          'His political alliance with Rome',
          'His tax policy',
        ],
        correctIndex: 1,
        explanation: 'Gold honoured Jesus’ Kingship, Frankincense His Divinity/Priesthood, and Myrrh His sacrificial death and burial.',
      },
      {
        id: '6-2-6-q2',
        question: 'Why did Joseph and Mary travel from Nazareth down to Bethlehem shortly before Jesus was born (Luke 2:1–5)?',
        options: [
          'To escape King Herod before the birth',
          'To register in Joseph’s ancestral town of David under Caesar Augustus’s imperial census decree',
          'For John the Baptist’s wedding',
          'To consult the Magi',
        ],
        correctIndex: 1,
        explanation: 'Augustus ordered a census registration, bringing Joseph (of David’s line) to Bethlehem where prophecy placed Messiah’s birth.',
      },
      {
        id: '6-2-6-q3',
        question: 'Who declared in the Jerusalem Temple upon holding infant Jesus, "Lord, now let your servant depart in peace… a light for revelation to the Gentiles"?',
        options: ['Zechariah', 'Simeon', 'Nicodemus', 'Caiaphas'],
        correctIndex: 1,
        explanation: 'Aged righteous Simeon praised God (the Nunc Dimittis, Luke 2:29–32) alongside prophetess Anna.',
      },
      {
        id: '6-2-6-q4',
        question: 'How did Jesus overcome John the Baptist’s hesitation about baptising Him in the River Jordan (Matt 3:14–15)?',
        options: [
          'He confessed secret sins',
          '"Let it be so now, for thus it is fitting for us to fulfil all righteousness"',
          'He ordered John into prison',
          'He baptised John first',
        ],
        correctIndex: 1,
        explanation: 'Though sinless, Jesus identified completely with repentant humanity to inaugurate His righteous saving ministry.',
      },
      {
        id: '6-2-6-q5',
        question: 'How did Jesus answer Satan’s first temptation to turn desert stones into bread after fasting forty days?',
        options: [
          '"Do not put the Lord your God to the test"',
          '"Man shall not live by bread alone, but by every word that comes from the mouth of God"',
          '"Worship the Lord your God only"',
          '"Get behind me, Peter"',
        ],
        correctIndex: 1,
        explanation: 'Quoting Deuteronomy 8:3, Jesus prioritised spiritual obedience to God’s word above material gratification.',
      },
      {
        id: '6-2-6-q6',
        question: 'Which specific trap did Satan set when taking Jesus up to the PINNACLE of the Temple and quoting Psalm 91?',
        options: [
          'Tempting Jesus to test God recklessly via a sensational crowd-pleasing stunt instead of humble trust',
          'Offering money for the Temple treasury',
          'Tempting Jesus to worship Roman idols',
          'Asking Him to cure leprosy',
        ],
        correctIndex: 0,
        explanation: 'Jumping deliberately to force a showy rescue would presume upon God’s protection ("You shall not put the Lord your God to the test").',
      },
      {
        id: '6-2-6-q7',
        question: 'Where did Mary and Joseph flee with baby Jesus to protect Him from King Herod’s Massacre of the Innocents in Bethlehem (Matt 2:13–15)?',
        options: ['Samaria', 'Babylon', 'Egypt', 'Damascus'],
        correctIndex: 2,
        explanation: 'Warned in a dream, Joseph took Mary and Jesus to Egypt until Herod died, fulfilling "Out of Egypt I called my son."',
      },
      {
        id: '6-2-6-q8',
        question: 'What important lesson for young Christians facing moral or exam-hall temptations comes from Jesus’ wilderness victory?',
        options: [
          'Avoid reading Scripture during crises',
          'Know and apply God’s Word firmly rather than taking dishonest shortcuts for quick comfort or applause',
          'Never fast or pray',
          'Compromise slightly to gain early promotion',
        ],
        correctIndex: 1,
        explanation: 'Knowing truth clearly ("It is written") and rejecting shortcuts protect integrity.',
      },
    ],
  },
  {
    topicId: '6-2-7',
    readMinutes: 10,
    definitions: [
      {
        term: 'Sermon on the Mount (Matt 5–7) & Beatitudes',
        definition:
          'Jesus’ foundational Kingdom manifesto teaching inward righteousness over outward show: eight Beatitudes ("Blessed are the poor in spirit, mourners, meek, hungry for righteousness, merciful, pure in heart, peacemakers, persecuted for righteousness"), Salt & Light, and Greater Righteousness.',
      },
      {
        term: 'Antitheses ("You have heard… But I say to you")',
        definition:
          'Jesus did NOT abolish Moses’ Law—He fulfilled it at the HEART level: anger/insults link to murder, lustful looks link to adultery, simple "Yes/No" replaces slippery oaths, and radical LOVE OF ENEMIES replaces retaliation ("eye for an eye").',
      },
      {
        term: 'True Piety, Golden Rule & House on the Rock',
        definition:
          'Almsgiving, Prayer (Lord’s Prayer), and Fasting must be done in SECRET before the Father, not for human applause. Concludes with the Golden Rule (Matt 7:12) and the Wise Builder who BOTH hears AND puts Jesus’ words into practice (Matt 7:24–27).',
      },
    ],
    bigIdea:
      'Think of the Sermon on the Mount as upgrading moral law from "What do people see on my outside?" to "What lives inside my heart?" Anybody can hide hatred behind polite smiles or pray loudly for social media likes—Kingdom citizens love even enemies, give quietly without boasting, and build their lives on ACTING ON God’s word (House on Rock!), not just nodding at sermons!',
    sections: [
      {
        title: '1. The Beatitudes (Matt 5:3–12) & Kingdom Character',
        paragraphs: [
          'Every Beatitude matches a humble Kingdom attitude with its promised divine blessing:',
        ],
        table: {
          headers: ['Beatitude ("Blessed are…")', 'Exact Meaning', 'Promised Blessing'],
          rows: [
            ['Poor in spirit', 'Humble awareness of total spiritual dependence on God', 'Theirs is the Kingdom of Heaven'],
            ['Those who mourn / Meek', 'Grieving over sin/brokenness; gentle strength under control', 'Comforted / Shall inherit the earth'],
            ['Hunger & thirst for righteousness', 'Intense longing for personal holiness and social justice', 'Shall be satisfied'],
            ['Merciful & Pure in heart', 'Forgiving compassion; undivided sincere motives', 'Receive mercy / Shall see God'],
            ['Peacemakers / Persecuted for righteousness', 'Active builders of reconciliation; steadfast despite hostility', 'Called sons of God / Kingdom of Heaven'],
          ],
        },
      },
      {
        title: '2. Salt & Light + Heart-Level Law + Three Acts of Piety (Matt 5–6)',
        paragraphs: [
          'Notice how Jesus connects private integrity directly to public witness:',
        ],
        bullets: [
          {
            label: 'Salt of the Earth & Light of the World (Matt 5:13–16)',
            detail: 'Salt preserves society against moral rot and adds flavour; Light dispels darkness so onlookers glorify God ("Let your light shine before others…").',
          },
          {
            label: 'Almsgiving, Prayer & Fasting in Secret (Matt 6:1–18)',
            detail: 'Never blow trumpets while giving charity ("left hand shouldn’t know what right hand does"), never babble endlessly in public corners, nor disfigure faces while fasting—hypocrites already received their full reward in human applause!',
          },
          {
            label: 'Love of Enemies & The Golden Rule (Matt 5:43–48; 7:12)',
            detail: 'Bless and pray for persecutors just as the Father sends sunshine and rain on good and evil alike. Golden Rule: "Do to others whatever you wish they would do to you."',
          },
        ],
      },
      {
        title: '3. Watch Out for "Judge Not" & Two Builders (Matt 7)!',
        paragraphs: [
          'Correct two widely misquoted verses from Matthew 7:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Log in Your Own Eye & Wise vs Foolish Builders!',
          body: '• "Judge not" (Matt 7:1–5) forbids HYPOCRITICAL, self-righteous condemnation—NOT moral discernment ("first take the LOG out of your own eye, and THEN you will see clearly to take the speck out of your brother’s eye")!\n• Wise Builder (Rock) vs Foolish Builder (Sand) in Matt 7:24–27 does NOT compare believers vs atheists—BOTH heard Jesus’ words! The difference was OBEDIENCE: doing what Jesus taught vs merely listening without action!',
        },
      },
    ],
    examTraps: [
      'Jesus explicitly denied coming to abolish the Law or Prophets: "Do not think I have come to abolish them… I have not come to abolish them but to FULFIL them" (Matt 5:17).',
      'In Matthew 6, the ONLY reward a show-off hypocrite gets for loud public fasting or giving is human praise—zero reward from the Father!',
      'Both builders in Matt 7 heard the Sermon; ONLY putting the words into practice makes someone a Wise Builder on the Rock.',
    ],
    recap: [
      'The Beatitudes bless humility, mercy, purity of heart, peacemaking, and endurance under persecution.',
      'Salt preserves moral society; Light guides others to glorify God rather than the believer.',
      'Jesus fulfilled the Law inwardly—addressing anger, lust, truthful speech, and love of enemies.',
      'Give, pray, and fast for God’s eye alone; build life on the Rock by obeying Christ’s teaching rather than merely listening.',
    ],
    quiz: [
      {
        id: '6-2-7-q1',
        question: 'In the Beatitudes (Matt 5:8–9), which two groups are specifically promised that "they shall see God" and "they shall be called sons of God"?',
        options: [
          'The wealthy and the mighty',
          'The pure in heart (shall see God) and the peacemakers (called sons of God)',
          'The scribes and Pharisees',
          'Those who fast publicly',
        ],
        correctIndex: 1,
        explanation: 'Matt 5:8–9 blesses the pure in heart with seeing God and peacemakers with being called sons of God.',
      },
      {
        id: '6-2-7-q2',
        question: 'What did Jesus mean by stating "You are the salt of the earth" in Matt 5:13?',
        options: [
          'Disciples should own salt mines',
          'Disciples’ godly character should preserve society from moral decay and bring wholesome influence',
          'Disciples should avoid all towns',
          'Believers lose nothing when compromising',
        ],
        correctIndex: 1,
        explanation: 'Salt acts as a preservative and seasoning—symbolising Christians’ purifying moral impact on the world.',
      },
      {
        id: '6-2-7-q3',
        question: 'In Matthew 5:17, what was Jesus’ stated attitude toward the Old Testament Law and the Prophets?',
        options: [
          'To abolish them completely',
          'Not to abolish them, but to FULFIL them to their true heart intent',
          'To keep only fasting laws',
          'To ignore all moral commands',
        ],
        correctIndex: 1,
        explanation: 'Jesus deepened obedience from outer letter to inner motive without discarding God’s moral law.',
      },
      {
        id: '6-2-7-q4',
        question: 'According to Matthew 6:2–18, why do showy almsgivers, loud street-corner prayers, and gloomy public fasters lose heavenly reward?',
        options: [
          'Prayer is useless',
          'They sought human admiration and therefore already received their entire reward in public applause',
          'Charity is forbidden',
          'God cannot hear outside buildings',
        ],
        correctIndex: 1,
        explanation: '"Truly I say to you, they have received their reward" from onlookers—unlike secret sincerity before God.',
      },
      {
        id: '6-2-7-q5',
        question: 'How did Jesus reinterpret the old retaliation limit "An eye for an eye and a tooth for a tooth" in Matt 5:38–44?',
        options: [
          'Take double revenge immediately',
          'Refuse vengeful retaliation, show generous grace, and actively love and pray even for enemies',
          'Ban all courts of law',
          'Love friends only and hate rivals',
        ],
        correctIndex: 1,
        explanation: 'Jesus replaced personal vengeance with non-retaliatory mercy and enemy love reflecting the Father’s generosity.',
      },
      {
        id: '6-2-7-q6',
        question: 'What is the exact wording and meaning of the "Golden Rule" in Matthew 7:12?',
        options: [
          '"He who has gold sets the rules"',
          '"Whatever you wish that others would do to you, do also to them"',
          '"Never lend money to neighbours"',
          '"Speak only after silence"',
        ],
        correctIndex: 1,
        explanation: 'The Golden Rule expresses active empathy—treating others with the fairness and kindness we desire ourselves.',
      },
      {
        id: '6-2-7-q7',
        question: 'In the Parable of the Two Builders (Matt 7:24–27), what separated the Wise Man on the Rock from the Foolish Man on the Sand?',
        options: [
          'The Wise Man bought cheaper bricks',
          'Both heard Jesus’ words, yet the Wise Man put them into active PRACTICE while the Foolish Man only listened',
          'Only the Foolish Man faced rain and floods',
          'The Wise Man built in the desert',
        ],
        correctIndex: 1,
        explanation: 'Storms strike both lives; active obedience—not passive hearing—provides an unshakeable foundation.',
      },
      {
        id: '6-2-7-q8',
        question: 'Before correcting a fellow believer’s fault ("the speck in your brother’s eye"), what does Matthew 7:3–5 require?',
        options: [
          'Publish their fault loudly',
          'First remove the hypocritical "log" from your own eye through honest self-examination',
          'Never help anyone grow',
          'Pretend wrongdoing is good',
        ],
        correctIndex: 1,
        explanation: 'Self-reflection and humility precede gentle, constructive correction of others.',
      },
    ],
  },
];
