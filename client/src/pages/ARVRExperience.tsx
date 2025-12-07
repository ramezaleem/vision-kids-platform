import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, ExternalLink } from 'lucide-react';
import { Link } from 'wouter';
import { toast } from 'sonner';
import { arVrApps } from '@/lib/arVrApps';

export default function ARVRExperience() {
  const arApps = arVrApps.filter(app => app.type === 'ar' || app.type === 'both');
  const vrApps = arVrApps.filter(app => app.type === 'vr' || app.type === 'both');

  const handleAppClick = (appName: string) => {
    toast.success(`جاري فتح ${appName}! 🚀`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-4xl font-heading text-purple-700 text-center flex-1">
            🎮 الواقع المعزز والافتراضي
          </h1>
          <div className="w-10" />
        </div>

        {/* Intro Card */}
        <Card className="border-none shadow-lg bg-white rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-8 md:p-12 text-center space-y-4">
            <p className="text-5xl">✨</p>
            <h2 className="text-2xl font-heading text-purple-700">
              تطبيقات وتجارب تفاعلية ممتعة
            </h2>
            <p className="text-purple-600 font-medium max-w-2xl mx-auto">
              استكشف عالماً جديداً من خلال تطبيقات الواقع المعزز والافتراضي. شاهد الحيوانات ثلاثية الأبعاد، سافر عبر الفضاء، واستكشف المحيطات!
            </p>
          </CardContent>
        </Card>

        {/* AR Apps Section */}
        <div className="space-y-4">
          <h2 className="text-3xl font-heading text-purple-700">🎨 تطبيقات الواقع المعزز</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {arApps.map(app => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleAppClick(app.nameAr)}
              >
                <Card className="border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer rounded-[2rem] overflow-hidden h-full group">
                  <div className={`bg-gradient-to-br ${app.color} p-8 text-white text-center`}>
                    <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">
                      {app.icon}
                    </div>
                    <h3 className="text-2xl font-heading">{app.nameAr}</h3>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {app.descriptionAr}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold">
                        👥 {app.ageRange}
                      </span>
                      {app.isFree && (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">
                          ✨ مجاني
                        </span>
                      )}
                    </div>
                    <Button
                      className={`w-full rounded-full bg-gradient-to-r ${app.color} hover:opacity-90 text-white font-bold flex items-center justify-center gap-2`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      افتح التطبيق
                    </Button>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>

        {/* VR Apps Section */}
        <div className="space-y-4">
          <h2 className="text-3xl font-heading text-purple-700">🌍 تطبيقات الواقع الافتراضي</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vrApps.map(app => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleAppClick(app.nameAr)}
              >
                <Card className="border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer rounded-[2rem] overflow-hidden h-full group">
                  <div className={`bg-gradient-to-br ${app.color} p-8 text-white text-center`}>
                    <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">
                      {app.icon}
                    </div>
                    <h3 className="text-2xl font-heading">{app.nameAr}</h3>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {app.descriptionAr}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold">
                        👥 {app.ageRange}
                      </span>
                      {app.isFree && (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">
                          ✨ مجاني
                        </span>
                      )}
                    </div>
                    <Button
                      className={`w-full rounded-full bg-gradient-to-r ${app.color} hover:opacity-90 text-white font-bold flex items-center justify-center gap-2`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      افتح التطبيق
                    </Button>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <Card className="border-none shadow-lg bg-gradient-to-r from-purple-100 to-pink-100 rounded-[2.5rem]">
          <CardContent className="p-8 text-center space-y-4">
            <p className="text-lg font-bold text-purple-700">
              💡 جميع هذه التطبيقات آمنة وموثوقة للأطفال!
            </p>
            <p className="text-gray-700">
              اضغط على أي تطبيق لفتحه مباشرة والاستمتاع بتجربة تعليمية ممتعة
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
