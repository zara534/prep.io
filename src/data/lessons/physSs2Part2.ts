import { TopicLesson } from './types';

export const PHYS_SS2_PART_2: TopicLesson[] = [
  {
    topicId: '2-2-7',
    readMinutes: 7,
    definitions: [
      {
        term: 'Rectilinear Propagation of Light',
        definition:
          'The natural property that light travels in straight lines through any uniform transparent medium—demonstrated by sharp shadows, pinhole cameras, and eclipses.',
      },
      {
        term: 'Luminous vs Non-Luminous Objects',
        definition:
          'Luminous bodies emit their own light (Sun, stars, firefly, glowing filament); non-luminous bodies only become visible by reflecting incident light (Moon, textbook, desk).',
      },
      {
        term: 'Umbra & Penumbra',
        definition:
          'Umbra is the region of total darkness behind an opaque object where ALL light rays are blocked; Penumbra is the outer zone of partial shadow lit by part of an extended light source.',
      },
    ],
    bigIdea:
      'Every shadow, solar eclipse, and blurry pinhole box photo proves one simple rule: light refuses to bend around normal-sized corners on its own—it shoots straight like arrows!',
    sections: [
      {
        title: '1. Pinhole Camera Calculations & Effects of Hole Size',
        paragraphs: [
          'A pinhole camera projects an INVERTED (upside-down), REAL image onto a tracing-paper screen. Notice how similar triangles give its exact magnification formula:',
        ],
        equation: 'Magnification m = Image Height (hi) / Object Height (ho) = Image Distance (v) / Object Distance (u)',
        bullets: [
          {
            label: 'Small Hole vs Enlarged Hole',
            detail: 'Tiny pinhole → SHARP but dim image. Enlarging the pinhole → BRIGHTER image because more light enters, yet BLURRED because overlapping light cones smudge each point!',
          },
          {
            label: 'Worked Pinhole Camera Problem',
            detail: 'A 1.6 m tall tree stands u = 8.0 m in front of a pinhole camera of length v = 0.25 m (25 cm). Image height hi = ho × (v / u) = 1.6 × (0.25 / 8.0) = 0.05 m = 5.0 cm!',
          },
        ],
      },
      {
        title: '2. Solar Eclipse vs Lunar Eclipse',
        paragraphs: [
          'Whenever Sun, Moon, and Earth align straight at the right instant, giant celestial shadows sweep across space:',
        ],
        table: {
          headers: ['Eclipse Type', 'Body in the Middle', 'Shadow & Phase'],
          rows: [
            ['Solar Eclipse (Eclipse of the Sun)', 'MOON sits between Sun & Earth (S — M — E)', 'New Moon phase; Moon’s narrow umbra gives total solar eclipse, outer penumbra gives partial, Moon too far gives ANNULAR (ring) solar eclipse'],
            ['Lunar Eclipse (Eclipse of the Moon)', 'EARTH sits between Sun & Moon (S — E — M)', 'Full Moon phase; Moon enters Earth’s huge umbra shadow and glows coppery red'],
          ],
        },
      },
      {
        title: '3. Opaque, Translucent & Transparent Materials',
        paragraphs: [
          'Transparent glass passes light cleanly so objects show sharply; Translucent frosted glass or oiled paper scatters light so silhouettes blur; Opaque wood/iron blocks light completely, casting shadows.',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Eclipse Memory Trick: SME vs SEM',
          body: 'Solar Eclipse puts the Moon in the middle (S–M–E: "Moon hides Sun from Earth"). Lunar Eclipse puts Earth in the middle (S–E–M: "Earth hides Sun from Moon").',
        },
      },
    ],
    examTraps: [
      'A pinhole camera image is ALWAYS inverted and real—widening the hole does NOT magnify it; it simply makes the image brighter and BLURRIER!',
      'Annular eclipse occurs when the Moon is slightly too far from Earth so its umbra tip stops short of Earth’s surface, leaving a bright ring of sunlight.',
      'Point light sources cast ONLY sharp umbra (zero penumbra); extended sources cast both umbra and surrounding penumbra.',
    ],
    recap: [
      'Light travels in straight lines in homogeneous media (rectilinear propagation).',
      'Pinhole camera: real, inverted image; hi / ho = v / u.',
      'Point source casts pure umbra; extended source casts umbra + penumbra.',
      'Solar eclipse = Sun–Moon–Earth; Lunar eclipse = Sun–Earth–Moon.',
    ],
    quiz: [
      {
        id: '2-2-7-q1',
        question: 'A 2.0 m flagpole stands 10 m from a pinhole camera of length 20 cm (0.20 m). What is the height of the image on the screen?',
        options: ['1.0 cm', '2.0 cm', '4.0 cm', '8.0 cm'],
        correctIndex: 2,
        explanation: 'hi = ho × (v/u) = 2.0 × (0.20 / 10) = 0.04 m = 4.0 cm.',
      },
      {
        id: '2-2-7-q2',
        question: 'What happens to the image formed in a pinhole camera if the pinhole is made three times wider?',
        options: [
          'Becomes sharper and dimmer',
          'Becomes brighter and blurred',
          'Becomes three times taller and inverted',
          'Turns upright',
        ],
        correctIndex: 1,
        explanation: 'A larger aperture lets more light rays overlap from every object point, brightening yet blurring the picture.',
      },
      {
        id: '2-2-7-q3',
        question: 'Which alignment produces a Total Solar Eclipse?',
        options: [
          'Sun — Earth — Moon',
          'Sun — Moon — Earth',
          'Earth — Sun — Moon',
          'Moon — Earth — Sun at right angles',
        ],
        correctIndex: 1,
        explanation: 'The Moon passes directly between the Sun and Earth, casting its shadow onto Earth.',
      },
      {
        id: '2-2-7-q4',
        question: 'Which of these objects is NON-LUMINOUS?',
        options: ['A lit candle flame', 'The Sun', 'The Moon', 'A glowing lightning bolt'],
        correctIndex: 2,
        explanation: 'The Moon produces no light of its own—we see it solely by reflected sunlight.',
      },
      {
        id: '2-2-7-q5',
        question: 'What type of shadow is produced when light from a tiny POINT source hits an opaque football?',
        options: [
          'Only penumbra',
          'Umbra surrounded by a wide penumbra',
          'Sharp umbra only, with no penumbra',
          'No shadow forms',
        ],
        correctIndex: 2,
        explanation: 'A point source cannot partially illuminate behind an opaque obstacle, leaving only a sharp umbra.',
      },
      {
        id: '2-2-7-q6',
        question: 'Describe the nature of the image formed on the screen of a pinhole camera.',
        options: ['Virtual and upright', 'Real and upright', 'Real and inverted', 'Virtual and inverted'],
        correctIndex: 2,
        explanation: 'Crossing straight rays through the hole project a real, upside-down image onto the back screen.',
      },
      {
        id: '2-2-7-q7',
        question: 'When does an Annular Solar Eclipse occur?',
        options: [
          'When Earth blocks the Moon completely',
          'When the Moon is at its farthest orbital point from Earth so its umbra tip falls short, leaving a bright solar ring',
          'At midnight during Full Moon',
          'When clouds cover half the Sun',
        ],
        correctIndex: 1,
        explanation: 'Moon’s apparent disc appears slightly smaller than the Sun’s, leaving a glowing annulus (ring) around the black disc.',
      },
      {
        id: '2-2-7-q8',
        question: 'Frosted bathroom window glass that transmits light while preventing sharp vision is classified as:',
        options: ['Opaque', 'Translucent', 'Transparent', 'Luminous'],
        correctIndex: 1,
        explanation: 'Translucent materials diffuse/scatter transmitted light so objects behind cannot be seen clearly.',
      },
    ],
  },
  {
    topicId: '2-2-8',
    readMinutes: 10,
    diagramId: 'optics-raybox',
    definitions: [
      {
        term: 'Laws of Reflection',
        definition:
          '(1) The incident ray, reflected ray, and normal at the point of incidence all lie in the same plane. (2) Angle of incidence (i) equals angle of reflection (r).',
      },
      {
        term: 'Real vs Virtual Image',
        definition:
          'A real image is formed by actual intersection of light rays and CAN be caught on a screen (always inverted); a virtual image appears behind a mirror/lens where rays only seem to diverge and CANNOT be projected onto a screen (always upright).',
      },
      {
        term: 'Radius of Curvature (R) & Focal Length (f)',
        definition:
          'For spherical mirrors, the focal length is half the radius of curvature: f = R / 2.',
      },
    ],
    bigIdea:
      'Every morning mirror tricks your eyes with a virtual, laterally inverted twin—while curved Concave mirrors focus car headlights & solar cookers, and Convex mirrors give wide-angle rear views on buses!',
    sections: [
      {
        title: '1. Plane Mirrors, Mirror Rotation & Inclined Multiple Images',
        paragraphs: [
          'A plane mirror image is ALWAYS: Virtual, Upright, Same size as object (m = 1), Same perpendicular distance behind mirror as object is in front, and Laterally Inverted (left swaps with right).',
        ],
        equation: 'Inclined Mirrors: N = (360° / θ) − 1   |   Mirror rotated by α → Reflected ray rotates by 2α!',
        bullets: [
          {
            label: 'Minimum Mirror Height to See Full Body',
            detail: 'You ONLY need a vertical plane mirror half your height (H / 2), regardless of how far you stand from it!',
          },
          {
            label: 'Worked Inclined Mirror & Rotation Rules',
            detail: 'Two mirrors inclined at θ = 60° form N = (360/60) − 1 = 5 images (kaleidoscope!). If θ = 90° → 3 images; if θ = 0° (parallel facing mirrors in a barber shop) → infinite images! And rotating a mirror by 15° swings the reflected ray through 30°!',
          },
        ],
      },
      {
        title: '2. Concave (Converging) vs Convex (Diverging) Spherical Mirrors',
        paragraphs: [
          'Know which curved mirror does what—and notice Convex mirrors ONLY ever make one kind of image!',
        ],
        table: {
          headers: ['Mirror Type', 'Image Nature Across Positions', 'Classic WAEC Applications'],
          rows: [
            ['Concave (Converging, +f)', 'u > f: Real, inverted (diminished beyond C, equal at C, magnified between F & C). Inside f (u < f): Virtual, upright, MAGNIFIED!', 'Shaving/make-up & dentist mirrors (u < f), car headlight reflectors (bulb at F), solar furnaces'],
            ['Convex (Diverging, −f)', 'ALWAYS Virtual, Upright, and Diminished for ALL real object positions!', 'Car side/wing mirrors & supermarket security mirrors (gives WIDE field of view!)'],
          ],
        },
      },
      {
        title: '3. Mirror Formula & Real-Is-Positive Sign Convention',
        paragraphs: [
          'In the Real-Is-Positive convention: Real object u is +; Real image v is +; Virtual image v is −; Concave focal length f is +; Convex focal length f is −:',
        ],
        equation: '1 / f = 1 / u + 1 / v   |   Magnification m = |v| / u = hi / ho   |   f = R / 2',
        callout: {
          kind: 'example',
          title: 'Worked Concave & Convex Mirror Calculations',
          body: '(a) Object placed u = 15 cm in front of a concave mirror of radius R = 20 cm (so f = +10 cm): 1/v = 1/10 − 1/15 = (3 − 2)/30 = 1/30 → v = +30 cm (Real, inverted, m = 30/15 = 2× magnified!). (b) Object u = 20 cm in front of a CONVEX mirror of f = −10 cm: 1/v = −1/10 − 1/20 = −3/20 → v = −6.67 cm (Virtual, upright, diminished!).',
        },
      },
    ],
    examTraps: [
      'Angle of incidence i is measured from the NORMAL (perpendicular), NEVER from the mirror surface! If a ray strikes at 30° to the mirror surface, i = 90° − 30° = 60°, and Deviation = 180° − 2i = 60°.',
      'Rotating a plane mirror through angle θ turns the reflected ray through 2θ.',
      'Convex mirror focal length f is NEGATIVE (−) in 1/f = 1/u + 1/v!',
    ],
    recap: [
      'Plane mirror: i = r; virtual, same size, laterally inverted; rotating mirror by θ rotates reflected ray by 2θ.',
      'Multiple images between mirrors at angle θ: N = (360/θ) − 1.',
      'Convex mirrors always produce virtual, upright, diminished images with a wide field of view.',
      'Mirror equation: 1/f = 1/u + 1/v (Real +, Virtual −; Concave f +, Convex f −).',
    ],
    quiz: [
      {
        id: '2-2-8-q1',
        question: 'A ray of light strikes a plane mirror making an angle of 35° with the mirror surface. What is the angle of reflection?',
        options: ['35°', '55°', '70°', '110°'],
        correctIndex: 1,
        explanation: 'Angles are measured from the normal: i = 90° − 35° = 55°, so r = i = 55°.',
      },
      {
        id: '2-2-8-q2',
        question: 'How many images are formed when a coin is placed between two plane mirrors inclined at 45° to each other?',
        options: ['6', '7', '8', '9'],
        correctIndex: 1,
        explanation: 'N = (360 / 45) − 1 = 8 − 1 = 7 images.',
      },
      {
        id: '2-2-8-q3',
        question: 'A plane mirror is rotated through an angle of 12° while the incident light beam remains fixed. Through what angle does the reflected ray turn?',
        options: ['6°', '12°', '24°', '36°'],
        correctIndex: 2,
        explanation: 'Rotating a mirror by α turns the reflected ray by 2α = 2 × 12° = 24°.',
      },
      {
        id: '2-2-8-q4',
        question: 'Why are convex mirrors used as side-view mirrors on cars and buses rather than plane or concave mirrors?',
        options: [
          'They magnify distant cars',
          'They form an upright diminished image giving a wide field of view',
          'They project real images onto the dashboard',
          'They eliminate lateral inversion',
        ],
        correctIndex: 1,
        explanation: 'A convex mirror always produces a smaller upright image, squeezing a much wider area behind into view.',
      },
      {
        id: '2-2-8-q5',
        question: 'An object sits 30 cm in front of a concave mirror of focal length 10 cm. Where is the image formed?',
        options: ['15 cm in front (real)', '15 cm behind (virtual)', '7.5 cm in front (real)', '60 cm in front (real)'],
        correctIndex: 0,
        explanation: '1/v = 1/10 − 1/30 = 2/30 = 1/15 → v = +15 cm (in front of mirror, real).',
      },
      {
        id: '2-2-8-q6',
        question: 'Where must a dentist hold a concave mirror of focal length 6 cm relative to a tooth to see an upright, magnified image?',
        options: ['At 12 cm', 'Between 6 cm and 12 cm', 'Less than 6 cm from the tooth', 'At infinity'],
        correctIndex: 2,
        explanation: 'Inside the principal focus (u < f) is the only region where a concave mirror produces an upright magnified virtual image.',
      },
      {
        id: '2-2-8-q7',
        question: 'What minimum length of vertical wall plane mirror does a 1.80 m tall man need to view his entire body from head to toe?',
        options: ['0.45 m', '0.90 m', '1.20 m', '1.80 m'],
        correctIndex: 1,
        explanation: 'Minimum mirror height is always half the person’s height: 1.80 / 2 = 0.90 m.',
      },
      {
        id: '2-2-8-q8',
        question: 'A concave mirror has a radius of curvature of 24 cm. Where is its principal focus located?',
        options: ['6 cm from pole', '12 cm from pole', '24 cm from pole', '48 cm from pole'],
        correctIndex: 1,
        explanation: 'Focal length f = R / 2 = 24 / 2 = 12 cm.',
      },
    ],
  },
  {
    topicId: '2-2-9',
    readMinutes: 10,
    definitions: [
      {
        term: 'Refraction of Light',
        definition:
          'The bending of light as it passes obliquely from one transparent medium into another of different optical density, caused by a change in light speed.',
      },
      {
        term: 'Refractive Index (n) & Snell’s Law',
        definition:
          'Snell’s Law: sin i / sin r = constant = n (for light entering a medium from air/vacuum). Also n = speed in air (c) / speed in medium (v) = Real Depth / Apparent Depth.',
      },
      {
        term: 'Critical Angle (C) & Total Internal Reflection (TIR)',
        definition:
          'Critical angle C is the angle of incidence in the DENSER medium for which the refracted angle in air reaches 90° (sin C = 1/n). Exceeding C (i > C) reflects 100% of light back inside the denser medium!',
      },
    ],
    bigIdea:
      'Refraction explains why a swimming pool looks shallower than it really is and why a spoon looks bent in water—while Total Internal Reflection makes diamonds sparkle and sends high-speed internet through hair-thin glass optical fibres!',
    sections: [
      {
        title: '1. Four Versions of Refractive Index & Bending Rules',
        paragraphs: [
          'Optical density is NOT mass density (turpentine is less dense in g/cm³ than water yet bends light MORE!). Remember: Light bends TOWARD the normal entering an optically denser medium (air → glass, slows down), and AWAY from the normal entering a rarer medium (water → air, speeds up):',
        ],
        equation: 'n = sin i / sin r   |   n = c / v   |   n = Real Depth / Apparent Depth   |   n = 1 / sin C',
        bullets: [
          {
            label: 'Worked Apparent Depth Problem',
            detail: 'A coin sits at the bottom of a 12 cm deep tank of water (n = 4/3). Apparent depth = Real depth / n = 12 ÷ (4/3) = 9.0 cm! Vertical apparent upward shift = Real − Apparent = 12 − 9 = 3.0 cm!',
          },
          {
            label: 'Worked Speed Inside Glass',
            detail: 'Crown glass has n = 1.5 and c = 3.0 × 10⁸ m/s. Speed in glass v = c / n = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s.',
          },
        ],
      },
      {
        title: '2. Total Internal Reflection (TIR), Critical Angle & Applications',
        paragraphs: [
          'Two STRICT conditions are tested every year before Total Internal Reflection can happen: (1) Light MUST travel from an optically DENSER medium toward a LESS DENSE medium (e.g. glass → air or water → air, NEVER air → glass!). (2) Angle of incidence i MUST exceed the Critical Angle C (i > C):',
        ],
        equation: 'sin C = 1 / n   (Glass n = 1.5 → C ≈ 41.8°; Water n = 1.33 → C ≈ 48.8°; Diamond n = 2.42 → C ≈ 24.4°)',
        bullets: [
          {
            label: 'Real-World TIR Wonders',
            detail: 'Fibre-optic cables (medical endoscopes & internet cables), 45° totally reflecting prism periscopes & binoculars (clearer than silvered mirrors!), highway mirages on hot tarred roads, fish-eye view underwater, and sparkling cut diamonds.',
          },
        ],
      },
      {
        title: '3. Triangular Prisms, Minimum Deviation & Dispersion',
        paragraphs: [
          'Passing white sunlight through a 60° glass prism splits it into the seven spectrum colours (ROYGBIV: Red deviates LEAST / fastest in glass; Violet slows most and deviates MOST!). At symmetrical minimum deviation Dm through prism angle A:',
        ],
        equation: 'n = sin[(A + Dm)/2] / sin(A/2)',
        callout: {
          kind: 'exam-trap',
          title: 'TIR Direction Check!',
          body: 'Can Total Internal Reflection EVER occur when light travels from air into water or air into glass? NEVER! Light can only bend toward the normal entering a denser medium—TIR strictly requires Denser → Less Dense AND i > C!',
        },
      },
    ],
    examTraps: [
      'Both conditions for TIR: (1) Denser → Less dense medium, AND (2) i > critical angle C.',
      'Reversing ray direction flips refractive index: if air→glass is a_n_g = 1.5, then glass→air is g_n_a = 1 / 1.5 = 2/3.',
      'In prism dispersion of white light, VIOLET bends the most (highest n in glass) and RED bends the least.',
    ],
    recap: [
      'Snell’s Law: n = sin i / sin r = c / v = Real depth / Apparent depth.',
      'Critical angle: sin C = 1 / n.',
      'TIR happens only from denser to rarer medium when i > C (used in optical fibres, prism periscopes, mirages).',
      'White light disperses in a prism because glass slows Violet more than Red.',
    ],
    quiz: [
      {
        id: '2-2-9-q1',
        question: 'A coin lies at the bottom of a swimming pool 2.0 m deep filled with water of refractive index 4/3. What is its apparent depth when viewed vertically from above?',
        options: ['1.33 m', '1.50 m', '1.67 m', '2.67 m'],
        correctIndex: 1,
        explanation: 'Apparent depth = Real depth / n = 2.0 / (4/3) = 6/4 = 1.50 m.',
      },
      {
        id: '2-2-9-q2',
        question: 'Which two conditions MUST both hold for Total Internal Reflection to take place?',
        options: [
          'Light moves from rarer to denser medium and i < C',
          'Light moves from denser to rarer medium and i > C',
          'Light moves at 0° to the normal in glass',
          'Refractive index must be less than 1',
        ],
        correctIndex: 1,
        explanation: 'Light must be leaving a higher-index (denser) medium toward lower-index (rarer) at i > critical angle C.',
      },
      {
        id: '2-2-9-q3',
        question: 'Find the critical angle of a transparent plastic whose refractive index is 2.0.',
        options: ['30°', '42°', '45°', '60°'],
        correctIndex: 0,
        explanation: 'sin C = 1 / n = 1 / 2.0 = 0.5 → C = 30°.',
      },
      {
        id: '2-2-9-q4',
        question: 'Light travels at 3.0 × 10⁸ m/s in air. What is its speed inside glass of refractive index 1.5?',
        options: ['1.5 × 10⁸ m/s', '2.0 × 10⁸ m/s', '3.0 × 10⁸ m/s', '4.5 × 10⁸ m/s'],
        correctIndex: 1,
        explanation: 'v = c / n = (3.0 × 10⁸) / 1.5 = 2.0 × 10⁸ m/s.',
      },
      {
        id: '2-2-9-q5',
        question: 'Why does white light split into seven colours (dispersion) when passing through a glass prism?',
        options: [
          'The prism creates new coloured atoms',
          'Different colours (wavelengths) travel at slightly different speeds in glass and refract by different amounts',
          'Light reflects off only the base',
          'Glass absorbs green light completely',
        ],
        correctIndex: 1,
        explanation: 'Shorter-wavelength violet slows more and refracts more strongly than longer-wavelength red.',
      },
      {
        id: '2-2-9-q6',
        question: 'Why does a pool of apparent water seem to shimmer ahead on a tarred Nigerian highway under scorching afternoon sun (mirage)?',
        options: [
          'Water vapour condenses on hot tar',
          'Layers of hot low-density air near the road refract sky light upward and cause total internal reflection',
          'Sunlight diffracts off pebbles',
          'Shadows reflect off car tyres',
        ],
        correctIndex: 1,
        explanation: 'Hot air near asphalt has a lower refractive index than cooler air above, bending sky rays up by TIR.',
      },
      {
        id: '2-2-9-q7',
        question: 'A 60° equilateral glass prism produces a minimum deviation of 30°. Calculate the refractive index of the glass (sin 45° = 0.707, sin 30° = 0.5).',
        options: ['1.33', '1.41', '1.50', '1.73'],
        correctIndex: 1,
        explanation: 'n = sin[(60+30)/2] / sin(60/2) = sin 45° / sin 30° = 0.707 / 0.5 = 1.414.',
      },
      {
        id: '2-2-9-q8',
        question: 'Which medical and telecommunications technology relies directly on Total Internal Reflection inside flexible glass strands?',
        options: ['X-ray tube', 'Optical fibres (endoscopes & fibre broadband)', 'Pinhole camera', 'Simple plane mirror'],
        correctIndex: 1,
        explanation: 'High-index glass cores inside lower-index cladding bounce light pulses millions of times via TIR.',
      },
    ],
  },
  {
    topicId: '2-2-10',
    readMinutes: 9,
    diagramId: 'optics-raybox',
    definitions: [
      {
        term: 'Converging (Convex) vs Diverging (Concave) Lens',
        definition:
          'A converging lens is thicker at the centre and bends parallel rays together to a real Principal Focus (+f); a diverging lens is thinner at the centre and spreads parallel rays as if coming from a virtual Principal Focus (−f).',
      },
      {
        term: 'Optical Centre (O) & Principal Focus (F)',
        definition:
          'The optical centre is the midpoint of a thin lens through which light rays pass undeviated; F is the point on the principal axis where rays parallel to the axis converge (or appear to diverge from).',
      },
      {
        term: 'Power of a Lens (P)',
        definition:
          'The reciprocal of focal length expressed in METRES: P = 1 / f(m), measured in Dioptres (D). Converging lenses have + power; diverging lenses have − power.',
      },
    ],
    bigIdea:
      'Notice the symmetry: a Converging Lens behaves just like a Concave Mirror (making every image size from huge magnifying glass to tiny camera snapshot), while a Diverging Lens acts like a Convex Mirror (ONLY small upright virtual images)!',
    sections: [
      {
        title: '1. Complete Converging & Diverging Lens Ray-Diagram Map',
        paragraphs: [
          'Every image formed by a thin converging lens flips neatly across 2F, F, and O:',
        ],
        table: {
          headers: ['Object Position (Convex Lens)', 'Image Position & Nature', 'Device Using This Case'],
          rows: [
            ['At infinity (very far)', 'At F · Real, inverted, point-sized', 'Burning paper with sunlight; telescope objective'],
            ['Beyond 2F (u > 2f)', 'Between F and 2F · Real, inverted, diminished', 'Camera & Human Eye'],
            ['Exactly at 2F (u = 2f)', 'At 2F · Real, inverted, same size (m = 1)', '1:1 Optical relay / Photocopier'],
            ['Between F and 2F (f < u < 2f)', 'Beyond 2F · Real, inverted, magnified', 'Slide / Cinema Projector'],
            ['Exactly at F (u = f)', 'At infinity (emerging rays parallel)', 'Spotlight / Collimator beam'],
            ['Inside F (u < f)', 'Same side as object · Virtual, UPRIGHT, magnified', 'Magnifying Glass / Simple Microscope'],
          ],
        },
      },
      {
        title: '2. Thin Lens Equation, Magnification & Lens Power',
        paragraphs: [
          'Using Real-Is-Positive signs (Convex f = +; Concave f = −; Real image v = +; Virtual image v = −):',
        ],
        equation: '1 / f = 1 / u + 1 / v   |   m = v / u   |   Power P (Dioptres) = 1 / f (metres) = 100 / f(cm)',
        bullets: [
          {
            label: 'Worked Projector Lens & Magnification Problem',
            detail: 'A slide projector lens has f = +10 cm and places a slide u = 12 cm away. 1/v = 1/10 − 1/12 = (6 − 5)/60 = 1/60 → v = +60 cm! Magnification m = v / u = 60 / 12 = 5×! Power = 100 / 10 = +10 D.',
          },
          {
            label: 'Worked Diverging (Concave) Lens Check',
            detail: 'Object u = 20 cm from a concave lens of f = −20 cm: 1/v = −1/20 − 1/20 = −2/20 = −1/10 → v = −10 cm (Virtual, upright, half size!). Power = 100 / (−20) = −5.0 D.',
          },
        ],
      },
      {
        title: '3. Minimum Distance Between Object & Real Screen Image (u + v ≥ 4f)',
        paragraphs: [
          'WAEC Practical Shortcut: By displacement method, a converging lens forms a sharp real image on a screen ONLY if screen-to-object distance D ≥ 4f! And if two positions of the lens distance d apart focus on the same fixed screen distance D apart, focal length f = (D² − d²) / (4D)!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Convert cm to Metres for Dioptres!',
          body: 'Lens power P = 1 / f requires focal length f in METRES! For f = 25 cm = 0.25 m, P = 1 / 0.25 = +4.0 D (never 1/25 = 0.04 D!).',
        },
      },
    ],
    examTraps: [
      'A concave (diverging) lens has NEGATIVE focal length (−f) and NEGATIVE dioptre power (−D), and NEVER forms a real image of a real object.',
      'For a screen distance D < 4f, NO real image can be focused by a single convex lens!',
      'Rays passing straight through the Optical Centre O never bend.',
    ],
    recap: [
      'Thin lens formula: 1/f = 1/u + 1/v with m = v/u (Real +, Virtual −).',
      'Convex lens forms real inverted images when u > f, and virtual upright magnified images when u < f.',
      'Concave lens always forms virtual, upright, diminished images.',
      'Power in Dioptres P = 1 / f(m); two lenses in contact add powers P = P₁ + P₂.',
    ],
    quiz: [
      {
        id: '2-2-10-q1',
        question: 'Where must an object be placed in front of a converging lens of focal length 15 cm to act as a magnifying glass (virtual upright image)?',
        options: ['Beyond 30 cm', 'At 30 cm', 'Between 15 cm and 30 cm', 'Less than 15 cm from the lens'],
        correctIndex: 3,
        explanation: 'A converging lens produces a virtual, upright, magnified image only when object distance u < f (here u < 15 cm).',
      },
      {
        id: '2-2-10-q2',
        question: 'Calculate the power of a diverging (concave) spectacle lens whose focal length is 50 cm.',
        options: ['+2.0 D', '−2.0 D', '+0.02 D', '−0.5 D'],
        correctIndex: 1,
        explanation: 'f = −50 cm = −0.50 m. P = 1 / (−0.50) = −2.0 Dioptres.',
      },
      {
        id: '2-2-10-q3',
        question: 'An object placed 24 cm from a converging lens forms a sharp real image 24 cm on the opposite side. What is the focal length of the lens?',
        options: ['6 cm', '12 cm', '24 cm', '48 cm'],
        correctIndex: 1,
        explanation: 'When u = v = 2f (equal-size real image), 2f = 24 cm → f = 12 cm (or 1/f = 1/24 + 1/24 = 1/12).',
      },
      {
        id: '2-2-10-q4',
        question: 'What kind of image does a single diverging (concave) lens ALWAYS form of any real object?',
        options: [
          'Real, inverted, magnified',
          'Virtual, upright, diminished',
          'Real, upright, diminished',
          'Virtual, inverted, same size',
        ],
        correctIndex: 1,
        explanation: 'Diverging lenses spread rays apart so extensions always meet on the object side between F and O, giving a virtual, upright, smaller image.',
      },
      {
        id: '2-2-10-q5',
        question: 'An object 4 cm tall stands 30 cm from a convex lens of focal length 10 cm. What is the magnification and image height?',
        options: ['m = 0.5, hi = 2 cm', 'm = 1.0, hi = 4 cm', 'm = 2.0, hi = 8 cm', 'm = 3.0, hi = 12 cm'],
        correctIndex: 0,
        explanation: '1/v = 1/10 − 1/30 = 2/30 → v = 15 cm. m = v/u = 15/30 = 0.5 → hi = 0.5 × 4 = 2 cm.',
      },
      {
        id: '2-2-10-q6',
        question: 'Which ray passes straight through a thin lens without bending?',
        options: [
          'A ray parallel to the principal axis',
          'A ray directed toward the optical centre (O)',
          'A ray passing through F',
          'A ray hitting the top rim',
        ],
        correctIndex: 1,
        explanation: 'Through the thin optical centre O, opposite faces are parallel so net deviation is zero.',
      },
      {
        id: '2-2-10-q7',
        question: 'A converging lens of power +5.0 D is placed in direct contact with a diverging lens of power −3.0 D. What is the focal length of the combination?',
        options: ['+2.0 cm', '+25 cm', '+50 cm', '−50 cm'],
        correctIndex: 2,
        explanation: 'Combined power P = +5.0 + (−3.0) = +2.0 D → f = 1/2.0 = +0.50 m = +50 cm.',
      },
      {
        id: '2-2-10-q8',
        question: 'What is the minimum distance between an illuminated object and a screen for a convex lens of focal length 15 cm to form a real image on the screen?',
        options: ['15 cm', '30 cm', '45 cm', '60 cm'],
        correctIndex: 3,
        explanation: 'Minimum object-to-screen separation for real focusing is 4f = 4 × 15 = 60 cm.',
      },
    ],
  },
  {
    topicId: '2-2-11',
    readMinutes: 9,
    diagramId: 'optics-raybox',
    definitions: [
      {
        term: 'Accommodation',
        definition:
          'The automatic ability of the human eye’s ciliary muscles to alter the shape and focal length of the crystalline eye lens to focus near and distant objects sharply onto the retina.',
      },
      {
        term: 'Myopia (Short-Sightedness)',
        definition:
          'Eye defect where distant objects focus IN FRONT of the retina (eyeball too long or lens too strong). Corrected by a DIVERGING (Concave) lens!',
      },
      {
        term: 'Hypermetropia (Long-Sightedness)',
        definition:
          'Eye defect where near objects focus BEHIND the retina (eyeball too short or lens too weak). Corrected by a CONVERGING (Convex) lens!',
      },
      {
        term: 'Astronomical Telescope (Normal Adjustment)',
        definition:
          'Two convex lenses (long-focus Objective fo + short-focus Eyepiece fe) separated by distance L = fo + fe, giving angular magnification M = fo / fe.',
      },
    ],
    bigIdea:
      'Your eyeball is nature’s autofocus camera: Pupil/Iris = Diaphragm/Aperture, Retina = Sensor/Film, and Eyelid = Shutter—and when focus misses the retina, simple + or − spectacle lenses pull the image right back onto it!',
    sections: [
      {
        title: '1. Comparing the Human Eye and Box Camera',
        paragraphs: [
          'Know every analogous part between biological eye and photographic camera (a classic WAEC table):',
        ],
        table: {
          headers: ['Function', 'Human Eye', 'Photographic Camera'],
          rows: [
            ['Focusing light (real inverted image)', 'Cornea & variable-shape Eye Lens', 'Movable glass Camera Lens (fixed f)'],
            ['Controlling brightness / light intake', 'Iris & Pupil', 'Diaphragm & Aperture'],
            ['Light-sensitive screen', 'Retina (rods & cones)', 'Sensor (CCD/CMOS) or Film'],
            ['Eliminating internal reflections', 'Black Choroid layer', 'Matt-black painted inner body'],
            ['Method of focusing near/far', 'Ciliary muscles change focal length f', 'Rack moves lens closer/farther (changes v)'],
          ],
        },
      },
      {
        title: '2. Eye Defects & Spectacle Prescription Calculations',
        paragraphs: [
          'Normal human near point is D = 25 cm (least distance of distinct vision) and far point is Infinity:',
        ],
        bullets: [
          {
            label: 'Myopia (Short-sighted: sees near clearly, blurs far)',
            detail: 'Correction: Concave (Diverging) lens of focal length f = −(person’s far point)! Worked: If a myopic student cannot see clearly beyond 200 cm, prescribe a diverging lens placing infinity at u = ∞ → v = −200 cm → f = −200 cm (−2.0 m) → Power = −0.5 D!',
          },
          {
            label: 'Hypermetropia (Long-sighted: sees far clearly, blurs near)',
            detail: 'Correction: Convex (Converging) lens moving 25 cm out to the person’s near point! Worked: If near point is 100 cm, u = +25 cm and v = −100 cm (virtual upright image at person’s own near point!): 1/f = 1/25 − 1/100 = 3/100 → f = +33.3 cm (+3.0 D)!',
          },
          {
            label: 'Presbyopia & Astigmatism',
            detail: 'Presbyopia (age-stiffened ciliary/lens losing accommodation → bifocal lens). Astigmatism (uneven cornea curvature causing horizontal/vertical lines to blur differently → CYLINDRICAL lens!).',
          },
        ],
      },
      {
        title: '3. Simple Microscope, Compound Microscope & Telescopes',
        paragraphs: [
          'For normal adjustment (final image at infinity for relaxed viewing):',
        ],
        equation: 'Magnifying glass: M = 1 + D/f (or D/f)   |   Astronomical Telescope: M = fo / fe, Length = fo + fe',
        callout: {
          kind: 'mnemonic',
          title: 'Defect Remedy Shortcut: Myopia → Concave, Hypermetropia → Convex',
          body: 'Myopia has a short word ("My" = near only) → lens pushes rays OUT (Diverging/Concave). Hypermetropia has an "o" -> Convex! And Astigmatism ALWAYS uses a CYLINDRICAL lens.',
        },
      },
    ],
    examTraps: [
      'Both camera and eye adjust focus differently: Camera changes LENS-TO-FILM distance (fixed f); Eye changes LENS FOCAL LENGTH (fixed eyeball length)!',
      'Astronomical telescope in normal adjustment has length L = fo + fe (sum of focal lengths) and final image INVERTED.',
      'Myopia always uses a CONCAVE lens; Hypermetropia always uses a CONVEX lens; Astigmatism uses a CYLINDRICAL lens.',
    ],
    recap: [
      'Eye focuses by altering lens focal length (accommodation); Camera shifts lens position v.',
      'Myopia (focus before retina) fixed by Concave lens; Hypermetropia (focus behind retina) fixed by Convex lens.',
      'Astigmatism fixed by Cylindrical lens; Presbyopia fixed by Bifocals.',
      'Astronomical telescope (normal adjustment): M = fo / fe and separation L = fo + fe.',
    ],
    quiz: [
      {
        id: '2-2-11-q1',
        question: 'Which part of a photographic camera performs the same role as the RETINA of the human eye?',
        options: ['Aperture diaphragm', 'Lens', 'Shutter', 'Film / electronic sensor'],
        correctIndex: 3,
        explanation: 'Both the retina and camera sensor/film capture the inverted real image formed by the lens.',
      },
      {
        id: '2-2-11-q2',
        question: 'In a short-sighted (myopic) eye, light from a distant tree converges:',
        options: [
          'Behind the retina, corrected by a convex lens',
          'In front of the retina, corrected by a diverging (concave) lens',
          'Directly on the blind spot',
          'On the iris, corrected by a cylindrical lens',
        ],
        correctIndex: 1,
        explanation: 'Excess converging power brings rays to focus before the retina; a concave lens diverges them back onto the retina.',
      },
      {
        id: '2-2-11-q3',
        question: 'How does the human eye adjust focus from reading a book (near) to viewing a distant mountain (far)?',
        options: [
          'The eyeball elongates physically',
          'Ciliary muscles alter the thickness and focal length of the eye lens (accommodation)',
          'The iris changes colour',
          'The retina moves backward',
        ],
        correctIndex: 1,
        explanation: 'Ciliary muscles relax to flatten the lens (longer f) for distance and contract to thicken it (shorter f) for close work.',
      },
      {
        id: '2-2-11-q4',
        question: 'An astronomical telescope in normal adjustment has an objective lens of focal length 80 cm and an eyepiece of focal length 4.0 cm. What are its magnifying power and length?',
        options: ['M = 20, L = 84 cm', 'M = 20, L = 76 cm', 'M = 320, L = 84 cm', 'M = 0.05, L = 84 cm'],
        correctIndex: 0,
        explanation: 'M = fo / fe = 80 / 4 = 20; Length between lenses = fo + fe = 80 + 4 = 84 cm.',
      },
      {
        id: '2-2-11-q5',
        question: 'Which optical defect—caused by uneven curvature of the cornea so vertical lines blur while horizontal lines look sharp—is corrected with cylindrical lenses?',
        options: ['Myopia', 'Hypermetropia', 'Astigmatism', 'Presbyopia'],
        correctIndex: 2,
        explanation: 'Cylindrical lenses correct directional asymmetry in corneal curvature.',
      },
      {
        id: '2-2-11-q6',
        question: 'A long-sighted man has a near point of 50 cm instead of the normal 25 cm. Calculate the focal length of the spectacle lens he needs for reading at 25 cm.',
        options: ['−50 cm', '+25 cm', '+50 cm', '+16.7 cm'],
        correctIndex: 2,
        explanation: 'u = +25 cm, v = −50 cm: 1/f = 1/25 − 1/50 = 1/50 → f = +50 cm (converging lens).',
      },
      {
        id: '2-2-11-q7',
        question: 'For a compound microscope to achieve high overall magnification, how should its objective and eyepiece focal lengths compare?',
        options: [
          'Objective has very long f, eyepiece short f',
          'BOTH objective and eyepiece have short focal lengths (objective very short)',
          'Both must be diverging lenses',
          'Eyepiece has 100 cm focal length',
        ],
        correctIndex: 1,
        explanation: 'Unlike a telescope, a compound microscope uses two short-focal-length converging lenses.',
      },
      {
        id: '2-2-11-q8',
        question: 'What is the least distance of distinct vision (normal near point) for a healthy young adult eye?',
        options: ['5 cm', '15 cm', '25 cm', '100 cm'],
        correctIndex: 2,
        explanation: 'Standard accepted normal near point D = 25 cm.',
      },
    ],
  },
  {
    topicId: '2-2-12',
    readMinutes: 10,
    definitions: [
      {
        term: 'Coulomb’s Law',
        definition:
          'The electrostatic force between two stationary point charges is directly proportional to the product of their magnitudes and inversely proportional to the square of their separation: F = k q₁ q₂ / r² (k = 1/(4πε₀) ≈ 9.0 × 10⁹ N m² C⁻²).',
      },
      {
        term: 'Electric Field Intensity (E)',
        definition:
          'The electrostatic force experienced per unit positive test charge placed at that point: E = F / q = kQ / r² (vector, unit N C⁻¹ or V m⁻¹).',
      },
      {
        term: 'Electric Potential (V)',
        definition:
          'Work done in bringing a unit positive charge from infinity to that point against the electric field: V = W / q = kQ / r (scalar, unit Volt V = J C⁻¹).',
      },
      {
        term: 'Capacitance (C)',
        definition:
          'The ratio of charge stored on either conductor plate to the potential difference across them: C = Q / V = εA / d (unit Farad F; usually μF = 10⁻⁶ F).',
      },
    ],
    bigIdea:
      'Rubbing a plastic biro on hair moves ELECTRONS (never protons!), building invisible electric fields that pick up paper scraps, guide lightning into copper arrestor rods, and store flash energy inside capacitors!',
    sections: [
      {
        title: '1. Charging Methods, Gold-Leaf Electroscope & Lightning Conductors',
        paragraphs: [
          'Positive charge means LOSS of electrons; negative charge means GAIN of electrons (protons stay locked inside atomic nuclei!).',
        ],
        bullets: [
          {
            label: 'Three Ways to Charge & Electroscope Tests',
            detail: 'Friction (ebonite rubbed with fur → negative; glass rubbed with silk → positive); Contact (shares same sign); Induction (produces OPPOSITE charge without touching!). On a charged Gold-Leaf Electroscope, ONLY further DIVERGENCE proves same-sign charge! Collapse happens for BOTH opposite charge AND neutral conductors!',
          },
          {
            label: 'Sharp Points & Lightning Arrestor Action (Point Action)',
            detail: 'Charge packs densely onto sharp needle tips, creating huge local electric fields that ionise air ("electric wind"). A pointed copper lightning rod on tall roofs discharges storm clouds quietly via ionised air OR safely funnels strikes straight into buried earth plates!',
          },
        ],
      },
      {
        title: '2. Coulomb’s Law, Field E & Potential V Formulas',
        paragraphs: [
          'Notice which formula uses r² (Vectors F and E) and which uses r (Scalars V and Potential Energy!):',
        ],
        equation: 'F = kq₁q₂ / r²   |   E = F/q = kQ / r² = V / d (uniform plates)   |   V = kQ / r = W / q',
        bullets: [
          {
            label: 'Worked Parallel-Plate Electric Field Problem',
            detail: 'Two parallel metal plates 0.02 m apart connect to a 400 V battery. Uniform Electric Field E = V / d = 400 / 0.02 = 20,000 V/m (N/C). Force on an electron (e = 1.6 × 10⁻¹⁹ C): F = qE = 3.2 × 10⁻¹⁵ N!',
          },
        ],
      },
      {
        title: '3. Capacitors: Series vs Parallel & Stored Energy (OPPOSITE of Resistors!)',
        paragraphs: [
          'Watch carefully: Capacitors add the EXACT OPPOSITE way from Resistors!',
        ],
        equation: 'Parallel: C_total = C₁ + C₂   |   Series: 1/C_total = 1/C₁ + 1/C₂   |   Energy E = ½CV² = ½QV = Q²/(2C)',
        callout: {
          kind: 'exam-trap',
          title: 'Series vs Parallel Capacitors & Electroscope Trap!',
          body: '1. Capacitors in PARALLEL simply ADD (C₁ + C₂), whereas Capacitors in SERIES use reciprocals (1/C₁ + 1/C₂)! (Exact opposite of resistors!). 2. On a Gold-Leaf Electroscope, ONLY leaf DIVERGENCE confirms a test charge matches the electroscope’s sign.',
        },
      },
    ],
    examTraps: [
      'A glass rod rubbed with silk becomes positive ONLY because ELECTRONS transferred from glass to silk—protons NEVER move during friction!',
      'Electric Field E falls off as 1/r² (vector), whereas Electric Potential V falls off as 1/r (scalar).',
      'Capacitors in parallel add directly (C = C₁ + C₂); capacitors in series combine via reciprocals.',
    ],
    recap: [
      'Charging by friction/contact/induction always shifts electrons.',
      'Lightning arrestors exploit sharp-point charge concentration and safe earthing.',
      'Coulomb’s Law F = kq₁q₂/r²; uniform plate field E = V/d; work W = qV.',
      'Capacitors: Q = CV; Energy = ½CV²; Parallel adds C₁ + C₂, Series uses 1/C₁ + 1/C₂.',
    ],
    quiz: [
      {
        id: '2-2-12-q1',
        question: 'When an ebonite rod becomes negatively charged after being rubbed with fur, what actually happened?',
        options: [
          'Protons moved from ebonite to fur',
          'Electrons transferred from fur onto the ebonite rod',
          'Neutrons split into charges',
          'Friction created brand new electrons from vacuum',
        ],
        correctIndex: 1,
        explanation: 'Static charging moves only outer electrons; fur lost electrons and ebonite gained them.',
      },
      {
        id: '2-2-12-q2',
        question: 'What separation effect happens to the electrostatic force between two point charges if the distance r between them is DOUBLED?',
        options: [
          'Force doubles',
          'Force halves',
          'Force drops to one-quarter (1/4)',
          'Force drops to one-eighth',
        ],
        correctIndex: 2,
        explanation: 'By Coulomb’s inverse-square law F ∝ 1/r², doubling r reduces force by 2² = 4.',
      },
      {
        id: '2-2-12-q3',
        question: 'Two capacitors of 4 μF and 6 μF are connected in PARALLEL across a 10 V supply. Calculate total capacitance and total energy stored.',
        options: ['2.4 μF, 120 μJ', '10 μF, 500 μJ', '10 μF, 1,000 μJ', '2.4 μF, 240 μJ'],
        correctIndex: 1,
        explanation: 'Parallel C = 4 + 6 = 10 μF. Energy = ½CV² = ½ × (10 × 10⁻⁶) × 10² = 500 × 10⁻⁶ J = 500 μJ.',
      },
      {
        id: '2-2-12-q4',
        question: 'Which observation on a positively charged Gold-Leaf Electroscope PROVES that an approaching rod is ALSO positively charged?',
        options: [
          'The leaves collapse slightly',
          'The leaves diverge wider apart',
          'The leaves do not move at all',
          'The glass case warms up',
        ],
        correctIndex: 1,
        explanation: 'Increased leaf divergence happens solely when an identical-sign charge repels more positive charge down into the leaves.',
      },
      {
        id: '2-2-12-q5',
        question: 'Two horizontal metal plates 4.0 mm (0.004 m) apart have a potential difference of 200 V between them. What is the electric field strength between the plates?',
        options: ['0.8 V/m', '800 V/m', '50,000 V/m', '5,000 V/m'],
        correctIndex: 2,
        explanation: 'E = V / d = 200 / 0.004 = 50,000 V/m.',
      },
      {
        id: '2-2-12-q6',
        question: 'Calculate the equivalent capacitance of two 6 μF capacitors connected in SERIES.',
        options: ['1.5 μF', '3.0 μF', '6.0 μF', '12.0 μF'],
        correctIndex: 1,
        explanation: '1/C = 1/6 + 1/6 = 2/6 = 1/3 → C = 3.0 μF.',
      },
      {
        id: '2-2-12-q7',
        question: 'Why does a lightning conductor finish in sharp pointed spikes at the top of a tall building?',
        options: [
          'To scare birds away',
          'High surface charge density at sharp points ionises surrounding air (point action) to neutralise or safely conduct storm charge to earth',
          'To insulate the roof from rain',
          'To store electricity inside bricks',
        ],
        correctIndex: 1,
        explanation: 'Charge concentrates sharply at pointed tips, creating intense electric fields that discharge clouds safely to ground.',
      },
      {
        id: '2-2-12-q8',
        question: 'How much work is done in moving a +3.0 C charge across a potential difference of 12 V?',
        options: ['4.0 J', '15 J', '36 J', '0.25 J'],
        correctIndex: 2,
        explanation: 'W = qV = 3.0 × 12 = 36 J.',
      },
    ],
  },
];
