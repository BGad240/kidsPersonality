import { Button } from "@/components/ui/button";
import welcomeHero from "@/assets/welcome-hero.jpg";

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 pt-12 md:pt-16 animate-bounce-in" dir="rtl">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="relative">
          <img 
            src={welcomeHero} 
            alt="مرحباً" 
            className="w-full max-w-2xl mx-auto rounded-3xl shadow-2xl animate-float"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-wiggle">
          اكتشف شخصيتك! 🌟
        </h1>
        
        <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed">
          خذ هذا الاختبار الممتع لتتعرف على نفسك أكثر!
          أجب على بعض الأسئلة واكتشف ما يجعلك مميزاً! 🎨🔬🌱
        </p>
        
        <div className="space-y-4">
          <p className="text-lg text-muted-foreground">
            ستجيب على 24 سؤالاً ممتعاً
          </p>
          <p className="text-lg text-muted-foreground">
            لا توجد إجابات خاطئة - كن على طبيعتك! 😊
          </p>
        </div>
        
        <Button 
          onClick={onStart}
          size="lg"
          className="text-2xl px-12 py-8 rounded-full bg-gradient-to-r from-primary to-secondary hover:scale-110 transition-all duration-300 shadow-xl hover:shadow-2xl"
        >
          لنبدأ! 🚀
        </Button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
