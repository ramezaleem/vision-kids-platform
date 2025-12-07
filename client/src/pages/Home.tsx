import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Zap, Eye, ExternalLink } from 'lucide-react';
import { Link } from 'wouter';
import { toast } from 'sonner';
import { platforms } from '@/lib/educationalPlatforms';

export default function Home() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const featuredPlatforms = platforms.slice(0, 3);

  const sectionData = [
    {
      id: 'reading',
      title: 'نادي القراءة',
      icon: '📚',
      color: 'from-blue-100 to-blue-200',
      borderColor: 'border-blue-300',
      description: 'تطوير مهارات القراءة والفهم القرائي',
      platforms: ['bulbul', 'alefbata', '3asafeer'],
    },
    {
      id: 'math',
      title: 'عالم الأرقام',
      icon: '🔢',
      color: 'from-yellow-100 to-yellow-200',
      borderColor: 'border-yellow-300',
      description: 'ألعاب حسابية وتطوير التفكير الرياضي',
      platforms: ['khan-kids', 'bulbul'],
    },
    {
      id: 'science',
      title: 'المختبر الصغير',
      icon: '🧪',
      color: 'from-green-100 to-green-200',
      borderColor: 'border-green-300',
      description: 'تجارب علمية ممتعة واستكشاف الطبيعة',
      platforms: ['natgeo-kids', 'khan-kids'],
    },
    {
      id: 'gifted',
      title: 'الموهوبون والهمم',
      icon: '⭐',
      color: 'from-pink-100 to-pink-200',
      borderColor: 'border-pink-300',
      description: 'برامج متخصصة للموهوبين وذوي الاحتياجات الخاصة',
      platforms: ['scratchjr', 'scratch', 'khan-kids'],
    },
    {
      id: 'country-tour',
      title: 'رحلة في وطني',
      icon: '🗺️',
      color: 'from-orange-100 to-yellow-200',
      borderColor: 'border-orange-300',
      description: 'استكشف معالم المملكة الجميلة (المسجد الحرام، نيوم، العلا)',
      link: '/country-tour',
    },
    {
      id: 'ar-vr',
      title: 'الواقع المعزز والافتراضي',
      icon: '🎮',
      color: 'from-indigo-100 to-purple-200',
      borderColor: 'border-indigo-300',
      description: 'تجارب تفاعلية مع الحيوانات والفضاء والمحيطات',
      link: '/ar-vr',
    },
    {
      id: 'robot',
      title: 'روبوت ريبورت',
      icon: '🤖',
      color: 'from-cyan-100 to-teal-200',
      borderColor: 'border-cyan-300',
      description: 'روبوت ذكي للإجابة على جميع أسئلتك',
      link: '/robot',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              👁️
            </div>
            <div>
              <h1 className="text-2xl font-heading text-purple-700">منصة أطفال الرؤية</h1>
              <p className="text-xs text-gray-600">الروضة السادسة عشر بالخبر</p>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#sections" className="text-purple-600 hover:text-purple-800 font-bold">الأقسام</a>
            <a href="#platforms" className="text-purple-600 hover:text-purple-800 font-bold">المنصات</a>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="relative overflow-hidden px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-center md:text-right">
              <h2 className="text-5xl md:text-6xl font-heading text-purple-700 leading-tight">
                🌟 مرحباً بك في عالم التعلم الممتع
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                منصة تعليمية حديثة تجمع أفضل المواقع والتطبيقات العالمية لتعليم طفلك بطريقة آمنة وممتعة
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                <a href="#sections">
                  <Button className="rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 text-lg">
                    استكشف الأقسام
                  </Button>
                </a>
                <a href="#platforms">
                  <Button variant="outline" className="rounded-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50 font-bold px-8 py-3 text-lg">
                    عرض المنصات
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <section id="sections" className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <h2 className="text-4xl font-heading text-purple-700 text-center">📚 أقسام المنصة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectionData.map(section => {
              const hasLink = 'link' in section && section.link;
              return (
                <Card
                  key={section.id}
                  className={`border-2 ${section.borderColor} shadow-lg hover:shadow-2xl transition-all cursor-pointer rounded-[2rem] overflow-hidden bg-gradient-to-br ${section.color}`}
                  onClick={() => !hasLink && setSelectedSection(section.id)}
                >
                  <CardContent className="p-8 space-y-4 h-full flex flex-col">
                    <div className="text-6xl">{section.icon}</div>
                    <h3 className="text-2xl font-heading text-gray-800">{section.title}</h3>
                    <p className="text-gray-700 flex-grow">{section.description}</p>
                    {hasLink ? (
                      <Link href={section.link}>
                        <Button className="w-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg py-3">
                          ابدأ الآن
                        </Button>
                      </Link>
                    ) : (
                      <Button
                        onClick={() => {
                          toast.success(`تم فتح قسم ${section.title}! 🎉`);
                        }}
                        className="w-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg py-3"
                      >
                        ابدأ الآن
                      </Button>
                    )}
                    {!hasLink && section.platforms && section.platforms.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-400 space-y-2">
                        <p className="text-xs font-bold text-gray-700">المنصات المتعلقة:</p>
                        <div className="flex flex-wrap gap-2">
                          {section.platforms.map(platformId => {
                            const platform = platforms.find(p => p.id === platformId);
                            return platform ? (
                              <a
                                key={platformId}
                                href={platform.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold hover:shadow-lg transition-all"
                              >
                                {platform.icon}
                                <span>{platform.nameAr}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Platforms Section */}
      <section id="platforms" className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-heading text-purple-700">🌟 المنصات التعليمية الموثوقة</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نجمع لك أفضل المواقع والتطبيقات التعليمية العالمية والعربية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPlatforms.map(platform => (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer rounded-[2rem] overflow-hidden h-full">
                  <div className={`bg-gradient-to-br ${platform.color} p-8 text-white text-center`}>
                    <div className="text-5xl mb-2">{platform.icon}</div>
                    <h3 className="text-xl font-heading">{platform.nameAr}</h3>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <p className="text-gray-700 text-sm">{platform.descriptionAr}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold">
                        👥 {platform.ageRange}
                      </span>
                      {platform.isFree && (
                        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">✨ مجاني</span>
                      )}
                    </div>
                    <Button className="w-full rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      زيارة المنصة
                    </Button>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          <div className="text-center">
            <Link href="/platforms">
              <Button className="rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 text-lg">
                عرض جميع المنصات ({platforms.length})
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="font-bold text-lg">مديرة المدرسة: عفاف عبدالرحمن الحويل</p>
          <p className="font-bold text-lg">الوكيلة: سامرة العبدالمحسن</p>
          <p className="text-purple-200 text-sm">© 2025 منصة أطفال الرؤية - جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
