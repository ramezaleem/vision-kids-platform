import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'wouter';
import { toast } from 'sonner';
import { landmarks } from '@/lib/arVrApps';

export default function MyCountryTour() {
  const handleLandmarkClick = (landmarkName: string) => {
    toast.success(`جاري فتح ${landmarkName} على Google Maps! 🗺️`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-100 to-red-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-4xl font-heading text-orange-700 text-center flex-1">
            🗺️ رحلة في وطني
          </h1>
          <div className="w-10" />
        </div>

        {/* Intro Card */}
        <Card className="border-none shadow-lg bg-white rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-8 md:p-12 text-center space-y-4">
            <p className="text-5xl">🇸🇦</p>
            <h2 className="text-2xl font-heading text-orange-700">
              استكشف معالم المملكة الجميلة
            </h2>
            <p className="text-orange-600 font-medium max-w-2xl mx-auto">
              سافر معنا في رحلة ممتعة عبر أجمل المعالم السياحية والدينية في المملكة العربية السعودية. استخدم Google Maps 3D لاستكشاف كل مكان بصيغة ثلاثية الأبعاد!
            </p>
          </CardContent>
        </Card>

        {/* Landmarks Grid */}
        <div className="space-y-4">
          <h2 className="text-3xl font-heading text-orange-700">📍 المعالم السياحية والدينية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {landmarks.map(landmark => (
              <a
                key={landmark.id}
                href={landmark.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLandmarkClick(landmark.nameAr)}
              >
                <Card className="border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer rounded-[2rem] overflow-hidden h-full group">
                  {/* Landmark Header with Emoji */}
                  <div className="bg-gradient-to-br from-orange-400 to-red-500 p-8 text-white text-center">
                    <div className="text-7xl mb-3 group-hover:scale-110 transition-transform">
                      {landmark.emoji}
                    </div>
                    <h3 className="text-2xl font-heading">{landmark.nameAr}</h3>
                    <p className="text-sm text-orange-100 mt-2">{landmark.location}</p>
                  </div>

                  {/* Landmark Info */}
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-5 h-5 text-orange-600" />
                      <span className="font-bold">{landmark.location}</span>
                    </div>

                    {/* Quick Facts */}
                    <div className="bg-orange-50 p-4 rounded-xl space-y-2">
                      <p className="text-sm text-gray-700">
                        <strong>الإحداثيات:</strong> {landmark.coordinates.lat.toFixed(2)}°N, {landmark.coordinates.lng.toFixed(2)}°E
                      </p>
                    </div>

                    {/* Open in Maps Button */}
                    <Button
                      className="w-full rounded-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold flex items-center justify-center gap-2 py-3"
                    >
                      <ExternalLink className="w-4 h-4" />
                      اكتشف على Google Maps
                    </Button>

                    {/* 3D View Info */}
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-700 text-center">
                        💡 استخدم Street View لرؤية المعلم بصيغة ثلاثية الأبعاد!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>

        {/* How to Use Card */}
        <Card className="border-none shadow-lg bg-white rounded-[2.5rem]">
          <CardContent className="p-8 md:p-12 space-y-6">
            <h3 className="text-2xl font-heading text-orange-700">📖 كيفية الاستخدام</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="text-4xl">1️⃣</div>
                <h4 className="font-bold text-gray-800">اختر معلماً</h4>
                <p className="text-gray-700 text-sm">
                  اضغط على أي معلم من المعالم أعلاه
                </p>
              </div>

              <div className="space-y-3">
                <div className="text-4xl">2️⃣</div>
                <h4 className="font-bold text-gray-800">افتح Google Maps</h4>
                <p className="text-gray-700 text-sm">
                  ستفتح خريطة جوجل مباشرة في المعلم
                </p>
              </div>

              <div className="space-y-3">
                <div className="text-4xl">3️⃣</div>
                <h4 className="font-bold text-gray-800">استكشف بـ 3D</h4>
                <p className="text-gray-700 text-sm">
                  استخدم Street View لرؤية المعلم بصيغة ثلاثية الأبعاد
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips Card */}
        <Card className="border-none shadow-lg bg-gradient-to-r from-yellow-100 to-orange-100 rounded-[2.5rem]">
          <CardContent className="p-8 text-center space-y-4">
            <p className="text-lg font-bold text-orange-700">
              💡 نصيحة: استخدم الماوس أو إصبعك لتدوير الخريطة واستكشاف المعالم من جميع الزوايا!
            </p>
            <p className="text-gray-700">
              يمكنك أيضاً الضغط على أيقونة Street View (الرجل الأصفر) لرؤية المعلم من الشارع مباشرة!
            </p>
          </CardContent>
        </Card>

        {/* Facts Card */}
        <Card className="border-none shadow-lg bg-white rounded-[2.5rem]">
          <CardContent className="p-8 md:p-12 space-y-6">
            <h3 className="text-2xl font-heading text-orange-700">🌟 معلومات مهمة</h3>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="text-3xl">🕌</div>
                <div>
                  <h4 className="font-bold text-gray-800">المسجد الحرام</h4>
                  <p className="text-gray-700 text-sm">أقدس مسجد في الإسلام يقع في مكة المكرمة</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">🌃</div>
                <div>
                  <h4 className="font-bold text-gray-800">نيوم</h4>
                  <p className="text-gray-700 text-sm">مدينة مستقبلية حديثة مليئة بالتقنيات الذكية</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">🏜️</div>
                <div>
                  <h4 className="font-bold text-gray-800">العلا</h4>
                  <p className="text-gray-700 text-sm">مدينة أثرية تضم آثار نبطية وإسلامية رائعة</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">🏙️</div>
                <div>
                  <h4 className="font-bold text-gray-800">الرياض</h4>
                  <p className="text-gray-700 text-sm">عاصمة المملكة وأكبر مدينة فيها</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">🌊</div>
                <div>
                  <h4 className="font-bold text-gray-800">جدة</h4>
                  <p className="text-gray-700 text-sm">مدينة ساحلية جميلة على البحر الأحمر</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
