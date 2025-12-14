import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ChevronRight, HelpCircle, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

type Step = {
  question: string;
  options: { label: string; value: string; nextStep?: number; result?: string }[];
};

const steps: Step[] = [
  {
    question: "Does your car currently have wired CarPlay or Android Auto?",
    options: [
      { label: "Yes, Wired CarPlay", value: "carplay", nextStep: 1 },
      { label: "Yes, Wired Android Auto", value: "android_auto", nextStep: 1 },
      { label: "No, neither", value: "none", result: "incompatible" },
    ],
  },
  {
    question: "What year was your car manufactured?",
    options: [
      { label: "2016 or newer", value: "new", nextStep: 2 },
      { label: "Before 2016", value: "old", result: "check_manual" },
    ],
  },
  {
    question: "Do you want to watch Netflix/YouTube on your car screen?",
    options: [
      { label: "Yes, I want video streaming", value: "streaming", result: "ai_box" },
      { label: "No, just maps & music", value: "basic", result: "adapter" },
    ],
  },
];

export function CompatibilityChecker() {
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOptionClick = (option: any) => {
    if (option.result) {
      setResult(option.result);
    } else if (option.nextStep !== undefined) {
      setCurrentStep(option.nextStep);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setResult(null);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button 
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-[0_0_20px_rgba(6,182,212,0.6)] hover:scale-110 transition-transform animate-bounce"
        >
          <HelpCircle className="h-8 w-8" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <Card className="w-full max-w-md cyber-card bg-slate-900/90 border-primary/30">
        <CardHeader className="relative">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-4 top-4 text-muted-foreground hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
          <CardTitle className="text-2xl font-display text-white text-center">
            {result ? "Your Perfect Match" : "Find Your Adapter"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {result ? (
            <div className="text-center space-y-6">
              {result === "incompatible" && (
                <div className="space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-destructive/20 flex items-center justify-center">
                    <X className="h-8 w-8 text-destructive" />
                  </div>
                  <p className="text-lg text-white">Sorry, your car needs factory wired CarPlay/Android Auto for our adapters to work.</p>
                  <Button onClick={() => setIsOpen(false)} variant="outline" className="w-full">Close</Button>
                </div>
              )}
              {result === "check_manual" && (
                <div className="space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <HelpCircle className="h-8 w-8 text-amber-500" />
                  </div>
                  <p className="text-lg text-white">Most cars before 2016 don't have factory CarPlay. Please double-check your manual.</p>
                  <Button onClick={resetQuiz} variant="outline" className="w-full">Try Again</Button>
                </div>
              )}
              {result === "ai_box" && (
                <div className="space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Check className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary">We Recommend: AI Box</h3>
                  <p className="text-muted-foreground">Perfect for streaming Netflix, YouTube, and using any Android app.</p>
                  <Link href="/product/prod_006">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">
                      View Netflix Adapter <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )}
              {result === "adapter" && (
                <div className="space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">We Recommend: Pro Adapter</h3>
                  <p className="text-muted-foreground">The fastest, most reliable way to go wireless for maps and music.</p>
                  <Link href="/product/prod_004">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Pro Adapter <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>Step {currentStep + 1} of {steps.length}</span>
                <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300" 
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
              </div>
              
              <h3 className="text-xl font-medium text-white">{steps[currentStep].question}</h3>
              
              <div className="grid gap-3">
                {steps[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(option)}
                    className="w-full p-4 text-left rounded-lg border border-white/10 bg-white/5 hover:bg-primary/20 hover:border-primary/50 transition-all text-white font-medium flex items-center justify-between group"
                  >
                    {option.label}
                    <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
        {result && result !== "incompatible" && result !== "check_manual" && (
          <CardFooter>
            <Button onClick={resetQuiz} variant="ghost" size="sm" className="w-full text-muted-foreground">
              Start Over
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
