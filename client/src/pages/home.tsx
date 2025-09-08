import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Lightbulb, MessageSquare, BarChart3 } from "lucide-react";
import { useState } from "react";
import { AuthModal } from "@/components/auth-modal";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

export default function Home() {
  const { t } = useTranslation();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setLocation('/dashboard');
    } else {
      setAuthMode('signup');
      setIsAuthModalOpen(true);
    }
  };

  const handleLearnMore = () => {
    setLocation('/about');
  };

  return (
    <>
      <div className="min-h-screen pt-16">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 gradient-bg"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          
          {/* Floating geometric shapes */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
          <div 
            className="absolute top-40 right-20 w-16 h-16 bg-white/5 rounded-lg animate-float" 
            style={{ animationDelay: '1s' }}
          ></div>
          <div 
            className="absolute bottom-32 left-20 w-12 h-12 bg-white/15 rounded-full animate-float" 
            style={{ animationDelay: '2s' }}
          ></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fadeIn">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                {t("home.hero.title")}
                <span className="block text-white drop-shadow-lg" style={{ 
                  background: 'linear-gradient(135deg, #fbbf24, #f97316)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 0 20px rgba(251, 191, 36, 0.5)',
                  fontFamily: 'Inter, "Noto Sans Devanagari", sans-serif'
                }}>
                  {t("home.hero.subtitle")}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
                {t("home.hero.description")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handleGetStarted}
                  className="px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 transform hover:scale-105 transition-all duration-200 shadow-lg"
                  data-testid="button-get-started"
                >
                  {t("home.hero.getStarted")}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleLearnMore}
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-all duration-200"
                  data-testid="button-learn-more"
                >
                  {t("home.hero.learnMore")}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t("features.title")}
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t("features.subtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1: AI Recommendations */}
              <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="feature-card-ai">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
                    <Lightbulb className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">
                    {t("features.ai.title")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("features.ai.description")}
                  </p>
                </CardContent>
              </Card>

              {/* Feature 2: Career Guidance */}
              <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="feature-card-guidance">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6">
                    <MessageSquare className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">
                    {t("features.guidance.title")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("features.guidance.description")}
                  </p>
                </CardContent>
              </Card>

              {/* Feature 3: Smart Dashboard */}
              <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="feature-card-dashboard">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                    <BarChart3 className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">
                    {t("features.dashboard.title")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("features.dashboard.description")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t("howItWorks.title")}
              </h2>
              <p className="text-xl text-muted-foreground">
                {t("howItWorks.subtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="text-center" data-testid="step-1">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary-foreground">1</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {t("howItWorks.step1.title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("howItWorks.step1.description")}
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center" data-testid="step-2">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-secondary-foreground">2</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {t("howItWorks.step2.title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("howItWorks.step2.description")}
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center" data-testid="step-3">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-accent-foreground">3</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {t("howItWorks.step3.title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("howItWorks.step3.description")}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  );
}
