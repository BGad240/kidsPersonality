import { useState, useEffect } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import SurveyScreen from "@/components/SurveyScreen";
import ResultScreen from "@/components/ResultScreen";

export type PersonalityType = "Realistic" | "Investigative" | "Artistic" | "Social" | "Enterprising" | "Conventional";

const Index = () => {
  const [screen, setScreen] = useState<"welcome" | "survey" | "result">("welcome");
  const [result, setResult] = useState<PersonalityType | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [screen]);

  const handleStart = () => {
    setScreen("survey");
  };

  const handleComplete = (personalityType: PersonalityType) => {
    setResult(personalityType);
    setScreen("result");
  };

  const handleRestart = () => {
    setResult(null);
    setScreen("welcome");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-rose-50">
      {screen === "welcome" && <WelcomeScreen onStart={handleStart} />}
      {screen === "survey" && <SurveyScreen onComplete={handleComplete} />}
      {screen === "result" && result && (
        <ResultScreen personality={result} onRestart={handleRestart} />
      )}
    </div>
  );
};

export default Index;
