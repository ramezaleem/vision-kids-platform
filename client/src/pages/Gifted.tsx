import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home } from 'lucide-react';
import { Link } from 'wouter';

export default function Gifted() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-4xl font-heading text-purple-700">الموهوبون والهمم</h1>
          <div className="w-10" />
        </div>

        <Card className="border-none shadow-lg bg-white rounded-[2.5rem]">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <p className="text-6xl">⭐</p>
            <h2 className="text-3xl font-heading text-purple-700">
              برامج متخصصة للموهوبين وذوي الاحتياجات الخاصة
            </h2>
            <p className="text-lg text-gray-700">
              هذا القسم يحتوي على برامج تعليمية متخصصة مصممة لتلبية احتياجات الموهوبين والأطفال ذوي الاحتياجات الخاصة.
            </p>
            <Link href="/">
              <Button className="rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3">
                العودة للرئيسية
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
