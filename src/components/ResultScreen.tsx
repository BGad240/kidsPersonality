import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PersonalityType } from "@/pages/Index";
import realisticImg from "@/assets/realistic.jpg";
import investigativeImg from "@/assets/investigative.jpg";
import artisticImg from "@/assets/artistic.jpg";
import socialImg from "@/assets/social.jpg";
import enterprisingImg from "@/assets/enterprising.jpg";
import conventionalImg from "@/assets/conventional.jpg";
import { useEffect, useState } from "react";

interface ResultScreenProps {
  personality: PersonalityType;
  onRestart: () => void;
}

const personalityData = {
  Realistic: {
    emoji: "🌱",
    image: realisticImg,
    title: "البناء العملي",
    arabicName: "الواقعي",
    description: "تحب العمل بيديك وصنع الأشياء! تستمتع بالأنشطة العملية مثل البناء والإصلاح والعمل مع الطبيعة. أنت رائع في استخدام الأدوات وجعل الأشياء تعمل!",
    strengths: [
      "ماهر في استخدام الأدوات والمعدات",
      "يستمتع بالعمل في الهواء الطلق",
      "حل المشكلات بطريقة عملية",
      "يحب الأنشطة اليدوية",
    ],
    careers: [
      "🌿 بستاني أو مزارع",
      "🔧 مهندس أو ميكانيكي",
      "🏗️ مهندس معماري أو بناء",
      "🔬 فني مختبر",
      "🎨 فنان حرفي",
    ],
    color: "from-green-400 to-emerald-500",
  },
  Investigative: {
    emoji: "🔬",
    image: investigativeImg,
    title: "العالم الفضولي",
    arabicName: "الاستقصائي",
    description: "لديك عقل فضولي وتحب استكشاف كيفية عمل الأشياء! تستمتع بطرح الأسئلة وحل الألغاز واكتشاف أشياء جديدة. عقلك يحب التحديات!",
    strengths: [
      "يحب تعلم أشياء جديدة",
      "رائع في حل المشكلات",
      "يطرح أسئلة مدروسة",
      "يستمتع بالتجارب والبحث",
    ],
    careers: [
      "🔬 عالم أو باحث",
      "🧪 كيميائي أو عالم أحياء",
      "💻 مبرمج كمبيوتر",
      "🩺 طبيب أو طبيب بيطري",
      "🔭 عالم فلك أو رائد فضاء",
    ],
    color: "from-blue-400 to-indigo-500",
  },
  Artistic: {
    emoji: "🎨",
    image: artisticImg,
    title: "الفنان المبدع",
    arabicName: "الفني",
    description: "لديك خيال رائع وتحب التعبير عن نفسك بطريقة إبداعية! تستمتع بالفن والموسيقى والتصميم وصنع أشياء جميلة. ترى العالم بطرق ملونة وفريدة!",
    strengths: [
      "مبدع جداً وخيالي",
      "جيد في التعبير عن المشاعر",
      "يستمتع بصنع أشياء جميلة",
      "يفكر خارج الصندوق",
    ],
    careers: [
      "🎨 فنان أو رسام توضيحي",
      "🎭 ممثل أو مؤدي",
      "🎵 موسيقي أو ملحن",
      "✍️ كاتب أو شاعر",
      "👗 مصمم أزياء",
    ],
    color: "from-pink-400 to-purple-500",
  },
  Social: {
    emoji: "🤝",
    image: socialImg,
    title: "الصديق المساعد",
    arabicName: "الاجتماعي",
    description: "أنت شخص مهتم يحب مساعدة الآخرين! تستمتع بالعمل مع الناس وتكوين صداقات والتأكد من أن الجميع يشعرون بالاندماج. لطفك يجعل العالم مكاناً أفضل!",
    strengths: [
      "رائع في مساعدة الآخرين",
      "يعمل بشكل جيد في الفرق",
      "يجعل الناس يشعرون بالترحيب",
      "مستمع جيد وصديق",
    ],
    careers: [
      "👨‍🏫 معلم أو مدرب",
      "🩺 ممرض أو مستشار",
      "🤝 عامل اجتماعي",
      "📢 منظم فعاليات",
      "❤️ مساعد مجتمعي",
    ],
    color: "from-orange-400 to-yellow-500",
  },
  Enterprising: {
    emoji: "💡",
    image: enterprisingImg,
    title: "القائد الطبيعي",
    arabicName: "المبادر",
    description: "أنت قائد بالفطرة ولديك أفكار عظيمة! تحب تنظيم الفعاليات وقيادة الفرق وتحقيق الأشياء. لا تخاف من مشاركة أفكارك وإلهام الآخرين!",
    strengths: [
      "رائع في قيادة الفرق",
      "مليء بالأفكار الإبداعية",
      "جيد في التنظيم",
      "واثق ومقنع",
    ],
    careers: [
      "💼 صاحب عمل",
      "📢 مدير تسويق",
      "🎬 مخرج أو منتج",
      "👔 ممثل مبيعات",
      "🏆 قائد فريق أو مدير",
    ],
    color: "from-red-400 to-orange-500",
  },
  Conventional: {
    emoji: "📋",
    image: conventionalImg,
    title: "المنظم المخطط",
    arabicName: "التقليدي",
    description: "تحب النظام والتنظيم! أنت رائع في اتباع الخطوات والحفاظ على الأشياء مرتبة والتأكد من أن كل شيء يسير بسلاسة. تساعد في الحفاظ على العالم منظماً!",
    strengths: [
      "منظم جداً ومرتب",
      "يتبع التعليمات بشكل جيد",
      "ينتبه للتفاصيل",
      "موثوق ومسؤول",
    ],
    careers: [
      "💼 مدير مكتب",
      "📊 محاسب أو كاتب حسابات",
      "📚 أمين مكتبة",
      "💻 محلل بيانات",
      "🗂️ منسق مشاريع",
    ],
    color: "from-cyan-400 to-blue-500",
  },
};

const ResultScreen = ({ personality, onRestart }: ResultScreenProps) => {
  const [showConfetti, setShowConfetti] = useState(true);
  const data = personalityData[personality];

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 pt-12 md:pt-16 relative overflow-hidden" dir="rtl">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-6 animate-bounce-in">
        {/* Header */}
        <Card className="p-8 bg-white/90 backdrop-blur shadow-2xl rounded-3xl text-center">
          <h1 className="text-6xl mb-4 animate-wiggle">{data.emoji}</h1>
          <h2 className={`text-5xl font-bold mb-2 bg-gradient-to-r ${data.color} bg-clip-text text-transparent`}>
            {data.title}
          </h2>
          <p className="text-2xl text-muted-foreground">نوع شخصيتك هو:</p>
          <p className={`text-4xl font-bold mt-2 bg-gradient-to-r ${data.color} bg-clip-text text-transparent`}>
            {data.arabicName}
          </p>
        </Card>

        {/* Image */}
        <Card className="overflow-hidden rounded-3xl shadow-2xl">
          <img 
            src={data.image} 
            alt={data.arabicName}
            className="w-full h-64 md:h-96 object-cover"
          />
        </Card>

        {/* Description */}
        <Card className="p-8 bg-white/90 backdrop-blur shadow-xl rounded-3xl">
          <h3 className="text-3xl font-bold mb-4 text-center">عنك 🌟</h3>
          <p className="text-xl leading-relaxed text-center">{data.description}</p>
        </Card>

        {/* Strengths */}
        <Card className="p-8 bg-white/90 backdrop-blur shadow-xl rounded-3xl">
          <h3 className="text-3xl font-bold mb-6 text-center">نقاط قوتك 💪</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {data.strengths.map((strength, index) => (
              <div 
                key={index}
                className={`p-4 rounded-2xl bg-gradient-to-r ${data.color} text-white font-medium text-lg text-center shadow-lg hover:scale-105 transition-transform`}
              >
                ✨ {strength}
              </div>
            ))}
          </div>
        </Card>

        {/* Careers */}
        <Card className="p-8 bg-white/90 backdrop-blur shadow-xl rounded-3xl">
          <h3 className="text-3xl font-bold mb-6 text-center">مهن قد تحبها 🚀</h3>
          <div className="space-y-3">
            {data.careers.map((career, index) => (
              <div 
                key={index}
                className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl text-xl font-medium text-center border-2 border-primary/20 hover:border-primary/40 hover:scale-105 transition-all"
              >
                {career}
              </div>
            ))}
          </div>
        </Card>

        {/* Restart Button */}
        <Card className="p-6 bg-white/90 backdrop-blur shadow-xl rounded-3xl">
          <Button
            onClick={onRestart}
            size="lg"
            className={`w-full text-2xl py-8 rounded-full bg-gradient-to-r ${data.color} text-white hover:scale-105 transition-all duration-300 shadow-xl`}
          >
            خذ الاختبار مرة أخرى! 🔄
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default ResultScreen;
