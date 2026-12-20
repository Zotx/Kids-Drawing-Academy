import type { LearningLevel } from '../types';

export const LEARNING_LEVELS: LearningLevel[] = [
  {
    id: 'little',
    ageRange: '3–5',
    title: {
      en: 'Little Artists',
      hi: 'नन्हे कलाकार',
    },
    shortTitle: {
      en: 'Little Artists',
      hi: 'नन्हे कलाकार',
    },
    description: {
      en: 'Big friendly circles, cheerful lines, and simple shapes designed for early motor skills and joyful discovery.',
      hi: 'बड़े आसान गोले, सरल रेखाएँ और प्यारी आकृतियाँ जो छोटे हाथों के लिए मज़ेदार हैं।',
    },
    focusSkills: [
      { en: 'Circles, curves, and straight lines', hi: 'गोले, घुमावदार और सीधी रेखाएँ' },
      { en: 'Color recognition and playful filling', hi: 'रंगों की पहचान और मज़ेदार रंगाई' },
      { en: 'Hand-eye confidence through tracing', hi: 'ट्रेसिंग से आत्मविश्वास और नियंत्रण' },
    ],
    image: '/src/assets/images/level_little_artists_1797709400812.jpg',
    accent: 'marigold',
  },
  {
    id: 'young',
    ageRange: '6–8',
    title: {
      en: 'Young Artists',
      hi: 'युवा कलाकार',
    },
    shortTitle: {
      en: 'Young Artists',
      hi: 'युवा कलाकार',
    },
    description: {
      en: 'Combine basic shapes to build expressive animals, cozy houses, zooming rockets, and bright story scenes.',
      hi: 'सामान्य आकृतियों को जोड़कर प्यारे जानवर, सुंदर घर, रॉकेट और कहानी वाले दृश्य बनाएँ।',
    },
    focusSkills: [
      { en: 'Combining shapes into characters', hi: 'आकृतियों को जोड़कर पात्र बनाना' },
      { en: 'Proportions and cute facial expressions', hi: 'अनुपात और प्यारे चेहरे के भाव' },
      { en: 'Balanced foreground and sky details', hi: 'दृश्य संतुलन और पृष्ठभूमि विवरण' },
    ],
    image: '/src/assets/images/level_young_artists_1797709401109.jpg',
    accent: 'sky',
  },
  {
    id: 'creative',
    ageRange: '9–12',
    title: {
      en: 'Creative Artists',
      hi: 'रचनात्मक कलाकार',
    },
    shortTitle: {
      en: 'Creative Artists',
      hi: 'रचनात्मक कलाकार',
    },
    description: {
      en: 'Explore layered compositions, motion lines, gentle perspective, and imaginative details to develop a personal style.',
      hi: 'गहराई, गति की रेखाएँ, सुंदर परिप्रेक्ष्य और कल्पनाशील विवरणों से अपनी अनूठी शैली बनाएँ।',
    },
    focusSkills: [
      { en: 'Layered scenes and simple perspective', hi: 'बहु-स्तरीय दृश्य और सरल परिप्रेक्ष्य' },
      { en: 'Dynamic curves and pattern details', hi: 'गतिशील रेखाएँ और पैटर्न विवरण' },
      { en: 'Intentional color harmony and contrast', hi: 'रंग संयोजन और संतुलन' },
    ],
    image: '/src/assets/images/level_creative_artists_1797709402734.jpg',
    accent: 'meadow',
  },
];
