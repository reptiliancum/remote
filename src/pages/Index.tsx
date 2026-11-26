import { MapPin, Calendar, Users, Search, TrendingUp, Zap, Star, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AuthModal } from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const features = [
    {
      icon: Search,
      title: "Discover Hidden Gems",
      description: "Find venues and spots worth going out for"
    },
    {
      icon: Calendar,
      title: "Tonight's Events",
      description: "Real-time updates on the hottest parties and events happening now"
    },
    {
      icon: Users,
      title: "Crowd Insights",
      description: "Know before you go - check venue capacity and crowd vibes"
    },
    {
      icon: Star,
      title: "Curated Reviews",
      description: "Authentic ratings from real nightlife enthusiasts"
    }
  ];

  const steps = [
    { number: "01", title: "Look Around", description: "Search venues and see what's on tonight" },
    { number: "02", title: "Save Favorites", description: "Keep the spots and events you want to come back to" },
    { number: "03", title: "Head Out", description: "Check the details and reviews, then go" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, hsl(var(--primary-glow) / 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 80% 70%, hsl(var(--accent-glow) / 0.15) 0%, transparent 50%)`
        }} />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-40">
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl animate-pulse" />
                <img 
                  src="/favicon.ico" 
                  alt="PartyTap" 
                  className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-contain drop-shadow-[0_0_20px_hsl(var(--primary)/0.4)] animate-float"
                />
              </div>
            </div>
            
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              <MapPin className="w-3 h-3 mr-1" />
              Venues & Events
            </Badge>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight">
              Discover the Night
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-primary animate-shimmer">
                Around You
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Find venues, events, and reviews for your night out.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              {user ? (
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow hover-lift text-lg px-8 py-6"
                  onClick={() => navigate('/search')}
                >
                  Explore Venues
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              ) : (
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow hover-lift text-lg px-8 py-6"
                  onClick={() => setShowAuthModal(true)}
                >
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              )}
              <Button 
                size="lg" 
                variant="outline" 
                className="border-border hover:border-primary text-lg px-8 py-6"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>100% Free to Start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Instant Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-secondary/10 text-secondary border-secondary/20">
            <Zap className="w-3 h-3 mr-1" />
            Features
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful tools to help you discover and experience the best nightlife
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 lg:p-8 space-y-4 bg-gradient-card border-primary/10 shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-accent/10 text-accent border-accent/20">
              <TrendingUp className="w-3 h-3 mr-1" />
              Simple Process
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              How PartyTap Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get from curiosity to your perfect night out in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center space-y-4">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
                <div className="relative w-24 h-24 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                  <span className="text-3xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-accent opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <Card className="p-12 lg:p-16 text-center space-y-8 border-primary/20 bg-gradient-card shadow-elevated">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
                Ready to Transform Your Nightlife?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Browse venues and events, save the ones you like, and head out.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              {user ? (
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow text-lg px-8 py-6"
                  onClick={() => navigate('/search')}
                >
                  Browse Venues
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              ) : (
                <>
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow text-lg px-8 py-6"
                    onClick={() => setShowAuthModal(true)}
                  >
                    Sign Up Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-border hover:border-primary text-lg px-8 py-6"
                    onClick={() => setShowAuthModal(true)}
                  >
                    Sign In
                  </Button>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-bold text-lg text-foreground">PartyTap</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 PartyTap. Discover your perfect night.
            </p>
          </div>
        </div>
      </div>
      
      <AuthModal 
        open={showAuthModal} 
        onOpenChange={setShowAuthModal}
      />
    </div>
  );
};

export default Index;
