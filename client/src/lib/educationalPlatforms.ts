export interface Platform {
  id: string;
  name: string;
  nameAr: string;
  category: 'reading' | 'math' | 'science' | 'programming' | 'general';
  description: string;
  descriptionAr: string;
  url: string;
  icon: string;
  ageRange: string;
  color: string;
  features: string[];
  isFree: boolean;
  language: 'ar' | 'en' | 'both';
}

export const platforms: Platform[] = [
  // Reading & Arabic Language
  {
    id: 'bulbul',
    name: 'Bulbul4Kids',
    nameAr: 'منصة بلبل',
    category: 'reading',
    description: 'Interactive educational experience for children ages 3-10 with fun content that promotes curiosity and love of learning',
    descriptionAr: 'تجربة تعليمية مبتكرة للأطفال من 3-10 سنوات مع محتوى تفاعلي ممتع يعزز الفضول وحب التعلم',
    url: 'https://www.bulbul4kids.com/',
    icon: '📚',
    ageRange: '3-10',
    color: 'from-blue-400 to-blue-600',
    features: ['Arabic Learning', 'Interactive Lessons', 'Quizzes', 'Quranic Content', 'Songs'],
    isFree: false,
    language: 'ar',
  },
  {
    id: 'alefbata',
    name: 'Alef Bata',
    nameAr: 'أ ب ت',
    category: 'reading',
    description: 'Teaching Arabic to children ages 4-10 through play and entertainment without making them feel they are learning',
    descriptionAr: 'تعليم اللغة العربية للأطفال من 4-10 سنوات من خلال اللعب والتسلية دون إشعار الطفل بالعملية التعليمية',
    url: 'https://www.alefbata.com/',
    icon: '🔤',
    ageRange: '4-10',
    color: 'from-teal-400 to-teal-600',
    features: ['Letter Learning', 'Interactive Games', 'School Dashboard', 'Progress Tracking'],
    isFree: false,
    language: 'ar',
  },
  {
    id: '3asafeer',
    name: 'Asafeer',
    nameAr: 'عصافير',
    category: 'reading',
    description: 'Learn Arabic with illustrated stories, cartoon lessons, educational games, and interactive exercises',
    descriptionAr: 'تعلم اللغة العربية مع قصص مصورة، دروس كرتونية، ألعاب تعليمية وتمارين تفاعلية',
    url: 'https://3asafeer.com/',
    icon: '🦜',
    ageRange: 'All',
    color: 'from-green-400 to-green-600',
    features: ['Illustrated Stories', 'Cartoon Lessons', 'Educational Games', 'Interactive Exercises', '2.2M Users'],
    isFree: false,
    language: 'ar',
  },

  // Math & Science
  {
    id: 'khan-kids',
    name: 'Khan Academy Kids',
    nameAr: 'أكاديمية خان للأطفال',
    category: 'math',
    description: 'Free educational app with thousands of games, books, and lessons for children ages 2-8',
    descriptionAr: 'تطبيق تعليمي مجاني مع آلاف الألعاب والكتب والدروس للأطفال من 2-8 سنوات',
    url: 'https://www.khanacademy.org/kids',
    icon: '🎓',
    ageRange: '2-8',
    color: 'from-purple-400 to-purple-600',
    features: ['Reading', 'Math', 'Logic', 'Free', 'Award-Winning'],
    isFree: true,
    language: 'both',
  },
  {
    id: 'natgeo-kids',
    name: 'National Geographic Kids',
    nameAr: 'ناشيونال جيوغرافيك كيدز',
    category: 'science',
    description: 'Science content about animals, space, and nature with videos, articles, and interactive games',
    descriptionAr: 'محتوى علمي موثوق عن الحيوانات والفضاء والطبيعة مع فيديوهات ومقالات وألعاب تفاعلية',
    url: 'https://kids.nationalgeographic.com/',
    icon: '🌍',
    ageRange: 'All',
    color: 'from-yellow-400 to-yellow-600',
    features: ['Science Content', 'Videos', 'Articles', 'Interactive Games', 'Trusted Source'],
    isFree: true,
    language: 'en',
  },

  // Programming & AI
  {
    id: 'scratchjr',
    name: 'ScratchJr',
    nameAr: 'سكراتش جونيور',
    category: 'programming',
    description: 'Young children ages 5-7 can program their own interactive stories and games with graphical blocks',
    descriptionAr: 'الأطفال من 5-7 سنوات يمكنهم برمجة قصصهم وألعابهم التفاعلية باستخدام كتل رسومية',
    url: 'https://www.scratchjr.org/',
    icon: '👨‍💻',
    ageRange: '5-7',
    color: 'from-orange-400 to-orange-600',
    features: ['Visual Programming', 'Interactive Stories', 'Problem Solving', 'Creative Thinking'],
    isFree: true,
    language: 'both',
  },
  {
    id: 'scratch',
    name: 'Scratch',
    nameAr: 'سكراتش',
    category: 'programming',
    description: 'Advanced visual programming platform for children ages 8+ to create interactive projects',
    descriptionAr: 'منصة برمجة بصرية متقدمة للأطفال من 8+ سنوات لإنشاء مشاريع تفاعلية',
    url: 'https://scratch.mit.edu/',
    icon: '🎮',
    ageRange: '8+',
    color: 'from-red-400 to-red-600',
    features: ['Visual Programming', 'Global Community', 'Interactive Projects', 'Creative'],
    isFree: true,
    language: 'both',
  },

  // Additional Arabic Platforms
  {
    id: 'medina-kids',
    name: 'Medina Kids',
    nameAr: 'مدينة الأطفال',
    category: 'general',
    description: 'Educational experience that simulates kindergarten atmosphere with daily varied games',
    descriptionAr: 'تجربة تعليمية تحاكي أجواء رياض الأطفال مع ألعاب يومية متنوعة',
    url: 'https://medinakids.com/',
    icon: '🏫',
    ageRange: 'Kindergarten',
    color: 'from-pink-400 to-pink-600',
    features: ['Kindergarten Simulation', 'Daily Games', 'Remote Learning', 'Interactive'],
    isFree: false,
    language: 'ar',
  },
  {
    id: 'alphazed',
    name: 'The Alphazed',
    nameAr: 'ألفازد وأمل',
    category: 'reading',
    description: 'Smart Arabic app teaching listening, reading, pronunciation and writing in one application',
    descriptionAr: 'تطبيق عربي ذكي يعلم السماع والقراءة والنطق والكتابة في تطبيق واحد',
    url: 'https://www.thealphazed.com/',
    icon: '🎯',
    ageRange: 'Children',
    color: 'from-indigo-400 to-indigo-600',
    features: ['Listening', 'Reading', 'Pronunciation', 'Writing', 'Smart AI'],
    isFree: false,
    language: 'ar',
  },
  {
    id: 'ireadarabic',
    name: 'I Read Arabic',
    nameAr: 'أقرأ بالعربية',
    category: 'reading',
    description: 'Platform for Arabic speakers with multiple levels from kindergarten to grade 12',
    descriptionAr: 'منصة للناطقين بالعربية مع مستويات متعددة من الروضة إلى الصف الثاني عشر',
    url: 'https://ar.ireadarabic.com/',
    icon: '📖',
    ageRange: 'K-12',
    color: 'from-cyan-400 to-cyan-600',
    features: ['Multiple Levels', 'Structured Content', 'Kindergarten Ready', 'Progressive'],
    isFree: false,
    language: 'ar',
  },
];

export const platformsByCategory = {
  reading: platforms.filter(p => p.category === 'reading'),
  math: platforms.filter(p => p.category === 'math'),
  science: platforms.filter(p => p.category === 'science'),
  programming: platforms.filter(p => p.category === 'programming'),
  general: platforms.filter(p => p.category === 'general'),
};
