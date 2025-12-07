import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, ExternalLink, Star, Lock } from 'lucide-react';
import { Link } from 'wouter';
import { platforms, Platform } from '@/lib/educationalPlatforms';

export default function PlatformDetails() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPlatforms = selectedCategory === 'all' 
    ? platforms 
    : platforms.filter(p => p.category === selectedCategory);

  const categories = [
    { id: 'all', name: 'جميع المنصات', icon: '📚' },
    { id: 'reading', name: 'القراءة والعربية', icon: '📖' },
    { id: 'math', name: 'الرياضيات', icon: '🔢' },
    { id: 'science', name: 'العلوم', icon: '🧪' },
    { id: 'programming', name: 'البرمجة والذكاء الاصطناعي', icon: '👨‍💻' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-4xl font-heading text-purple-700 text-center flex-1">
            المنصات التعليمية الموثوقة
          </h1>
          <div className="w-10" />
        </div>

        {/* Intro Card */}
        <Card className="border-none shadow-lg bg-white rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-8 md:p-12 text-center space-y-4">
            <p className="text-5xl">🌟</p>
            <h2 className="text-2xl font-heading text-purple-700">
              اختر من أفضل المنصات التعليمية العالمية
            </h2>
            <p className="text-purple-600 font-medium max-w-2xl mx-auto">
              نجمع لك أفضل المواقع والتطبيقات التعليمية الموثوقة والمجانية لتعليم طفلك بطريقة ممتعة وآمنة
            </p>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map(cat => (
            <Button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              className={`rounded-full px-6 py-2 font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'border-2 border-purple-300 text-purple-700 hover:bg-purple-50'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlatforms.map(platform => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>

        {/* Footer Info */}
        <Card className="border-none shadow-lg bg-gradient-to-r from-purple-100 to-pink-100 rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-8 text-center space-y-4">
            <p className="text-lg text-purple-800">
              <strong>ملاحظة:</strong> جميع هذه المنصات موثوقة وآمنة للأطفال. اختر ما يناسب احتياجات طفلك!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PlatformCard({ platform }: { platform: Platform }) {
  return (
    <Card className="border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer group rounded-[2rem] overflow-hidden bg-white h-full flex flex-col">
      <div className={`bg-gradient-to-br ${platform.color} p-8 text-white text-center`}>
        <div className="text-6xl mb-2">{platform.icon}</div>
        <h3 className="text-2xl font-heading">{platform.nameAr}</h3>
        <p className="text-sm opacity-90 mt-1">{platform.name}</p>
      </div>

      <CardContent className="p-6 flex-grow flex flex-col space-y-4">
        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed">
          {platform.descriptionAr}
        </p>

        {/* Age Range & Language */}
        <div className="flex gap-2 flex-wrap">
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
            👥 {platform.ageRange}
          </span>
          {platform.isFree && (
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
              ✨ مجاني
            </span>
          )}
          {!platform.isFree && (
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <Lock className="w-3 h-3" /> مدفوع
            </span>
          )}
        </div>

        {/* Features */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-gray-600">المميزات:</p>
          <div className="flex flex-wrap gap-1">
            {platform.features.slice(0, 3).map((feature, idx) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Visit Button */}
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto"
        >
          <Button className="w-full rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold flex items-center justify-center gap-2">
            <ExternalLink className="w-4 h-4" />
            زيارة المنصة
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}
