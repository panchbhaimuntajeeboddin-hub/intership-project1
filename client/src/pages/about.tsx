import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, MessageSquare, Zap, Users, Target, Award } from "lucide-react";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16" data-testid="about-hero">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About InternMatch
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're revolutionizing how students find internships through the power of artificial intelligence and personalized recommendations.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20" data-testid="mission-section">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Every student deserves the opportunity to find an internship that aligns with their skills, interests, and career goals. We believe that technology can bridge the gap between talented students and amazing opportunities.
            </p>
            <p className="text-lg text-muted-foreground">
              Through AI-powered matching and comprehensive career guidance, we're making internship discovery more personalized, efficient, and successful than ever before.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 text-center">
              <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-12 h-12 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Building Connections</h3>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20" data-testid="features-grid">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Smart Matching</h3>
            <p className="text-muted-foreground">
              Advanced AI algorithms that understand your unique profile and preferences
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Career Guidance</h3>
            <p className="text-muted-foreground">
              Comprehensive resources and AI-powered advice to help you succeed
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Get personalized recommendations in seconds, not hours
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20" data-testid="values-section">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-3">Student-Focused</h3>
                <p className="text-muted-foreground">
                  Every decision we make prioritizes the student experience and success
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Lightbulb className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-3">Innovation</h3>
                <p className="text-muted-foreground">
                  We continuously push the boundaries of what's possible with AI and technology
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-3">Excellence</h3>
                <p className="text-muted-foreground">
                  We strive for excellence in every aspect of our platform and service
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-3">Inclusivity</h3>
                <p className="text-muted-foreground">
                  We believe every student deserves equal access to great opportunities
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <MessageSquare className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-3">Transparency</h3>
                <p className="text-muted-foreground">
                  We operate with complete transparency in our algorithms and processes
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-card-foreground mb-3">Impact</h3>
                <p className="text-muted-foreground">
                  We measure our success by the positive impact we have on students' careers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center" data-testid="team-section">
          <h2 className="text-3xl font-bold text-foreground mb-12">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-foreground">AS</span>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-1">Alex Smith</h3>
                <p className="text-muted-foreground mb-3">CEO & Co-founder</p>
                <p className="text-sm text-muted-foreground">
                  Former McKinsey consultant with a passion for connecting students with opportunities.
                </p>
              </CardContent>
            </Card>

            {/* Team Member 2 */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-secondary-foreground">MJ</span>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-1">Maria Johnson</h3>
                <p className="text-muted-foreground mb-3">CTO & Co-founder</p>
                <p className="text-sm text-muted-foreground">
                  AI/ML expert from Google with 8+ years building recommendation systems.
                </p>
              </CardContent>
            </Card>

            {/* Team Member 3 */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-accent-foreground">DL</span>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-1">David Lee</h3>
                <p className="text-muted-foreground mb-3">Head of Product</p>
                <p className="text-sm text-muted-foreground">
                  Product strategist focused on creating intuitive student experiences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-20 text-center" data-testid="contact-section">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-6">
              Have questions about InternMatch? We'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <p className="text-sm text-muted-foreground">
                Email us at: <a href="mailto:hello@internmatch.com" className="text-primary hover:underline">hello@internmatch.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
