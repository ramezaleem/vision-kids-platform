export interface ARVRApp {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  url: string;
  type: 'ar' | 'vr' | 'both';
  platform: 'ios' | 'android' | 'web' | 'all';
  isFree: boolean;
  ageRange: string;
  color: string;
}

export const arVrApps: ARVRApp[] = [
  {
    id: 'ar-kids-kit',
    name: 'AR Kids Kit 4D',
    nameAr: 'حقيبة الواقع المعزز للأطفال',
    description: 'Educational AR and VR experiences for kids',
    descriptionAr: 'تجارب واقع معزز وافتراضي تعليمية للأطفال',
    icon: '🎓',
    url: 'https://play.google.com/store/apps/details?id=com.igy.arkidskit',
    type: 'both',
    platform: 'android',
    isFree: true,
    ageRange: '4-10',
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 'google-expeditions',
    name: 'Google Expeditions',
    nameAr: 'جولات جوجل',
    description: 'Virtual tours of museums and landmarks',
    descriptionAr: 'جولات افتراضية في المتاحف والمعالم',
    icon: '🌍',
    url: 'https://www.google.com/expeditions/',
    type: 'vr',
    platform: 'all',
    isFree: true,
    ageRange: '5-12',
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    id: 'ar-makr',
    name: 'AR MAKR',
    nameAr: 'إنشاء الواقع المعزز',
    description: 'Create your own AR experiences easily',
    descriptionAr: 'إنشاء تجارب واقع معزز خاصة بك بسهولة',
    icon: '✨',
    url: 'https://apps.apple.com/us/app/ar-makr/id1486070095',
    type: 'ar',
    platform: 'ios',
    isFree: true,
    ageRange: '7-12',
    color: 'from-orange-400 to-orange-600',
  },
  {
    id: 'google-maps-3d',
    name: 'Google Maps 3D',
    nameAr: 'خرائط جوجل ثلاثية الأبعاد',
    description: 'Explore places in 3D with Street View',
    descriptionAr: 'استكشف الأماكن بصيغة ثلاثية الأبعاد',
    icon: '🗺️',
    url: 'https://www.google.com/maps/',
    type: 'vr',
    platform: 'all',
    isFree: true,
    ageRange: '4-12',
    color: 'from-red-400 to-red-600',
  },
];

export const landmarks = [
  {
    id: 'kaaba',
    name: 'Al-Masjid Al-Haram',
    nameAr: 'المسجد الحرام',
    emoji: '🕌',
    location: 'مكة المكرمة',
    coordinates: { lat: 21.4225, lng: 39.8262 },
    googleMapsUrl: 'https://www.google.com/maps/place/Al-Masjid+Al-Haram/@21.4225,39.8262,15z',
  },
  {
    id: 'nabawi',
    name: 'Al-Masjid Al-Nabawi',
    nameAr: 'المسجد النبوي',
    emoji: '🕌',
    location: 'المدينة المنورة',
    coordinates: { lat: 24.4672, lng: 39.6028 },
    googleMapsUrl: 'https://www.google.com/maps/place/Al-Masjid+Al-Nabawi/@24.4672,39.6028,15z',
  },
  {
    id: 'alula',
    name: 'AlUla',
    nameAr: 'العلا',
    emoji: '🏜️',
    location: 'المنطقة الشمالية',
    coordinates: { lat: 26.5898, lng: 37.8678 },
    googleMapsUrl: 'https://www.google.com/maps/place/AlUla/@26.5898,37.8678,12z',
  },
  {
    id: 'neom',
    name: 'NEOM',
    nameAr: 'نيوم',
    emoji: '🌃',
    location: 'الشمال الغربي',
    coordinates: { lat: 27.3769, lng: 34.3631 },
    googleMapsUrl: 'https://www.google.com/maps/place/NEOM/@27.3769,34.3631,10z',
  },
  {
    id: 'riyadh',
    name: 'Riyadh',
    nameAr: 'الرياض',
    emoji: '🏙️',
    location: 'وسط المملكة',
    coordinates: { lat: 24.7136, lng: 46.6753 },
    googleMapsUrl: 'https://www.google.com/maps/place/Riyadh/@24.7136,46.6753,11z',
  },
  {
    id: 'jeddah',
    name: 'Jeddah',
    nameAr: 'جدة',
    emoji: '🌊',
    location: 'الساحل الغربي',
    coordinates: { lat: 21.5433, lng: 39.1728 },
    googleMapsUrl: 'https://www.google.com/maps/place/Jeddah/@21.5433,39.1728,11z',
  },
];
