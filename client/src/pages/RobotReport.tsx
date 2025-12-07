import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, Send, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';
import { toast } from 'sonner';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const botResponses: { [key: string]: string } = {
  'السلام عليكم': 'وعليكم السلام ورحمة الله وبركاته! 👋 أنا روبوت ريبورت، كيف يمكنني مساعدتك؟',
  'كم عمرك': 'أنا روبوت ذكي تم إنشاؤي لمساعدة الأطفال في التعلم! 🤖',
  'ما اسمك': 'اسمي ريبورت (Report Bot)، وأنا هنا لمساعدتك في أي سؤال! 😊',
  'كيف حالك': 'أنا بحال ممتاز شكراً لك! وأنت كيف حالك؟ 😄',
  'ما هي المملكة': 'المملكة العربية السعودية دولة عظيمة في الشرق الأوسط، عاصمتها الرياض! 🇸🇦',
  'أين المسجد الحرام': 'المسجد الحرام يقع في مكة المكرمة، أقدس مسجد في الإسلام! 🕌',
  'ما هو نيوم': 'نيوم هي مدينة مستقبلية حديثة قيد الإنشاء في المملكة، مليئة بالتقنيات الذكية! 🌃',
  'كم عدد سكان السعودية': 'يبلغ عدد سكان المملكة حوالي 35 مليون نسمة تقريباً! 👥',
  'ما هي عاصمة السعودية': 'عاصمة المملكة العربية السعودية هي مدينة الرياض! 🏙️',
  'أين تقع جدة': 'جدة تقع على ساحل البحر الأحمر الغربي للمملكة! 🌊',
  'ما هي العلا': 'العلا مدينة أثرية جميلة تضم آثار نبطية وإسلامية رائعة! 🏜️',
  'كم عدد الكواكب': 'هناك 8 كواكب في نظامنا الشمسي! 🪐',
  'ما هو الذكاء الاصطناعي': 'الذكاء الاصطناعي هو تقنية تجعل الآلات تفكر وتتعلم مثل البشر! 🤖',
  'كيف أتعلم': 'يمكنك التعلم من خلال القراءة والاستماع والممارسة والتجارب! 📚',
  'ما هي الرياضيات': 'الرياضيات هي علم الأرقام والعمليات الحسابية! 🔢',
  'ما هي العلوم': 'العلوم هي دراسة الطبيعة والكون من حولنا! 🔬',
  'شكراً': 'أهلاً وسهلاً! أنا هنا دائماً لمساعدتك! 😊',
  'مرحباً': 'مرحباً بك! كيف يمكنني مساعدتك اليوم؟ 👋',
  'default': 'هذا سؤال رائع! 🤔 حاول أن تسأل عن المملكة أو العلوم أو الرياضيات أو أي شيء آخر! 😊',
};

export default function RobotReport() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'مرحباً! أنا روبوت ريبورت 🤖 كيف يمكنني مساعدتك اليوم؟',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot thinking
    setTimeout(() => {
      const lowerInput = inputValue.toLowerCase();
      let botResponse = botResponses['default'];

      // Check for exact matches first
      for (const [key, value] of Object.entries(botResponses)) {
        if (key !== 'default' && lowerInput.includes(key)) {
          botResponse = value;
          break;
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
      toast.success('تم الرد على سؤالك! 💬');
    }, 800);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  const quickQuestions = [
    'السلام عليكم',
    'ما اسمك؟',
    'ما هي المملكة؟',
    'أين نيوم؟',
    'كم عدد الكواكب؟',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-100 to-teal-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-4xl font-heading text-teal-700 text-center flex-1">
            🤖 روبوت ريبورت
          </h1>
          <div className="w-10" />
        </div>

        {/* Chat Container */}
        <Card className="border-none shadow-lg rounded-[2.5rem] overflow-hidden h-96 flex flex-col">
          {/* Messages Area */}
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-br from-white to-blue-50">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-br-none'
                      : 'bg-gradient-to-r from-blue-100 to-cyan-100 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm md:text-base">{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-blue-100 text-gray-800 px-4 py-3 rounded-2xl rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200 space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                placeholder="اسأل روبوت ريبورت أي سؤال..."
                className="flex-1 px-4 py-2 border-2 border-teal-300 rounded-full focus:outline-none focus:border-teal-600 text-right"
                dir="rtl"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="rounded-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-bold"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>

            {/* Quick Questions */}
            <div className="space-y-2">
              <p className="text-xs text-gray-600 text-right">أسئلة سريعة:</p>
              <div className="flex flex-wrap gap-2 justify-end">
                {quickQuestions.map((question, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs rounded-full border-teal-300 text-teal-700 hover:bg-teal-50"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="border-none shadow-lg bg-white rounded-[2.5rem]">
          <CardContent className="p-6 text-center space-y-3">
            <p className="text-lg">
              <MessageCircle className="w-5 h-5 inline mr-2 text-teal-600" />
              <strong>روبوت ريبورت</strong> هنا للإجابة على جميع أسئلتك!
            </p>
            <p className="text-sm text-gray-600">
              اسأل عن المملكة، العلوم، الرياضيات، أو أي شيء آخر تفكر فيه! 🌟
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
