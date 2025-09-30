import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PersonalityType } from "@/pages/Index";

interface SurveyScreenProps {
  onComplete: (result: PersonalityType) => void;
}

const surveyData = {
  Realistic: [
    "أحب الأنشطة التي تتطلب العمل بيدي، مثل التجارب العلمية.",
    "أستمتع باستخدام الأدوات لصنع أشياء جديدة أو إصلاح القديمة منها.",
    "أستمتع بالعمل في الحديقة أو مع النباتات.",
    "أجد متعة في مشاهدة مقاطع الفيديو أو البرامج التي توضح كيفية صنع الأشياء.",
  ],
  Investigative: [
    "أستمتع بطرح أسئلة عميقة لأتعلم المزيد عن الأشياء.",
    "أحب تحليل الأفكار والتفكير في حلول جديدة للمشكلات.",
    "أستمتع بإجراء التجارب التي تساعدني على استكشاف العالم من حولي.",
    "أشعر بالسعادة عندما أحل الألغاز أو المسائل الرياضية المعقدة.",
  ],
  Artistic: [
    "أستمتع برسم أو تصميم شخصيات وأماكن من خيالي.",
    "أجد متعة في تصميم الملابس أو ترتيب الألوان بطريقة جميلة.",
    "أحب المشاركة في المسرحيات أو الأنشطة الموسيقية في المدرسة.",
    "أشعر بالسعادة عندما أبتكر أشياء جديدة وأراها تخرج بشكل جميل.",
  ],
  Social: [
    "أستمتع بمساعدة زملائي على فهم الدروس أو حل المشكلات.",
    "أحب المشاركة في الأنشطة التطوعية التي تخدم المجتمع.",
    "أشعر بالسعادة عندما أتحدث مع الآخرين وأساعدهم على الشعور بالراحة.",
    "أستمتع بالعمل مع مجموعة لتحقيق هدف مشترك.",
  ],
  Enterprising: [
    "أحب قيادة الفرق في المشاريع الجماعية في المدرسة.",
    "أستمتع بالتخطيط وتنظيم الفعاليات المدرسية أو الاجتماعية.",
    "أحب تقديم أفكار جديدة وتنفيذها بطريقة مبتكرة.",
    "أجد نفسي دائماً أفكر في طرق لتحسين الأشياء من حولي.",
  ],
  Conventional: [
    "أحب العمل على مشاريع تتبع خطوات واضحة ومحددة.",
    "أشعر بالراحة عند تنفيذ المهام وفقاً لجدول زمني.",
    "أستمتع بحل الألغاز التي تتطلب ترتيباً منطقياً.",
    "أحب اتباع خطوات دقيقة لتحقيق النتائج المتوقعة.",
  ],
};

const categoryEmojis = {
  Realistic: "🌱",
  Investigative: "🔬",
  Artistic: "🎨",
  Social: "🤝",
  Enterprising: "💡",
  Conventional: "📋",
};

const categoryColors = {
  Realistic: "bg-green-100 border-green-400 hover:bg-green-200",
  Investigative: "bg-blue-100 border-blue-400 hover:bg-blue-200",
  Artistic: "bg-pink-100 border-pink-400 hover:bg-pink-200",
  Social: "bg-orange-100 border-orange-400 hover:bg-orange-200",
  Enterprising: "bg-red-100 border-red-400 hover:bg-red-200",
  Conventional: "bg-cyan-100 border-cyan-400 hover:bg-cyan-200",
};

const SurveyScreen = ({ onComplete }: SurveyScreenProps) => {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  
  const totalQuestions = Object.values(surveyData).flat().length;
  const answeredQuestions = Object.keys(answers).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const handleAnswer = (category: PersonalityType, questionIndex: number, answer: boolean) => {
    const key = `${category}-${questionIndex}`;
    setAnswers(prev => ({
      ...prev,
      [key]: answer,
    }));
  };

  const calculateResult = () => {
    const scores: Record<PersonalityType, number> = {
      Realistic: 0,
      Investigative: 0,
      Artistic: 0,
      Social: 0,
      Enterprising: 0,
      Conventional: 0,
    };

    Object.entries(answers).forEach(([key, value]) => {
      if (value) {
        const category = key.split("-")[0] as PersonalityType;
        scores[category]++;
      }
    });

    const maxScore = Math.max(...Object.values(scores));
    const winner = (Object.entries(scores).find(([_, score]) => score === maxScore)?.[0] as PersonalityType) || "Realistic";
    
    onComplete(winner);
  };

  const isComplete = answeredQuestions === totalQuestions;

  return (
    <div className="min-h-screen p-4 md:p-8 pt-12 md:pt-16" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6 animate-bounce-in">
        {/* Progress Bar */}
        <Card className="p-6 bg-white/90 backdrop-blur shadow-xl rounded-3xl">
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>تقدمك</span>
              <span>{answeredQuestions} / {totalQuestions}</span>
            </div>
            <div className="h-4 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </Card>

        {/* Questions */}
        <div className="space-y-6">
          {(Object.entries(surveyData) as [PersonalityType, string[]][]).map(([category, questions]) => (
            <Card 
              key={category}
              className={`p-6 ${categoryColors[category]} border-4 rounded-3xl shadow-xl transition-all hover:scale-[1.02]`}
            >
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <span className="text-4xl">{categoryEmojis[category]}</span>
              </h2>
              
              <div className="space-y-4">
                {questions.map((question, index) => {
                  const key = `${category}-${index}`;
                  const answer = answers[key];
                  
                  return (
                    <div key={index} className="bg-white/80 p-4 rounded-2xl shadow-md">
                      <p className="text-lg mb-3 font-medium">{question}</p>
                      <div className="flex gap-3">
                        <Button
                          onClick={() => handleAnswer(category, index, true)}
                          className={`flex-1 rounded-xl text-lg py-6 transition-all ${
                            answer === true
                              ? "bg-green-500 hover:bg-green-600 text-white scale-105 shadow-lg"
                              : "bg-white hover:bg-green-50 text-foreground border-2 border-green-300"
                          }`}
                        >
                          ✓ نعم
                        </Button>
                        <Button
                          onClick={() => handleAnswer(category, index, false)}
                          className={`flex-1 rounded-xl text-lg py-6 transition-all ${
                            answer === false
                              ? "bg-red-500 hover:bg-red-600 text-white scale-105 shadow-lg"
                              : "bg-white hover:bg-red-50 text-foreground border-2 border-red-300"
                          }`}
                        >
                          ✗ لا
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        {/* Submit Button */}
        {isComplete && (
          <Card className="p-6 bg-white/90 backdrop-blur shadow-xl rounded-3xl animate-bounce-in">
            <Button
              onClick={calculateResult}
              size="lg"
              className="w-full text-2xl py-8 rounded-full bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-all duration-300 shadow-xl"
            >
              شاهد نتائجي! 🎉
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SurveyScreen;
