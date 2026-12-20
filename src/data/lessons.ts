import type { DrawingLesson } from '../types';

/**
 * Pure JSON-serializable, platform-agnostic lesson library.
 * Uses normalized vector drawing primitives (viewBox 400×300) so the exact
 * same records can be imported directly by both the Web app and the future Android app.
 */
export const DRAWING_LESSONS: DrawingLesson[] = [
  {
    id: 'smiling-sun',
    schemaVersion: 1,
    categoryId: 'nature',
    levelId: 'little',
    ageGroup: '3–5',
    difficulty: 'easy',
    tier: 'free',
    isFeatured: false,
    isPopular: true,
    estimatedMinutes: 5,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_nature_scenery_1797710274136.jpg',
    title: { en: 'Smiling Sun', hi: 'मुस्कुराता सूरज' },
    summary: {
      en: 'Start with a big sunny circle, add cheerful rays, and finish with a happy smiling face.',
      hi: 'एक बड़े गोले से शुरुआत करें, किरणें जोड़ें और एक प्यारी मुस्कान बनाएँ।',
    },
    supplies: [
      { en: 'Yellow & orange crayons', hi: 'पीले और नारंगी क्रेयॉन' },
      { en: 'Black marker or dark pencil', hi: 'काला मार्कर या गहरी पेंसिल' },
    ],
    palette: ['#F59E0B', '#F97316', '#FEF3C7', '#1E293B'],
    accentHex: '#FEF3C7',
    accentBg: 'bg-[#FEF3C7]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw a big circle', hi: 'एक बड़ा गोला बनाएँ' },
        instruction: {
          en: 'Draw one round circle right in the middle of your paper.',
          hi: 'अपने पन्ने के बीच में एक सुंदर गोल घेरा बनाएँ।',
        },
        tip: {
          en: 'Go slowly around — it does not have to be perfect!',
          hi: 'धीरे-धीरे घुमाएँ — इसे बिल्कुल सही होना ज़रूरी नहीं है!',
        },
        shapes: [
          { kind: 'circle', cx: 200, cy: 150, r: 64, stroke: '#1E293B', strokeWidth: 5, fill: '#FDE68A' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add four main rays', hi: 'चार मुख्य किरणें जोड़ें' },
        instruction: {
          en: 'Draw four short straight lines pointing up, down, left, and right.',
          hi: 'ऊपर, नीचे, बाएँ और दाएँ चार छोटी सीधी रेखाएँ बनाएँ।',
        },
        tip: {
          en: 'Leave a tiny gap between the circle and each ray.',
          hi: 'गोले और हर किरण के बीच थोड़ी सी जगह छोड़ें।',
        },
        shapes: [
          { kind: 'line', x1: 200, y1: 72, x2: 200, y2: 38, stroke: '#F97316', strokeWidth: 6, strokeLinecap: 'round' },
          { kind: 'line', x1: 200, y1: 228, x2: 200, y2: 262, stroke: '#F97316', strokeWidth: 6, strokeLinecap: 'round' },
          { kind: 'line', x1: 122, y1: 150, x2: 88, y2: 150, stroke: '#F97316', strokeWidth: 6, strokeLinecap: 'round' },
          { kind: 'line', x1: 278, y1: 150, x2: 312, y2: 150, stroke: '#F97316', strokeWidth: 6, strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Add diagonal rays', hi: 'तिरछी किरणें जोड़ें' },
        instruction: {
          en: 'Draw four more rays in the corners between the first lines.',
          hi: 'पहली रेखाओं के बीच के कोनों में चार और किरणें बनाएँ।',
        },
        tip: {
          en: 'Try making every ray look happy and bouncy.',
          hi: 'हर किरण को थोड़ा चमकता और सुंदर बनाएँ।',
        },
        shapes: [
          { kind: 'line', x1: 145, y1: 95, x2: 120, y2: 70, stroke: '#F59E0B', strokeWidth: 5, strokeLinecap: 'round' },
          { kind: 'line', x1: 255, y1: 95, x2: 280, y2: 70, stroke: '#F59E0B', strokeWidth: 5, strokeLinecap: 'round' },
          { kind: 'line', x1: 145, y1: 205, x2: 120, y2: 230, stroke: '#F59E0B', strokeWidth: 5, strokeLinecap: 'round' },
          { kind: 'line', x1: 255, y1: 205, x2: 280, y2: 230, stroke: '#F59E0B', strokeWidth: 5, strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Give your sun a smile', hi: 'सूरज को मुस्कान दें' },
        instruction: {
          en: 'Add two round eyes, rosy cheeks, and a wide smiling curve.',
          hi: 'दो गोल आँखें, गुलाबी गाल और एक बड़ी प्यारी मुस्कान बनाएँ।',
        },
        tip: {
          en: 'Little curved eyebrows make the smile extra cheerful!',
          hi: 'हल्की मुड़ी भौंहें मुस्कान को और प्यारा बनाती हैं!',
        },
        shapes: [
          { kind: 'circle', cx: 178, cy: 138, r: 6, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 222, cy: 138, r: 6, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 162, cy: 158, r: 8, fill: '#FB7185', stroke: 'none' },
          { kind: 'circle', cx: 238, cy: 158, r: 8, fill: '#FB7185', stroke: 'none' },
          { kind: 'path', d: 'M 176 164 Q 200 188 224 164', stroke: '#1E293B', strokeWidth: 5, fill: 'none', strokeLinecap: 'round' },
        ],
      },
    ],
  },
  {
    id: 'friendly-cat',
    schemaVersion: 1,
    categoryId: 'animals',
    levelId: 'little',
    ageGroup: '3–5',
    difficulty: 'easy',
    tier: 'free',
    isFeatured: true,
    isPopular: true,
    estimatedMinutes: 7,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_animals_1797710273806.jpg',
    title: { en: 'Friendly Cat', hi: 'प्यारी बिल्ली' },
    summary: {
      en: 'Turn a soft circle and two triangles into an adorable kitten with whiskers.',
      hi: 'एक गोल घेरे और दो तिकोने कानों से मूँछों वाली प्यारी बिल्ली बनाएँ।',
    },
    supplies: [
      { en: 'Orange or gray pencil', hi: 'नारंगी या सलेटी पेंसिल' },
      { en: 'Pink crayon for ears and nose', hi: 'कान और नाक के लिए गुलाबी रंग' },
    ],
    palette: ['#F97316', '#FED7AA', '#FB7185', '#1E293B'],
    accentHex: '#FFEDD5',
    accentBg: 'bg-[#FFEDD5]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the kitten head', hi: 'बिल्ली का चेहरा बनाएँ' },
        instruction: {
          en: 'Draw a gentle wide oval in the center of the page.',
          hi: 'पन्ने के बीच में एक बड़ा और हल्का चपटा गोला बनाएँ।',
        },
        tip: {
          en: 'Wider ovals make kittens look extra cuddly!',
          hi: 'थोड़ा चौड़ा गोला बिल्ली के चेहरे को और क्यूट बनाता है!',
        },
        shapes: [
          { kind: 'ellipse', cx: 200, cy: 162, rx: 78, ry: 66, stroke: '#1E293B', strokeWidth: 5, fill: '#FFEDD5' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add pointy ears', hi: 'दो प्यारे कान बनाएँ' },
        instruction: {
          en: 'Draw two rounded triangles on top of the head with pink insides.',
          hi: 'सिर के ऊपर दो तिकोने कान बनाएँ और अंदर गुलाबी रंग भरें।',
        },
        tip: {
          en: 'Place the ears a bit apart so there is room for a cute forehead.',
          hi: 'दोनों कानों के बीच थोड़ी दूरी रखें ताकि माथा साफ़ दिखे।',
        },
        shapes: [
          { kind: 'polygon', points: '132,124 140,66 178,102', stroke: '#1E293B', strokeWidth: 5, fill: '#FFEDD5', strokeLinejoin: 'round' },
          { kind: 'polygon', points: '268,124 260,66 222,102', stroke: '#1E293B', strokeWidth: 5, fill: '#FFEDD5', strokeLinejoin: 'round' },
          { kind: 'polygon', points: '144,114 148,84 168,104', stroke: 'none', fill: '#FDA4AF' },
          { kind: 'polygon', points: '256,114 252,84 232,104', stroke: 'none', fill: '#FDA4AF' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Eyes, nose & mouth', hi: 'आँखें, नाक और मुस्कान' },
        instruction: {
          en: 'Draw two shiny eyes, a little triangle nose, and two curved smile loops.',
          hi: 'दो चमकती आँखें, छोटी तिकोनी नाक और मुस्कान की दो रेखाएँ बनाएँ।',
        },
        tip: {
          en: 'Add a tiny white dot inside each eye to make them sparkle.',
          hi: 'आँखों में एक छोटा सफ़ेद बिंदु बनाकर चमक जोड़ें।',
        },
        shapes: [
          { kind: 'circle', cx: 170, cy: 152, r: 9, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 167, cy: 149, r: 3, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'circle', cx: 230, cy: 152, r: 9, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 227, cy: 149, r: 3, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'polygon', points: '192,166 208,166 200,178', fill: '#E11D48', stroke: '#1E293B', strokeWidth: 2, strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 200 178 Q 186 196 174 186', stroke: '#1E293B', strokeWidth: 4, fill: 'none', strokeLinecap: 'round' },
          { kind: 'path', d: 'M 200 178 Q 214 196 226 186', stroke: '#1E293B', strokeWidth: 4, fill: 'none', strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Draw playful whiskers', hi: 'मज़ेदार मूँछें जोड़ें' },
        instruction: {
          en: 'Finish with three gentle whisker lines on each cheek and three forehead stripes.',
          hi: 'दोनों गालों पर तीन-तीन मूँछें और माथे पर तीन छोटी धारियाँ बनाएँ।',
        },
        tip: {
          en: 'Light quick flicks make whiskers look wispy and soft.',
          hi: 'हल्के हाथ से रेखाएँ खींचने से मूँछें बहुत प्यारी लगती हैं।',
        },
        shapes: [
          { kind: 'line', x1: 142, y1: 166, x2: 100, y2: 158, stroke: '#1E293B', strokeWidth: 3.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 142, y1: 176, x2: 96, y2: 178, stroke: '#1E293B', strokeWidth: 3.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 146, y1: 186, x2: 108, y2: 198, stroke: '#1E293B', strokeWidth: 3.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 258, y1: 166, x2: 300, y2: 158, stroke: '#1E293B', strokeWidth: 3.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 258, y1: 176, x2: 304, y2: 178, stroke: '#1E293B', strokeWidth: 3.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 254, y1: 186, x2: 292, y2: 198, stroke: '#1E293B', strokeWidth: 3.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 200, y1: 102, x2: 200, y2: 120, stroke: '#EA580C', strokeWidth: 5, strokeLinecap: 'round' },
          { kind: 'line', x1: 184, y1: 106, x2: 188, y2: 122, stroke: '#EA580C', strokeWidth: 4, strokeLinecap: 'round' },
          { kind: 'line', x1: 216, y1: 106, x2: 212, y2: 122, stroke: '#EA580C', strokeWidth: 4, strokeLinecap: 'round' },
        ],
      },
    ],
  },
  {
    id: 'shiny-apple',
    schemaVersion: 1,
    categoryId: 'fruits',
    levelId: 'little',
    ageGroup: '3–5',
    difficulty: 'easy',
    tier: 'free',
    isFeatured: true,
    isPopular: false,
    estimatedMinutes: 5,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_fruits_veg_1797710273864.jpg',
    title: { en: 'Shiny Apple', hi: 'रसीला सेब' },
    summary: {
      en: 'Learn to draw a crisp red apple with a cute stem, fresh green leaf, and glossy shine.',
      hi: 'डंठल, हरी पत्ती और चमक के साथ एक सुंदर लाल सेब बनाना सीखें।',
    },
    supplies: [
      { en: 'Red & green crayons', hi: 'लाल और हरे क्रेयॉन' },
      { en: 'Brown pencil for the stem', hi: 'डंठल के लिए भूरी पेंसिल' },
    ],
    palette: ['#E11D48', '#FB7185', '#10B981', '#92400E'],
    accentHex: '#FFEDD5',
    accentBg: 'bg-[#FFEDD5]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw two curved sides', hi: 'सेब के गोल किनारे बनाएँ' },
        instruction: {
          en: 'Draw a big heart-like plump curve with a gentle dip at the top and bottom.',
          hi: 'ऊपर और नीचे हल्के मोड़ के साथ एक गोल दिल जैसा आकार बनाएँ।',
        },
        tip: {
          en: 'Make the bottom just a little narrower than the top.',
          hi: 'नीचे का हिस्सा ऊपर से थोड़ा छोटा रखें।',
        },
        shapes: [
          { kind: 'path', d: 'M 200 102 C 156 76 112 110 122 168 C 132 224 176 248 200 232 C 224 248 268 224 278 168 C 288 110 244 76 200 102 Z', stroke: '#1E293B', strokeWidth: 5, fill: '#F43F5E', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add the wooden stem', hi: 'छोटा डंठल जोड़ें' },
        instruction: {
          en: 'Draw a short slightly curved brown stem rising from the top dip.',
          hi: 'ऊपर के बीच वाले मोड़ से एक छोटा भूरा डंठल बनाएँ।',
        },
        tip: {
          en: 'Tilt the stem gently to one side for extra charm.',
          hi: 'डंठल को हल्का एक तरफ झुकाएँ।',
        },
        shapes: [
          { kind: 'path', d: 'M 200 104 Q 204 72 216 56', stroke: '#78350F', strokeWidth: 9, fill: 'none', strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw a fresh green leaf', hi: 'ताज़ी हरी पत्ती बनाएँ' },
        instruction: {
          en: 'Attach a playful leaf curving outward beside the stem.',
          hi: 'डंठल के पास बाहर की ओर फैली एक हरी पत्ती बनाएँ।',
        },
        tip: {
          en: 'Add one center vein line inside the leaf.',
          hi: 'पत्ती के बीच में एक पतली रेखा खींचें।',
        },
        shapes: [
          { kind: 'path', d: 'M 206 88 Q 246 54 274 78 Q 244 108 206 88 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#10B981', strokeLinejoin: 'round' },
          { kind: 'line', x1: 212, y1: 86, x2: 262, y2: 78, stroke: '#047857', strokeWidth: 2.5, strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Add shine and smile', hi: 'चमक और मुस्कान जोड़ें' },
        instruction: {
          en: 'Draw a curved white shine highlight on the side and a tiny friendly smile if you like.',
          hi: 'किनारे पर सफ़ेद चमक की रेखा और एक प्यारी मुस्कान बनाएँ।',
        },
        tip: {
          en: 'White shine lines make fruit look crisp and juicy!',
          hi: 'सफ़ेद चमक फल को ताज़ा और चमकदार दिखाती है!',
        },
        shapes: [
          { kind: 'path', d: 'M 148 134 Q 140 156 148 176', stroke: '#FFFFFF', strokeWidth: 6, fill: 'none', strokeLinecap: 'round' },
          { kind: 'circle', cx: 152, cy: 192, r: 4, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'circle', cx: 184, cy: 162, r: 5, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 216, cy: 162, r: 5, fill: '#1E293B', stroke: 'none' },
          { kind: 'path', d: 'M 186 180 Q 200 194 214 180', stroke: '#1E293B', strokeWidth: 4, fill: 'none', strokeLinecap: 'round' },
        ],
      },
    ],
  },
  {
    id: 'happy-bird',
    schemaVersion: 1,
    categoryId: 'birds',
    levelId: 'young',
    ageGroup: '6–8',
    difficulty: 'easy',
    tier: 'free',
    isFeatured: true,
    isPopular: true,
    estimatedMinutes: 7,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_birds_1797710273909.jpg',
    title: { en: 'Happy Bluebird', hi: 'प्यारी नीली चिड़िया' },
    summary: {
      en: 'Draw a cheerful round bird sitting on a leafy branch with a tiny beak and fluttering wing.',
      hi: 'एक गोल आकृति, छोटी चोंच और पंख जोड़कर डाली पर बैठी प्यारी चिड़िया बनाएँ।',
    },
    supplies: [
      { en: 'Sky blue, yellow & brown pencils', hi: 'नीली, पीली और भूरी पेंसिल' },
      { en: 'Green marker for tiny leaves', hi: 'पत्तियों के लिए हरा मार्कर' },
    ],
    palette: ['#0284C7', '#38BDF8', '#F59E0B', '#059669'],
    accentHex: '#E0F2FE',
    accentBg: 'bg-[#E0F2FE]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the plump body', hi: 'चिड़िया का गोल शरीर बनाएँ' },
        instruction: {
          en: 'Draw a rounded egg shape tilted gently up on the left side.',
          hi: 'बाईं ओर हल्का ऊपर झुका हुआ गोल अंडाकार शरीर बनाएँ।',
        },
        tip: {
          en: 'Keep your lines soft so your bird looks fluffy.',
          hi: 'रेखाओं को हल्का और गोल रखें ताकि चिड़िया प्यारी दिखे।',
        },
        shapes: [
          { kind: 'ellipse', cx: 200, cy: 148, rx: 66, ry: 54, stroke: '#1E293B', strokeWidth: 5, fill: '#7DD3FC' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add beak, wing & tail', hi: 'चोंच, पंख और पूँछ जोड़ें' },
        instruction: {
          en: 'Add a small triangle beak on the left, a curved wing inside, and three tail feathers.',
          hi: 'बाईं तरफ छोटी तिकोनी चोंच, बीच में मुड़ा पंख और पीछे पूँछ बनाएँ।',
        },
        tip: {
          en: 'Curve the wing like a happy sideways teardrop.',
          hi: 'पंख को पानी की बूँद जैसा घुमावदार बनाएँ।',
        },
        shapes: [
          { kind: 'polygon', points: '138,136 112,146 138,158', stroke: '#1E293B', strokeWidth: 4, fill: '#F59E0B', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 258 138 L 308 118 L 298 148 L 314 156 L 258 164 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#0284C7', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 192 146 Q 228 128 246 164 Q 204 188 184 162 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#38BDF8', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw a sparkling eye', hi: 'चमकती आँख और गाल बनाएँ' },
        instruction: {
          en: 'Add a round bright eye with a white highlight dot and a rosy cheek.',
          hi: 'एक गोल चमकती आँख, छोटा सफ़ेद बिंदु और गुलाबी गाल बनाएँ।',
        },
        tip: {
          en: 'A tiny white dot brings your bird right to life!',
          hi: 'आँख में सफ़ेद बिंदु चिड़िया को जीवंत बना देता है!',
        },
        shapes: [
          { kind: 'circle', cx: 162, cy: 132, r: 8, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 160, cy: 129, r: 2.5, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'circle', cx: 170, cy: 152, r: 7, fill: '#FDA4AF', stroke: 'none' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Perch on a leafy twig', hi: 'पत्तेदार डाली पर बिठाएँ' },
        instruction: {
          en: 'Draw a cozy brown branch beneath tiny feet and add two bright green leaves.',
          hi: 'छोटे पैरों के नीचे भूरी डाली और दो हरी पत्तियाँ बनाएँ।',
        },
        tip: {
          en: 'Draw three short lines for each little toe.',
          hi: 'हर पंजे के लिए तीन छोटी रेखाएँ खींचें।',
        },
        shapes: [
          { kind: 'line', x1: 72, y1: 222, x2: 332, y2: 204, stroke: '#92400E', strokeWidth: 10, strokeLinecap: 'round' },
          { kind: 'line', x1: 184, y1: 200, x2: 184, y2: 218, stroke: '#D97706', strokeWidth: 4.5, strokeLinecap: 'round' },
          { kind: 'line', x1: 214, y1: 198, x2: 214, y2: 216, stroke: '#D97706', strokeWidth: 4.5, strokeLinecap: 'round' },
          { kind: 'path', d: 'M 284 206 Q 294 176 322 184 Q 312 206 284 206 Z', stroke: '#1E293B', strokeWidth: 3.5, fill: '#34D399' },
          { kind: 'path', d: 'M 118 219 Q 100 242 132 246 Q 134 226 118 219 Z', stroke: '#1E293B', strokeWidth: 3.5, fill: '#10B981' },
        ],
      },
    ],
  },
  {
    id: 'cozy-house',
    schemaVersion: 1,
    categoryId: 'objects',
    levelId: 'young',
    ageGroup: '6–8',
    difficulty: 'easy',
    tier: 'free',
    isFeatured: true,
    isPopular: false,
    estimatedMinutes: 8,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_objects_1797710276206.jpg',
    title: { en: 'Cozy Cottage', hi: 'प्यारा घर' },
    summary: {
      en: 'Combine squares, rectangles, and a cozy triangle roof to design a sunny home.',
      hi: 'वर्ग, आयत और तिकोनी छत जोड़कर एक सुंदर और खुशनुमा घर बनाएँ।',
    },
    supplies: [
      { en: 'Ruler (optional)', hi: 'स्केल (वैकल्पिक)' },
      { en: 'Red, blue, green & brown colors', hi: 'लाल, नीला, हरा और भूरा रंग' },
    ],
    palette: ['#E11D48', '#FEF3C7', '#0284C7', '#059669', '#92400E'],
    accentHex: '#FFE4E6',
    accentBg: 'bg-[#FFE4E6]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the main wall', hi: 'घर की दीवार बनाएँ' },
        instruction: {
          en: 'Draw a big sturdy rectangle resting on a grassy ground line.',
          hi: 'घास की रेखा पर टिका हुआ एक बड़ा आयत बनाएँ।',
        },
        tip: {
          en: 'Keep the bottom line nice and flat so your house feels steady.',
          hi: 'नीचे की रेखा सीधी रखें ताकि आपका घर मज़बूत दिखे।',
        },
        shapes: [
          { kind: 'line', x1: 50, y1: 244, x2: 350, y2: 244, stroke: '#059669', strokeWidth: 6, strokeLinecap: 'round' },
          { kind: 'rect', x: 118, y: 132, width: 164, height: 112, stroke: '#1E293B', strokeWidth: 5, fill: '#FEF3C7' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add roof and chimney', hi: 'छत और चिमनी जोड़ें' },
        instruction: {
          en: 'Top the wall with a wide triangle roof and a small chimney on the side.',
          hi: 'दीवार के ऊपर चौड़ी तिकोनी छत और किनारे पर छोटी चिमनी बनाएँ।',
        },
        tip: {
          en: 'Let the roof poke out past the walls on both sides.',
          hi: 'छत को दोनों तरफ दीवारों से थोड़ा बाहर निकालें।',
        },
        shapes: [
          { kind: 'rect', x: 230, y: 66, width: 26, height: 48, stroke: '#1E293B', strokeWidth: 4, fill: '#CBD5E1' },
          { kind: 'polygon', points: '98,136 200,56 302,136', stroke: '#1E293B', strokeWidth: 5, fill: '#FB7185', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Add door and windows', hi: 'दरवाज़ा और खिड़कियाँ बनाएँ' },
        instruction: {
          en: 'Draw a tall door in the center and two bright square windows beside it.',
          hi: 'बीच में एक लंबा दरवाज़ा और उसके दोनों तरफ दो चौकोर खिड़कियाँ बनाएँ।',
        },
        tip: {
          en: 'Cross lines inside each window make shiny glass panes!',
          hi: 'खिड़की में जमा (+) की रेखाएँ खींचने से शीशा असली लगता है!',
        },
        shapes: [
          { kind: 'rect', x: 180, y: 178, width: 40, height: 66, stroke: '#1E293B', strokeWidth: 4, fill: '#B45309' },
          { kind: 'circle', cx: 211, cy: 212, r: 3.5, fill: '#FDE68A', stroke: 'none' },
          { kind: 'rect', x: 134, y: 158, width: 32, height: 32, stroke: '#1E293B', strokeWidth: 4, fill: '#BAE6FD' },
          { kind: 'line', x1: 150, y1: 158, x2: 150, y2: 190, stroke: '#1E293B', strokeWidth: 2.5 },
          { kind: 'line', x1: 134, y1: 174, x2: 166, y2: 174, stroke: '#1E293B', strokeWidth: 2.5 },
          { kind: 'rect', x: 234, y: 158, width: 32, height: 32, stroke: '#1E293B', strokeWidth: 4, fill: '#BAE6FD' },
          { kind: 'line', x1: 250, y1: 158, x2: 250, y2: 190, stroke: '#1E293B', strokeWidth: 2.5 },
          { kind: 'line', x1: 234, y1: 174, x2: 266, y2: 174, stroke: '#1E293B', strokeWidth: 2.5 },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Finish with garden puffs', hi: 'बगीचे और धुएँ के बादल जोड़ें' },
        instruction: {
          en: 'Draw cozy green bushes by the corners and a tiny cloud puff above the chimney.',
          hi: 'कोनों के पास हरे पौधे और चिमनी के ऊपर हल्के धुएँ का बादल बनाएँ।',
        },
        tip: {
          en: 'Add tiny red dots inside the bushes for berries or flowers.',
          hi: 'पौधों में छोटे लाल बिंदु बनाकर फूल सजाएँ।',
        },
        shapes: [
          { kind: 'circle', cx: 96, cy: 230, r: 18, stroke: '#1E293B', strokeWidth: 4, fill: '#34D399' },
          { kind: 'circle', cx: 306, cy: 230, r: 18, stroke: '#1E293B', strokeWidth: 4, fill: '#34D399' },
          { kind: 'circle', cx: 250, cy: 48, r: 10, stroke: '#94A3B8', strokeWidth: 3, fill: '#F1F5F9' },
          { kind: 'circle', cx: 268, cy: 36, r: 12, stroke: '#94A3B8', strokeWidth: 3, fill: '#F1F5F9' },
        ],
      },
    ],
  },
  {
    id: 'sky-rocket',
    schemaVersion: 1,
    categoryId: 'vehicles',
    levelId: 'young',
    ageGroup: '6–8',
    difficulty: 'medium',
    tier: 'free',
    isFeatured: true,
    isPopular: true,
    estimatedMinutes: 10,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_vehicles_1797710273587.jpg',
    title: { en: 'Sky Rocket', hi: 'अंतरिक्ष रॉकेट' },
    summary: {
      en: 'Build a zooming space rocket with curved fins, round porthole window, and bright flames.',
      hi: 'पंखे, गोल खिड़की और चमकती लपटों के साथ तेज़ उड़ता अंतरिक्ष रॉकेट बनाएँ।',
    },
    supplies: [
      { en: 'Sky blue, red, and yellow markers', hi: 'आसमानी, लाल और पीले मार्कर' },
      { en: 'Dark pencil for outlines', hi: 'आउटलाइन के लिए गहरी पेंसिल' },
    ],
    palette: ['#0284C7', '#E11D48', '#F59E0B', '#1E293B'],
    accentHex: '#E0F2FE',
    accentBg: 'bg-[#E0F2FE]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the rocket body', hi: 'रॉकेट का मुख्य भाग बनाएँ' },
        instruction: {
          en: 'Draw a smooth vertical oval pointed slightly at the top.',
          hi: 'ऊपर की ओर थोड़ा नुकीला खड़ा अंडाकार आकार बनाएँ।',
        },
        tip: {
          en: 'Make it tall and slim so it looks super fast!',
          hi: 'इसे लंबा बनाएँ ताकि यह तेज़ उड़ता दिखे!',
        },
        shapes: [
          { kind: 'path', d: 'M 200 42 C 238 82 246 150 236 210 L 164 210 C 154 150 162 82 200 42 Z', stroke: '#1E293B', strokeWidth: 5, fill: '#E0F2FE', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add nose cone & fins', hi: 'नोक और पंखे जोड़ें' },
        instruction: {
          en: 'Draw a stripe across the top nose cone and two side fins near the bottom.',
          hi: 'ऊपरी सिरे पर एक पट्टी और नीचे दोनों तरफ दो पंखे बनाएँ।',
        },
        tip: {
          en: 'Try curving the fins gently outward for stability.',
          hi: 'पंखों को हल्का बाहर की ओर झुकाएँ।',
        },
        shapes: [
          { kind: 'path', d: 'M 176 94 Q 200 104 224 94 L 200 42 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#FB7185', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 164 168 L 130 218 L 164 206 Z', stroke: '#1E293B', strokeWidth: 4.5, fill: '#E11D48', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 236 168 L 270 218 L 236 206 Z', stroke: '#1E293B', strokeWidth: 4.5, fill: '#E11D48', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw the space window', hi: 'गोल खिड़की बनाएँ' },
        instruction: {
          en: 'Draw a big circle with a smaller blue circle inside for the porthole.',
          hi: 'बीच में एक बड़ा गोला और उसके अंदर एक छोटा नीला गोला बनाएँ।',
        },
        tip: {
          en: 'A tiny diagonal shine line makes the glass pop.',
          hi: 'एक छोटी चमक की रेखा शीशे को असली बना देती है।',
        },
        shapes: [
          { kind: 'circle', cx: 200, cy: 142, r: 22, stroke: '#1E293B', strokeWidth: 4.5, fill: '#F59E0B' },
          { kind: 'circle', cx: 200, cy: 142, r: 15, stroke: '#1E293B', strokeWidth: 3, fill: '#38BDF8' },
          { kind: 'line', x1: 192, y1: 136, x2: 198, y2: 132, stroke: '#FFFFFF', strokeWidth: 3.5, strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Add flames & twinkling stars', hi: 'लपटें और चमकते तारे जोड़ें' },
        instruction: {
          en: 'Draw golden blast-off flames underneath and tiny stars floating around.',
          hi: 'नीचे सुनहरी लपटें और चारों तरफ छोटे चमकते तारे बनाएँ।',
        },
        tip: {
          en: 'Layer a smaller yellow flame inside the orange one.',
          hi: 'नारंगी लपट के अंदर एक छोटी पीली लपट बनाएँ।',
        },
        shapes: [
          { kind: 'path', d: 'M 176 212 Q 200 280 224 212 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#F97316', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 188 212 Q 200 256 212 212 Z', stroke: 'none', fill: '#FDE047' },
          { kind: 'circle', cx: 108, cy: 96, r: 5, fill: '#F59E0B', stroke: 'none' },
          { kind: 'circle', cx: 296, cy: 112, r: 6, fill: '#F59E0B', stroke: 'none' },
          { kind: 'circle', cx: 120, cy: 256, r: 4, fill: '#0284C7', stroke: 'none' },
          { kind: 'circle', cx: 290, cy: 248, r: 5, fill: '#0284C7', stroke: 'none' },
        ],
      },
    ],
  },
  {
    id: 'blooming-flower',
    schemaVersion: 1,
    categoryId: 'nature',
    levelId: 'creative',
    ageGroup: '9–12',
    difficulty: 'medium',
    tier: 'free',
    isFeatured: true,
    isPopular: false,
    estimatedMinutes: 10,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_nature_scenery_1797710274136.jpg',
    title: { en: 'Blooming Lotus', hi: 'खिलता फूल' },
    summary: {
      en: 'Practice balanced layered petals, graceful curves, and leaf veins for a peaceful botanical drawing.',
      hi: 'संतुलित पंखुड़ियाँ, कोमल मोड़ और पत्तियों की नसें बनाकर एक सुंदर फूल तैयार करें।',
    },
    supplies: [
      { en: 'Pink, green & yellow colored pencils', hi: 'गुलाबी, हरा और पीला रंगीन पेंसिल' },
      { en: 'Fine tip dark liner', hi: 'बारीक काला पेन या पेंसिल' },
    ],
    palette: ['#EC4899', '#FBCFE8', '#059669', '#F59E0B'],
    accentHex: '#D1FAE5',
    accentBg: 'bg-[#D1FAE5]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the flower center', hi: 'फूल का केंद्र बनाएँ' },
        instruction: {
          en: 'Place a bright golden circle slightly above the center of your page.',
          hi: 'पन्ने के बीच से थोड़ा ऊपर एक चमकदार सुनहरा गोला बनाएँ।',
        },
        tip: {
          en: 'Leave plenty of open space around it for layered petals.',
          hi: 'पंखुड़ियों के लिए चारों तरफ़ काफ़ी जगह छोड़ें।',
        },
        shapes: [
          { kind: 'circle', cx: 200, cy: 118, r: 22, stroke: '#1E293B', strokeWidth: 4, fill: '#FDE047' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Layer six round petals', hi: 'छह गोल पंखुड़ियाँ जोड़ें' },
        instruction: {
          en: 'Draw symmetrical teardrop petals curving gently around the golden center.',
          hi: 'सुनहरे केंद्र के चारों तरफ़ एक जैसी गोल पंखुड़ियाँ बनाएँ।',
        },
        tip: {
          en: 'Rotate your paper if it helps you draw even curves!',
          hi: 'समान पंखुड़ियाँ बनाने के लिए पन्ने को हल्का घुमा सकते हैं!',
        },
        shapes: [
          { kind: 'ellipse', cx: 200, cy: 70, rx: 18, ry: 30, stroke: '#1E293B', strokeWidth: 4, fill: '#F9A8D4' },
          { kind: 'ellipse', cx: 200, cy: 166, rx: 18, ry: 30, stroke: '#1E293B', strokeWidth: 4, fill: '#F9A8D4' },
          { kind: 'ellipse', cx: 156, cy: 96, rx: 28, ry: 18, stroke: '#1E293B', strokeWidth: 4, fill: '#FBCFE8' },
          { kind: 'ellipse', cx: 244, cy: 96, rx: 28, ry: 18, stroke: '#1E293B', strokeWidth: 4, fill: '#FBCFE8' },
          { kind: 'ellipse', cx: 156, cy: 142, rx: 28, ry: 18, stroke: '#1E293B', strokeWidth: 4, fill: '#FBCFE8' },
          { kind: 'ellipse', cx: 244, cy: 142, rx: 28, ry: 18, stroke: '#1E293B', strokeWidth: 4, fill: '#FBCFE8' },
          { kind: 'circle', cx: 200, cy: 118, r: 22, stroke: '#1E293B', strokeWidth: 4, fill: '#FDE047' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw a curved stem & leaves', hi: 'तना और पत्तियाँ बनाएँ' },
        instruction: {
          en: 'Add a graceful S-curved stem with two broad leaves stretching outward.',
          hi: 'एक सुंदर घुमावदार तना और दोनों ओर फैली दो बड़ी पत्तियाँ बनाएँ।',
        },
        tip: {
          en: 'Adding a center line inside each leaf makes it look alive.',
          hi: 'हर पत्ती के बीच की रेखा उसे जीवंत बनाती है।',
        },
        shapes: [
          { kind: 'path', d: 'M 200 196 Q 212 230 194 274', stroke: '#047857', strokeWidth: 8, fill: 'none', strokeLinecap: 'round' },
          { kind: 'path', d: 'M 202 232 Q 144 212 128 246 Q 164 268 202 238 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#34D399', strokeLinejoin: 'round' },
          { kind: 'line', x1: 196, y1: 236, x2: 144, y2: 242, stroke: '#047857', strokeWidth: 2.5, strokeLinecap: 'round' },
          { kind: 'path', d: 'M 200 248 Q 254 224 274 256 Q 238 278 200 254 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#10B981', strokeLinejoin: 'round' },
          { kind: 'line', x1: 206, y1: 251, x2: 258, y2: 252, stroke: '#047857', strokeWidth: 2.5, strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Add center dots & sparkles', hi: 'छोटे बिंदु और चमक जोड़ें' },
        instruction: {
          en: 'Dot the flower center lightly and add a few small pollen specks in the air.',
          hi: 'फूल के केंद्र में हल्के बिंदु बनाएँ और आसपास प्यारी चमक जोड़ें।',
        },
        tip: {
          en: 'Tiny repeated dots add rich texture without heavy shading.',
          hi: 'छोटे बिंदुओं से चित्र में सुंदर बनावट आती है।',
        },
        shapes: [
          { kind: 'circle', cx: 192, cy: 112, r: 2.5, fill: '#D97706', stroke: 'none' },
          { kind: 'circle', cx: 208, cy: 112, r: 2.5, fill: '#D97706', stroke: 'none' },
          { kind: 'circle', cx: 200, cy: 124, r: 2.5, fill: '#D97706', stroke: 'none' },
          { kind: 'circle', cx: 191, cy: 124, r: 2, fill: '#D97706', stroke: 'none' },
          { kind: 'circle', cx: 209, cy: 124, r: 2, fill: '#D97706', stroke: 'none' },
          { kind: 'circle', cx: 118, cy: 62, r: 4, fill: '#F59E0B', stroke: 'none' },
          { kind: 'circle', cx: 288, cy: 74, r: 5, fill: '#EC4899', stroke: 'none' },
        ],
      },
    ],
  },
  {
    id: 'sunset-sailboat',
    schemaVersion: 1,
    categoryId: 'vehicles',
    levelId: 'creative',
    ageGroup: '9–12',
    difficulty: 'advanced',
    tier: 'premium',
    isFeatured: false,
    isPopular: true,
    estimatedMinutes: 12,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_vehicles_1797710273587.jpg',
    title: { en: 'Ocean Sailboat', hi: 'समुद्री नाव' },
    summary: {
      en: 'Combine gentle wave arcs, curved striped sails, and perspective lines for a scenic ocean voyage.',
      hi: 'लहरों, रंगीन पाल और दूर की रेखाओं के साथ एक शांत समुद्री यात्रा का दृश्य बनाएँ।',
    },
    supplies: [
      { en: 'Cerulean blue, coral & marigold colors', hi: 'नीला, लाल और पीला रंग' },
      { en: 'Eraser for clean wave overlaps', hi: 'साफ़ लहरों के लिए रबड़' },
    ],
    palette: ['#0284C7', '#E11D48', '#F59E0B', '#4F46E5'],
    accentHex: '#E0E7FF',
    accentBg: 'bg-[#E0E7FF]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Sketch calm ocean waves', hi: 'शांत समुद्री लहरें बनाएँ' },
        instruction: {
          en: 'Draw two gentle wavy lines near the bottom of your page.',
          hi: 'पन्ने के नीचे दो हल्की घुमावदार लहरें बनाएँ।',
        },
        tip: {
          en: 'Use smooth flowing wrist motions for peaceful water.',
          hi: 'शांत पानी दिखाने के लिए हाथ को धीरे और आराम से चलाएँ।',
        },
        shapes: [
          { kind: 'path', d: 'M 40 226 Q 95 208 150 226 T 260 226 T 360 226', stroke: '#0284C7', strokeWidth: 5, fill: 'none', strokeLinecap: 'round' },
          { kind: 'path', d: 'M 40 250 Q 95 234 150 250 T 260 250 T 360 250', stroke: '#38BDF8', strokeWidth: 5, fill: 'none', strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Draw the wooden boat hull', hi: 'लकड़ी की नाव बनाएँ' },
        instruction: {
          en: 'Draw a wide curved hull sitting right on top of the first wave.',
          hi: 'पहली लहर पर टिकी एक चौड़ी और गोल किनारे वाली नाव बनाएँ।',
        },
        tip: {
          en: 'Make the front curve slightly taller than the back.',
          hi: 'नाव का आगे का हिस्सा थोड़ा ऊँचा बनाएँ।',
        },
        shapes: [
          { kind: 'path', d: 'M 118 186 L 284 186 Q 268 224 238 226 L 154 226 Q 126 220 118 186 Z', stroke: '#1E293B', strokeWidth: 5, fill: '#B45309', strokeLinejoin: 'round' },
          { kind: 'line', x1: 126, y1: 199, x2: 274, y2: 199, stroke: '#FDE68A', strokeWidth: 3.5 },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Raise the mast and sails', hi: 'मस्तूल और पाल बनाएँ' },
        instruction: {
          en: 'Draw a tall straight mast and two big triangular sails curving with the wind.',
          hi: 'एक सीधा ऊँचा मस्तूल और हवा में लहराते दो तिकोने पाल बनाएँ।',
        },
        tip: {
          en: 'Give each sail a bright color stripe to make it stand out.',
          hi: 'हर पाल में रंगीन पट्टियाँ बनाकर उसे और सुंदर करें।',
        },
        shapes: [
          { kind: 'line', x1: 196, y1: 186, x2: 196, y2: 56, stroke: '#1E293B', strokeWidth: 6, strokeLinecap: 'round' },
          { kind: 'path', d: 'M 200 64 Q 268 118 266 176 L 200 176 Z', stroke: '#1E293B', strokeWidth: 4.5, fill: '#FDE68A', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 192 84 Q 144 128 142 176 L 192 176 Z', stroke: '#1E293B', strokeWidth: 4.5, fill: '#FB7185', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Add flag, sun & seagulls', hi: 'झंडा, सूरज और पक्षी जोड़ें' },
        instruction: {
          en: 'Top the mast with a tiny pennant flag and add a glowing sun over the water.',
          hi: 'मस्तूल के ऊपर एक छोटा झंडा और दूर आकाश में सूरज व पक्षी बनाएँ।',
        },
        tip: {
          en: 'Draw simple curved "m" shapes for distant gliding birds.',
          hi: 'दूर उड़ते पक्षियों के लिए छोटा घुमावदार "m" आकार बनाएँ।',
        },
        shapes: [
          { kind: 'polygon', points: '196,54 228,62 196,70', stroke: '#1E293B', strokeWidth: 3, fill: '#4F46E5', strokeLinejoin: 'round' },
          { kind: 'circle', cx: 312, cy: 84, r: 22, stroke: 'none', fill: '#FCD34D' },
          { kind: 'path', d: 'M 86 92 Q 96 80 106 92 Q 116 80 126 92', stroke: '#1E293B', strokeWidth: 3.5, fill: 'none', strokeLinecap: 'round' },
        ],
      },
    ],
  },
  {
    id: 'sunny-umbrella',
    schemaVersion: 1,
    categoryId: 'objects',
    levelId: 'creative',
    ageGroup: '9–12',
    difficulty: 'medium',
    tier: 'free',
    isFeatured: false,
    isPopular: false,
    estimatedMinutes: 9,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_objects_1797710276206.jpg',
    title: { en: 'Striped Umbrella', hi: 'रंगीन छतरी' },
    summary: {
      en: 'Practice curved scalloped arcs, balanced stripes, and a classic J-shaped handle.',
      hi: 'घुमावदार किनारों, रंगीन पट्टियों और मुड़े हुए हैंडल के साथ सुंदर छतरी बनाएँ।',
    },
    supplies: [
      { en: 'Coral, marigold & sky blue colors', hi: 'लाल, पीला और नीला रंग' },
      { en: 'Dark marker for clean outlines', hi: 'साफ़ आउटलाइन के लिए गहरा मार्कर' },
    ],
    palette: ['#E11D48', '#F59E0B', '#0284C7', '#92400E'],
    accentHex: '#F3E8FF',
    accentBg: 'bg-[#F3E8FF]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the big dome arc', hi: 'छतरी का बड़ा गुंबद बनाएँ' },
        instruction: {
          en: 'Draw a smooth wide rainbow dome stretching across the center of the page.',
          hi: 'पन्ने के बीच में इंद्रधनुष जैसी बड़ी घुमावदार रेखा बनाएँ।',
        },
        tip: {
          en: 'Start on the left, sweep high across the middle, and finish level on the right.',
          hi: 'बाएँ से शुरू करें, बीच से ऊपर ले जाएँ और दाएँ बराबर रोकें।',
        },
        shapes: [
          { kind: 'path', d: 'M 86 170 A 114 96 0 0 1 314 170', stroke: '#1E293B', strokeWidth: 5, fill: '#FDE68A', strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add scalloped bottom edge', hi: 'नीचे लहरदार किनारा जोड़ें' },
        instruction: {
          en: 'Connect the two sides with three bouncy curved arches along the bottom.',
          hi: 'दोनों सिरों को तीन छोटे उल्टे मेहराबों से जोड़ें।',
        },
        tip: {
          en: 'Keep all three arches roughly the same width.',
          hi: 'तीनों मेहराबों को लगभग एक ही चौड़ाई का रखें।',
        },
        shapes: [
          { kind: 'path', d: 'M 86 170 Q 124 148 162 170 Q 200 148 238 170 Q 276 148 314 170', stroke: '#1E293B', strokeWidth: 5, fill: '#FFFFFF', strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw colorful stripes', hi: 'रंगीन पट्टियाँ बनाएँ' },
        instruction: {
          en: 'Add two smooth curved panel lines meeting at the top center peak.',
          hi: 'ऊपर के बीच वाले बिंदु से मिलते हुए दो घुमावदार पैनल बनाएँ।',
        },
        tip: {
          en: 'Alternate bright warm and cool colors in each panel!',
          hi: 'हर पट्टी में अलग-अलग चमकीले रंग भरें!',
        },
        shapes: [
          { kind: 'path', d: 'M 200 74 Q 162 114 162 170 Q 124 148 86 170 A 114 96 0 0 1 200 74 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#FB7185' },
          { kind: 'path', d: 'M 200 74 Q 238 114 238 170 Q 276 148 314 170 A 114 96 0 0 0 200 74 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#38BDF8' },
          { kind: 'path', d: 'M 200 74 Q 162 114 162 170 Q 200 148 238 170 Q 238 114 200 74 Z', stroke: '#1E293B', strokeWidth: 4, fill: '#FDE047' },
          { kind: 'line', x1: 200, y1: 58, x2: 200, y2: 74, stroke: '#1E293B', strokeWidth: 6, strokeLinecap: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Add J-handle & raindrops', hi: 'हैंडल और बारिश की बूँदें जोड़ें' },
        instruction: {
          en: 'Draw a straight stick ending in a curved J-shaped handle, plus playful blue raindrops.',
          hi: 'नीचे मुड़ा हुआ हैंडल और आसपास नीली बारिश की बूँदें बनाएँ।',
        },
        tip: {
          en: 'Tiny teardrop raindrops tell a whole rainy-day story!',
          hi: 'छोटी बूँदें पूरे बारिश के मौसम की कहानी कहती हैं!',
        },
        shapes: [
          { kind: 'path', d: 'M 200 160 L 200 242 C 200 264 166 264 166 242', stroke: '#92400E', strokeWidth: 8, fill: 'none', strokeLinecap: 'round' },
          { kind: 'path', d: 'M 102 78 Q 92 94 102 100 Q 112 94 102 78 Z', fill: '#38BDF8', stroke: 'none' },
          { kind: 'path', d: 'M 304 82 Q 294 98 304 104 Q 314 98 304 82 Z', fill: '#38BDF8', stroke: 'none' },
          { kind: 'path', d: 'M 72 118 Q 64 130 72 135 Q 80 130 72 118 Z', fill: '#0284C7', stroke: 'none' },
          { kind: 'path', d: 'M 332 126 Q 324 138 332 143 Q 340 138 332 126 Z', fill: '#0284C7', stroke: 'none' },
        ],
      },
    ],
  },
  {
    id: 'friendly-dragon',
    schemaVersion: 1,
    categoryId: 'fantasy',
    levelId: 'young',
    ageGroup: '6–8',
    difficulty: 'medium',
    tier: 'premium',
    isFeatured: true,
    isPopular: true,
    estimatedMinutes: 11,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_characters_fantasy_1797710719621.jpg',
    title: { en: 'Friendly Baby Dragon', hi: 'प्यारा नन्हा ड्रैगन' },
    summary: {
      en: 'Imagine a gentle emerald dragon with rounded horns, tiny wings, a striped tummy, and a happy grin.',
      hi: 'छोटे पंख, गोल सींग और प्यारी मुस्कान के साथ एक दोस्ताना नन्हा ड्रैगन बनाएँ।',
    },
    supplies: [
      { en: 'Emerald green & warm orange pencils', hi: 'हरी और नारंगी पेंसिल' },
      { en: 'Cream or yellow crayon for tummy', hi: 'पेट के लिए हल्का पीला रंग' },
    ],
    palette: ['#10B981', '#059669', '#F59E0B', '#FDE68A'],
    accentHex: '#EDE9FE',
    accentBg: 'bg-[#EDE9FE]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw head & plump body', hi: 'सिर और गोल शरीर बनाएँ' },
        instruction: {
          en: 'Draw a soft round snout head sitting right above an egg-shaped body.',
          hi: 'अंडाकार शरीर के ऊपर एक गोल प्यारा सिर बनाएँ।',
        },
        tip: {
          en: 'Rounded shapes keep your dragon looking friendly and sweet!',
          hi: 'गोल आकृतियों से आपका ड्रैगन बहुत प्यारा और दोस्ताना दिखेगा!',
        },
        shapes: [
          { kind: 'ellipse', cx: 200, cy: 196, rx: 56, ry: 60, stroke: '#1E293B', strokeWidth: 5, fill: '#34D399' },
          { kind: 'ellipse', cx: 200, cy: 118, rx: 52, ry: 44, stroke: '#1E293B', strokeWidth: 5, fill: '#10B981' },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add tummy patch & cute tail', hi: 'पेट और पूँछ जोड़ें' },
        instruction: {
          en: 'Add a warm cream oval on the tummy and a playful curving tail stretching to the side.',
          hi: 'पेट पर हल्का पीला अंडाकार हिस्सा और किनारे की ओर मुड़ती पूँछ बनाएँ।',
        },
        tip: {
          en: 'Draw three short lines across the tummy patch for dragon scales.',
          hi: 'पेट पर तीन छोटी रेखाएँ बनाकर ड्रैगन की धारियाँ बनाएँ।',
        },
        shapes: [
          { kind: 'path', d: 'M 250 220 Q 302 226 308 182 Q 286 196 254 192 Z', stroke: '#1E293B', strokeWidth: 4.5, fill: '#10B981', strokeLinejoin: 'round' },
          { kind: 'ellipse', cx: 200, cy: 202, rx: 32, ry: 40, stroke: '#1E293B', strokeWidth: 3.5, fill: '#FEF3C7' },
          { kind: 'line', x1: 174, y1: 186, x2: 226, y2: 186, stroke: '#D97706', strokeWidth: 3 },
          { kind: 'line', x1: 170, y1: 204, x2: 230, y2: 204, stroke: '#D97706', strokeWidth: 3 },
          { kind: 'line', x1: 176, y1: 222, x2: 224, y2: 222, stroke: '#D97706', strokeWidth: 3 },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw tiny horns & orange wing', hi: 'छोटे सींग और पंख जोड़ें' },
        instruction: {
          en: 'Place two cheerful triangles on top of the head and a small scalloped wing on the back.',
          hi: 'सिर के ऊपर दो छोटे तिकोने सींग और पीठ पर नारंगी पंख बनाएँ।',
        },
        tip: {
          en: 'Try curving the wing tip up slightly like a fluttering butterfly.',
          hi: 'पंख के सिरे को हल्का ऊपर की ओर मोड़ें।',
        },
        shapes: [
          { kind: 'polygon', points: '164,84 156,58 182,78', stroke: '#1E293B', strokeWidth: 4, fill: '#F59E0B', strokeLinejoin: 'round' },
          { kind: 'polygon', points: '236,84 244,58 218,78', stroke: '#1E293B', strokeWidth: 4, fill: '#F59E0B', strokeLinejoin: 'round' },
          { kind: 'path', d: 'M 148 184 L 96 144 Q 112 184 102 204 Q 126 198 148 206 Z', stroke: '#1E293B', strokeWidth: 4.5, fill: '#FB923C', strokeLinejoin: 'round' },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Add sparkling eyes & happy grin', hi: 'आँखें और प्यारी मुस्कान बनाएँ' },
        instruction: {
          en: 'Finish with two bright shiny eyes, tiny nostrils, rosy cheeks, and a warm smile.',
          hi: 'दो चमकती आँखें, नन्ही नाक, गुलाबी गाल और प्यारी मुस्कान से पूरा करें।',
        },
        tip: {
          en: 'Add tiny star dots floating around your dragon for magic!',
          hi: 'ड्रैगन के चारों ओर छोटे तारे बनाकर जादू जोड़ें!',
        },
        shapes: [
          { kind: 'circle', cx: 180, cy: 108, r: 7, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 178, cy: 105, r: 2.5, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'circle', cx: 220, cy: 108, r: 7, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 218, cy: 105, r: 2.5, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'circle', cx: 193, cy: 122, r: 2.5, fill: '#047857', stroke: 'none' },
          { kind: 'circle', cx: 207, cy: 122, r: 2.5, fill: '#047857', stroke: 'none' },
          { kind: 'circle', cx: 164, cy: 124, r: 7, fill: '#FDA4AF', stroke: 'none' },
          { kind: 'circle', cx: 236, cy: 124, r: 7, fill: '#FDA4AF', stroke: 'none' },
          { kind: 'path', d: 'M 180 132 Q 200 148 220 132', stroke: '#1E293B', strokeWidth: 4, fill: 'none', strokeLinecap: 'round' },
          { kind: 'circle', cx: 92, cy: 84, r: 4.5, fill: '#F59E0B', stroke: 'none' },
          { kind: 'circle', cx: 312, cy: 96, r: 5, fill: '#F59E0B', stroke: 'none' },
        ],
      },
    ],
  },
  {
    id: 'playful-dog',
    schemaVersion: 1,
    categoryId: 'animals',
    levelId: 'young',
    ageGroup: '6–8',
    difficulty: 'medium',
    tier: 'free',
    isFeatured: true,
    isPopular: true,
    estimatedMinutes: 15,
    viewBox: { width: 400, height: 300 },
    thumbnailAsset: '/src/assets/images/cat_animals_1797710273806.jpg',
    title: { en: 'Playful Puppy', hi: 'प्यारा पिल्ला' },
    summary: {
      en: 'Draw a cheerful sitting puppy in 8 gentle steps — floppy ears, wagging tail, red collar, and happy paws.',
      hi: '8 आसान चरणों में एक मुस्कुराता हुआ पिल्ला बनाएँ — लटकते कान, हिलती पूँछ, लाल पट्टा और प्यारे पंजे।',
    },
    supplies: [
      { en: 'Pencil & soft eraser', hi: 'पेंसिल और रबड़' },
      { en: 'Caramel brown, cream, coral & gold colors', hi: 'भूरा, क्रीम, लाल और सुनहरा रंग' },
    ],
    palette: ['#D99152', '#FEF3C7', '#E11D48', '#F59E0B'],
    accentHex: '#FEF3C7',
    accentBg: 'bg-[#FEF3C7]',
    steps: [
      {
        stepNumber: 1,
        title: { en: 'Draw the puppy’s head', hi: 'पिल्ले का गोल सिर बनाएँ' },
        instruction: {
          en: 'Start with a friendly rounded oval slightly above the center of your page.',
          hi: 'पन्ने के बीच से थोड़ा ऊपर एक गोल और प्यारा अंडाकार सिर बनाएँ।',
        },
        tip: {
          en: 'Keep it wide and gentle so there is plenty of room for big expressive eyes.',
          hi: 'सिर को थोड़ा चौड़ा बनाएँ ताकि बड़ी प्यारी आँखें आराम से बन सकें।',
        },
        shapes: [
          {
            kind: 'ellipse',
            cx: 196,
            cy: 96,
            rx: 56,
            ry: 48,
            fill: '#F3B478',
            stroke: '#1E293B',
            strokeWidth: 4.5,
          },
          {
            kind: 'ellipse',
            cx: 196,
            cy: 112,
            rx: 31,
            ry: 24,
            fill: '#FEF3C7',
            stroke: 'none',
          },
        ],
      },
      {
        stepNumber: 2,
        title: { en: 'Add floppy ears', hi: 'लटकते कान जोड़ें' },
        instruction: {
          en: 'Sketch two soft teardrop-shaped ears drooping down on the left and right sides of the head.',
          hi: 'सिर के दोनों ओर दो कोमल, नीचे झुकते हुए कान बनाएँ।',
        },
        tip: {
          en: 'Make the ears curve softly outward—they give the puppy its playful personality!',
          hi: 'कानों को हल्का बाहर घुमाकर बनाएँ, इससे पिल्ला बहुत प्यारा लगेगा।',
        },
        shapes: [
          {
            kind: 'path',
            d: 'M 146 78 C 118 82, 108 128, 128 148 C 142 156, 152 132, 148 102 Z',
            fill: '#B4692E',
            stroke: '#1E293B',
            strokeWidth: 4.5,
          },
          {
            kind: 'path',
            d: 'M 246 78 C 274 82, 284 128, 264 148 C 250 156, 240 132, 244 102 Z',
            fill: '#B4692E',
            stroke: '#1E293B',
            strokeWidth: 4.5,
          },
        ],
      },
      {
        stepNumber: 3,
        title: { en: 'Draw eyes, nose & smile', hi: 'आँखें, नाक और मुस्कान बनाएँ' },
        instruction: {
          en: 'Add two shiny round eyes with tiny white sparkles, an oval nose, a happy smile, and a little pink tongue.',
          hi: 'दो चमकती गोल आँखें, अंडाकार नाक, प्यारी मुस्कान और छोटी गुलाबी जीभ बनाएँ।',
        },
        tip: {
          en: 'Leave a tiny white dot inside each eye to make your puppy look bright and alive.',
          hi: 'हर आँख में एक छोटा सफ़ेद बिंदु छोड़ें ताकि आँखें चमकती दिखें।',
        },
        shapes: [
          { kind: 'circle', cx: 175, cy: 90, r: 7, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 217, cy: 90, r: 7, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 173, cy: 87, r: 2.3, fill: '#FFFFFF', stroke: 'none' },
          { kind: 'circle', cx: 215, cy: 87, r: 2.3, fill: '#FFFFFF', stroke: 'none' },
          {
            kind: 'path',
            d: 'M 167 78 Q 175 72 183 78',
            fill: 'none',
            stroke: '#78350F',
            strokeWidth: 3,
          },
          {
            kind: 'path',
            d: 'M 209 78 Q 217 72 225 78',
            fill: 'none',
            stroke: '#78350F',
            strokeWidth: 3,
          },
          { kind: 'ellipse', cx: 196, cy: 105, rx: 10, ry: 7.5, fill: '#1E293B', stroke: 'none' },
          {
            kind: 'path',
            d: 'M 196 112 L 196 120 M 181 120 Q 196 132 211 120',
            fill: 'none',
            stroke: '#1E293B',
            strokeWidth: 3.5,
          },
          {
            kind: 'path',
            d: 'M 190 124 C 190 135, 202 135, 202 124 Z',
            fill: '#FB7185',
            stroke: '#1E293B',
            strokeWidth: 2.5,
          },
        ],
      },
      {
        stepNumber: 4,
        title: { en: 'Shape the sitting body', hi: 'बैठा हुआ शरीर बनाएँ' },
        instruction: {
          en: 'Draw a soft pear-shaped body below the head and add a cozy cream tummy patch on the chest.',
          hi: 'सिर के नीचे एक कोमल शरीर बनाएँ और छाती पर हल्का क्रीम रंग का हिस्सा जोड़ें।',
        },
        tip: {
          en: 'Let the bottom curve sit nicely near the lower part of your canvas.',
          hi: 'शरीर का निचला हिस्सा हल्का चौड़ा रखें ताकि पिल्ला आराम से बैठा दिखे।',
        },
        shapes: [
          {
            kind: 'path',
            d: 'M 164 140 C 148 164, 146 218, 166 242 L 234 242 C 254 218, 250 164, 228 140 Z',
            fill: '#F3B478',
            stroke: '#1E293B',
            strokeWidth: 4.5,
          },
          {
            kind: 'ellipse',
            cx: 196,
            cy: 186,
            rx: 25,
            ry: 32,
            fill: '#FEF3C7',
            stroke: 'none',
          },
        ],
      },
      {
        stepNumber: 5,
        title: { en: 'Add front legs & paws', hi: 'आगे के पैर और पंजे बनाएँ' },
        instruction: {
          en: 'Draw two straight front legs going down from the chest, ending in rounded little paws with toe lines.',
          hi: 'छाती से नीचे आते दो सीधे पैर बनाएँ और गोल पंजों पर छोटी उंगलियों की रेखाएँ खींचें।',
        },
        tip: {
          en: 'Two tiny curved lines on each paw instantly make them look fluffy and cute.',
          hi: 'हर पंजे पर दो छोटी रेखाएँ बनाने से पंजे मुलायम और असली दिखते हैं।',
        },
        shapes: [
          {
            kind: 'path',
            d: 'M 171 182 L 169 242 C 169 252, 189 252, 189 242 L 187 182',
            fill: '#F3B478',
            stroke: '#1E293B',
            strokeWidth: 4,
          },
          {
            kind: 'path',
            d: 'M 205 182 L 203 242 C 203 252, 223 252, 223 242 L 221 182',
            fill: '#F3B478',
            stroke: '#1E293B',
            strokeWidth: 4,
          },
          {
            kind: 'path',
            d: 'M 175 243 L 175 249 M 183 243 L 183 249 M 209 243 L 209 249 M 217 243 L 217 249',
            fill: 'none',
            stroke: '#1E293B',
            strokeWidth: 2.5,
          },
        ],
      },
      {
        stepNumber: 6,
        title: { en: 'Add hind leg & back paw', hi: 'पिछला पैर और पंजा जोड़ें' },
        instruction: {
          en: 'Curve a rounded back hip on the right side with a neat little paw tucked beside the front leg.',
          hi: 'दाईं ओर से एक गोल पिछला पैर घुमाकर आगे के पैर के पास पंजा बनाएँ।',
        },
        tip: {
          en: 'Start the hip arc about halfway down the body for natural puppy proportions.',
          hi: 'शरीर के बीच से गोल चाप शुरू करें ताकि बैठने का आकार स्वाभाविक लगे।',
        },
        shapes: [
          {
            kind: 'path',
            d: 'M 234 198 C 258 198, 268 228, 250 245 L 226 245 C 220 245, 220 232, 232 232 L 242 232',
            fill: '#E59B5C',
            stroke: '#1E293B',
            strokeWidth: 4,
          },
          {
            kind: 'path',
            d: 'M 233 238 L 233 245 M 241 238 L 241 245',
            fill: 'none',
            stroke: '#1E293B',
            strokeWidth: 2.5,
          },
        ],
      },
      {
        stepNumber: 7,
        title: { en: 'Draw a wagging tail', hi: 'हिलती हुई पूँछ बनाएँ' },
        instruction: {
          en: 'Sketch a curved, happy tail swooping up behind the puppy, plus two tiny motion lines to show it wagging!',
          hi: 'पिल्ले के पीछे ऊपर उठती एक घुमावदार पूँछ और हिलने का संकेत देने वाली दो छोटी रेखाएँ बनाएँ।',
        },
        tip: {
          en: 'Short curved arcs next to the tail make it look like your puppy is excited to see you.',
          hi: 'पूँछ के पास छोटी घुमावदार रेखाएँ खुशी से पूँछ हिलती हुई दिखाती हैं।',
        },
        shapes: [
          {
            kind: 'path',
            d: 'M 250 220 C 282 214, 302 184, 294 162 C 290 154, 276 160, 278 172 C 280 186, 266 202, 246 206',
            fill: '#B4692E',
            stroke: '#1E293B',
            strokeWidth: 4,
          },
          {
            kind: 'path',
            d: 'M 304 156 Q 312 164 308 174 M 312 152 Q 322 162 318 175',
            fill: 'none',
            stroke: '#64748B',
            strokeWidth: 2.5,
          },
        ],
      },
      {
        stepNumber: 8,
        title: { en: 'Add collar, tag & finishing touches', hi: 'लाल पट्टा, घंटी और अंतिम सजावट जोड़ें' },
        instruction: {
          en: 'Finish with a bright red collar, a shiny gold round tag, a cute brown spot over one eye, and tiny grass blades underneath.',
          hi: 'एक चमकदार लाल पट्टा, सुनहरी गोल तख्ती, एक आँख पर भूरा धब्बा और नीचे हरी घास की पत्तियाँ जोड़कर चित्र पूरा करें।',
        },
        tip: {
          en: 'Add your own colors or draw a favorite ball beside the puppy once you finish!',
          hi: 'चित्र पूरा होने पर पिल्ले के पास उसकी मनपसंद गेंद या अपने खास रंग भी जोड़ सकते हैं!',
        },
        shapes: [
          {
            kind: 'path',
            d: 'M 164 139 Q 196 155 228 139 L 231 149 Q 196 165 161 149 Z',
            fill: '#E11D48',
            stroke: '#1E293B',
            strokeWidth: 3.5,
          },
          {
            kind: 'circle',
            cx: 196,
            cy: 162,
            r: 8.5,
            fill: '#F59E0B',
            stroke: '#1E293B',
            strokeWidth: 3,
          },
          {
            kind: 'ellipse',
            cx: 218,
            cy: 84,
            rx: 13,
            ry: 10,
            fill: '#B4692E',
            stroke: 'none',
          },
          { kind: 'circle', cx: 217, cy: 90, r: 7, fill: '#1E293B', stroke: 'none' },
          { kind: 'circle', cx: 215, cy: 87, r: 2.3, fill: '#FFFFFF', stroke: 'none' },
          {
            kind: 'path',
            d: 'M 209 78 Q 217 72 225 78',
            fill: 'none',
            stroke: '#78350F',
            strokeWidth: 3,
          },
          {
            kind: 'path',
            d: 'M 118 250 Q 124 236 130 250 M 130 250 Q 134 240 138 250 M 274 250 Q 280 236 286 250 M 286 250 Q 290 240 294 250',
            fill: 'none',
            stroke: '#10B981',
            strokeWidth: 3.5,
          },
        ],
      },
    ],
  },
];
