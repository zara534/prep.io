import { LessonEnrichment } from './chemEnrichSs1';

export const IGBO_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '7-3-0': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Complete WAEC Igbo Essay & Letter Formats (Ede Edemede)',
        paragraphs: [
          'WAEC Paper 2 Igbo Composition (**~300–350 words** minimum) grades four pillars just like English: **Isiokwu / Ọdịnaya (Content)**, **Nhazi (Organisation — addresses, titles, paragraphs)**, **Asụsụ (Expression — idioms, proverbs, Standard Igbo)**, and **Ndịna-ọhụrụ / Njidekọta (Mechanical Accuracy — tone/dots, hyphens, apostrophes)**. Memorise the exact Igbo letter layouts so you lose ZERO Organisation marks!',
        ],
        equation: 'Formal Letter (Akwụkwọ Ozi Ọrụ): 2 Addresses + Isiokwu + “Onyeisiala/Onyeisi m” + “Ezi Nwa gị / N’eziokwu” + Sig + Full Name',
        table: {
          headers: ['Letter Part', 'Informal Letter (Enyi / Nne)', 'Formal Letter (Ọfịs / Ụlọọrụ)'],
          rows: [
            ['Address (*Adreesị*)', '**1** address (top right) + Igbo date', '**2** addresses (writer right + recipient left)'],
            ['Salutation (*Ekele*)', '**Ezigbo enyi m [Aha] / Nne m hụrụ n’anya,**', '**Maazị / Nnekwu / Onyeisi,** (NO pleasantries!)'],
            ['Heading (*Isiokwu*)', 'NO heading', '**REQUIRED** — short, underlined / ALL CAPS'],
            ['Closing (*Mmechi*)', '**Onye gị n’obi / Nwa gị hụrụ gị n’anya,** + First name only', '**Ọ bụ m n’eziokwu,** + Signature + Full Name'],
          ],
        },
      },
      {
        title: '5. Worked Igbo Date Format & Opening Paragraph Model',
        paragraphs: [
          'Using **pure Standard Igbo (`Igbo Izugbe`)** sprinkled naturally with **2 relevant proverbs (*ilu*)** elevates your Expression score instantly!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Igbo Letter Opening & Date Model',
          body: 'Correct Igbo Date Styles:\n• **14 Ọktọba, 2026**  OR  **Ụbọchị 14 nke ọnwa Ọktọba, afọ 2026**\n(Classic Igbo month loan names used by SPILC: Janụwarị, Febụwarị, Maachị, Epreel, Mee, Juun, Julaị, Ọgọst, Septemba, Ọktọba, Novemba, Disemba.)\n\nModel Informal Opening:\n“Ezigbo enyi m Chinedu,\nKedu ka i si eme? Enwere m olileanya na gị na ezinụlọ gị nọ n’ezigbo ahụ ike. Ọ bụ mụ bụ Chidi na-edetara gị akwụkwọ ozi a ka m gwa gị etu ụlọakwụkwọ anyị si mee emume iri ji ọhụrụ…”',
        },
      },
    ],
    examTraps: [
      'Avoid mixing **Olumba (home dialect)** words like *na-egbuge*, *biko jaa*, or slang into WAEC essays — examiners deduct marks for non-standard forms!',
    ],
  },
  '7-3-1': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Igbo Izugbe vs Olumba (Dialects), Registers & Neologisms',
        paragraphs: [
          '**Igbo Izugbe** is the unified standard variety agreed upon for schools, media, books, and WAEC/JAMB so speakers from Enugu, Anambra, Imo, Abia, Ebonyi, Rivers, and Delta understand one another effortlessly. Meanwhile, **Olumba** refers to regional spoken dialects (e.g. Onitsha, Owerri, Nsukka, Ngwa, Edda, Abakaliki, Ika).',
          'Modern Igbo coins technical terms (**Okwu Ọhụrụ / Nkà Asụsụ**) through **compounding** and **borrowing adapted to Igbo vowel harmony** (no consonant clusters allowed!).',
        ],
        equation: 'Ụgbọ (vehicle): ụgbọala (car) | ụgbọelu (aeroplane) | ụgbọmmiri (ship) | ụgbọokporo igwe (train)',
        table: {
          headers: ['Modern Concept', 'Standard Igbo Term (Okwu Ọhụrụ)', 'Word-Formation Method'],
          rows: [
            ['Hospital / Clinic', '**Ụlọọgwụ** (house of medicine)', 'Compounding (`ụlọ` + `ọgwụ`)'],
            ['Airport', '**Ọdụ ụgbọelu**', 'Compounding (`ọdụ` + `ụgbọelu`)'],
            ['Telephone / Computer', '**Ekwentị** / **Kọmputa**', 'Compounding / Nat. loanword'],
            ['Library / Court', '**Ọba akwụkwọ** / **Ụlọikpe**', 'Compounding (`ụlọ` + `ikpe`)'],
            ['Radio / Television', '**Redio** / **Igweonyonyo**', 'Adapted loan / Compounding'],
          ],
        },
      },
      {
        title: '5. Worked Scheme: Why Igbo Izugbe Matters & Preventing Language Loss',
        paragraphs: [
          'WAEC essays often ask *“Gịnị mere asụsụ Igbo ji kwesị ịdị ndụ?”* (Why must the Igbo language stay alive?) or ways to stop language endangerment.',
        ],
        callout: {
          kind: 'example',
          title: 'Model WAEC Marking Scheme: Saving & Modernising Igbo (15 Marks)',
          body: 'Concrete Action Points (award 2–3 marks per developed point):\n1. **Speaking Igbo at home** first — parents must stop banning children from mother tongue.\n2. **Teaching Igbo as compulsory subject** in primary & secondary schools (producing trained teachers).\n3. **Creating Igbo media & digital tools** — radio/TV news, books, apps, podcasts, and songs.\n4. **Using Standard Igbo (`Igbo Izugbe`)** in commerce, government notices, and public ceremonies.\n5. **Preserving pride in identity** — remember *“Asụsụ mmadụ bụ njirimara ya”* (A person’s language is their identity!).',
        },
      },
    ],
    examTraps: [
      'When adapting English loanwords into Igbo, **break consonant clusters with vowels** and end words in a **vowel** (`school → sukulu` or `ụlọakwụkwọ`, `doctor → dọkịta`, `table → tebụlụ` — never leave naked foreign spellings inside Igbo essays!).',
    ],
  },
  '7-3-2': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Traditional Igbo Music Instruments (Ngwa Egwu) & Drama (Ejije)',
        paragraphs: [
          'Memorise **all four acoustic families** of traditional Igbo musical instruments (**ngwa egwu ọdịnala**) plus the talking instruments (**Ọjà** flute & **Ikoro** giant slit drum!). For **Ejije Igbo**, distinguish traditional open-air festival performances (e.g. **Mmanwụ / Egwu ọnwa**) from scripted modern stage plays (*Ejije ederede*).',
        ],
        equation: 'Aerophone: Ọjà, Opi | Idiophone: Ogene, Ekwe, Ikoro, Ichaka, Udu | Membranophone: Igba | Chordophone: Ụbọ akwara',
        table: {
          headers: ['Igbo Instrument', 'Material & Sound Class', 'Exact Cultural Role'],
          rows: [
            ['**Ikoro**', 'Huge carved hollow log (idiophone)', 'Emergency alerts, war, royal deaths, festival summons'],
            ['**Ọjà**', 'Wooden notched flute (aerophone)', 'Calls names, praises dancers/wrestlers, speaks tonally!'],
            ['**Ogene**', 'Iron double/single gong (idiophone)', 'Town crier announcements & rhythmic lead'],
            ['**Udu**', 'Clay pot drum (idiophone/percussion)', 'Deep bass heartbeat in women’s & ceremonial music'],
            ['**Igba**', 'Skin-covered wooden drum (membranophone)', 'Drives war dances, *Atilogwu*, and *Igba Eze*'],
          ],
        },
      },
      {
        title: '5. Worked Exam Scheme: Matching Songs (Abụ / Egwu) to Occasions',
        paragraphs: [
          'Traditional Igbo oral poetry/songs strictly match life occasions — never sing a dirge at a wedding!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Classification: Egwu Ọdịnala Occasions',
          body: '• **Egwu Nwa / Abụ Nwa**: Lullabies soothing crying babies (*Nwa m eh…*).\n• **Egwu Alụmdi na Nwunye**: Wedding praise songs welcoming the bride.\n• **Egwu Ọrụ**: Work songs boosting energy during farming, pounding, or paddling.\n• **Egwu Ọkwa / Agha**: War chants sparking courage (*Egwugwu / Abịa*).\n• **Abụ Akwa / Egwu Ọnwụ**: Funeral dirges mourning elders & praising their deeds.\n• **Egwu Ọnwa**: Moonlight recreational games/dance songs uniting village youth.',
        },
      },
    ],
    examTraps: [
      'Remember **Ọjà** and **Ikoro** “speak” by imitating the **HIGH, LOW, and DOWNSTEP TONES** of Igbo words — that is why elders literally hear names and messages played on the flute or slit drum!',
    ],
  },
  '7-3-3': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Complete Omenala Igbo Scheme: Kola Nut, 4-Day Week, Marriage & Titles',
        paragraphs: [
          'This is the **single highest-frequency topic** in WAEC/JAMB Igbo! Master **four pillars cold**: (1) **Ịgụ Afọ & Izu (Market Week — Eke, Orie, Afọ, Nkwọ)**, (2) **Ịwa Ọjị (Breaking of Kola Nut — *“Onye wetara ọjị wetara ndụ”*)**, (3) **Alụmdi na Nwunye (Marriage stages: *Ịjụ ese → Ịkụ aka → Ịgba nkwụ*)**, and (4) **Echichi Nze na Ọzọ** + **Nsọ Ala (Taboos/Abominations)**.',
        ],
        equation: '4-Day Week (Izu): Eke → Orie → Afọ → Nkwọ  |  Kola Lobes: 3=Ikenga (men) | 4=Izu/Peace | 5=Wealth | 6=Ancestors',
        table: {
          headers: ['Omenala Pillar', 'Key Cultural Rules Examiners Award Marks For'],
          rows: [
            ['**Ịwa Ọjị** (Kola Protocol)', 'Only **men** present/bless/break in Igbo tradition (*ọjị anaghị anụ Bekee* — “kola only hears Igbo!”); eldest blesses (*ịgọ ọjị*), youngest serves from oldest down.'],
            ['**Kola Lobe Counts**', '**1** = *ọjị ogbi* (not eaten / mute); **2** = *ọjị ife na abụọ* (bad omen / discarded in most areas); **3** = *ọjị ikenga* (valour/men); **4** = **peace, harmony & 4 market days** (most blessed!); **5** = abundance/wealth; **6** = communion with ancestors.'],
            ['**Alụmdi na Nwunye** (Marriage)', '1. **Ịjụ ese** (background inquiry); 2. **Ịkụ aka** (knocking on door); 3. **Igo/Ịrịọ aka** (groom introductions); 4. **Ịkpọ/Ịkwụ ego isi** (bride price); 5. **Ịgba nkwụ nwanyị** (traditional wine-carrying public climax!).'],
            ['**Nsọ Ala** (Abominations)', 'Murder (*igbu ọchụ*), incest (*ịlụ nwanne*), suicide, theft of yams (*ohi ji* in barns), unmasking *Mmanwụ* publicly — cleansed via **Ikpu ala** rite!'],
          ],
        },
      },
      {
        title: '5. Worked Scheme: Iri Ji Ọhụrụ (New Yam Festival) & Ọzọ Title',
        paragraphs: [
          'Remember **1 Igbo month (*ọnwa*) = 7 *izu* (28 days)**, and **13 lunar months** approximate a full year (*afọ*)!',
        ],
        callout: {
          kind: 'example',
          title: 'Model WAEC Marking Scheme: Significance of Iri Ji Ọhụrụ (15 Marks)',
          body: 'Why Communities Celebrate the New Yam Festival (*Ahiajọkụ / Ifejịọkụ*):\n1. **Thanksgiving to *Chukwu* & *Ahiajọkụ*** (yam deity) for bumper harvest & protection from famine.\n2. **Officially opens harvest consumption** — elders forbid eating new yam before the festival date.\n3. **Community reconciliation & peace** — quarrels settled, feasts shared across kindred (*ụmụnna*).\n4. **Displays cultural identity** — *mmanwụ* masquerades, wrestling (*mgba*), drumming, and unity.\n5. **Marks passage of time** — closes the old farming year and prepares for the next planting season.',
        },
      },
    ],
    examTraps: [
      'Always keep the exact **4-day market order**: **`Eke → Orie → Afọ → Nkwọ`** — never swap Afọ and Orie!',
    ],
  },
  '7-3-4': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Famous Igbo Traditional Craft Centres & Indigenous Technologies',
        paragraphs: [
          'WAEC/JAMB Igbo exams love matching **historic Igbo towns** directly with their signature **indigenous technology (*nkà na ụzụ ọdịnala*)**! Learn the core craft map alongside traditional **palm-oil processing (*ịzọ nkwụ*), yam preservation (*ọba ji*), weaving (*ịkpa akwa*), and indigenous body/wall art (*Uli* & *Nsibidi*)**.',
        ],
        equation: 'Awka = Blacksmithing (Ụzụ) | Akwete = Weaving | Nnewi = Modern Industry | Abakaliki/Nsukka/Inyi = Pottery | Uli = Art',
        table: {
          headers: ['Famous Town / Art', 'Traditional Craft / Technology', 'Key Exam Fact'],
          rows: [
            ['**Awka (Ọka)**', '**Blacksmithing (*ịkpụ ụzụ*)**', 'Hoes, machetes, guns, bells, *ogene*, *ngwuagilija* staff'],
            ['**Akwete (Abia)**', '**Cloth Weaving (*ịkpa akwa*)**', 'Rich hand-woven *Akwete* textiles on upright broad looms'],
            ['**Inyi / Afikpo / Nsukka**', '**Pottery (*ịkpụ ite*)**', 'Clay cooking pots (*ite*), water coolers (*kula*), *udu* drums'],
            ['**Uli** vs **Nsibidi**', '**Body/wall painting** vs **Ancient pictographic script**', '*Uli* = curved dye motifs by women; *Nsibidi* = Cross River/SE secret ideographs!'],
            ['**Ete**', '**Palm-climbing belt**', 'Woven strong rope loop enabling *ndị na-ete nkwụ* to climb tall palms safely'],
          ],
        },
      },
      {
        title: '5. Worked Scheme: Traditional Preservation & Modernisation Value',
        paragraphs: [
          'Explain *how* Igbo technology sustained communities centuries before modern factories — AND how it boosts tourism, jobs, and cultural self-reliance today.',
        ],
        callout: {
          kind: 'example',
          title: 'Model WAEC Marking Scheme: Indigenous Igbo Tech Relevance (15 Marks)',
          body: 'Key Points (award 2–3 marks each):\n1. **Food storage & security**: **Ọba ji** (shaded ventilated yam barn) prevented rot; smoking/drying (*ịkpọ nkụ*) preserved fish & meat without electricity.\n2. **Economic empowerment**: Blacksmiths (Awka) & weavers (Akwete) exported goods across West Africa long before colonial rule.\n3. **Eco-friendly materials**: Clay pots naturally cool water; *nkwụ* (oil palm) yields oil, wine, brooms (*azịza*), baskets (*nkata*), soap (*ncha mkpọ*), and roofing!\n4. **Foundation for modern engineering**: Awka & Nnewi metalworking heritage powered today’s vibrant fabrication & spare-parts manufacturing hubs.',
        },
      },
    ],
    examTraps: [
      'Do NOT confuse **`Uli`** (decorative female body/wall art made with *uli* plant juice) with **`Nsibidi`** (ancient symbolic writing system of SE Nigeria used by *Ekpe/Okonko* societies)!',
    ],
  },
};
