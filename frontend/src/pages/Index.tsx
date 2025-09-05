import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Zap, Target, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 pb-12">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-fade-in">
            {/* Hero Title with Animation */}
            <div className="mb-8">
              <h1 className="text-[clamp(1.75rem,6vw,3rem)] leading-tight font-orbitron font-bold mb-6 w-[98vw] px-3 mx-auto overflow-visible whitespace-nowrap">
                <span className="animate-typing inline-block overflow-visible whitespace-nowrap">
                  ✍️ Handwritten Digit Recognition
                </span>
              </h1>
            </div>

            {/* Description */}
            <div className="animate-slide-up delay-500 mb-12">
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                This project demonstrates how Artificial Intelligence can recognize handwritten digits
                using deep learning and computer vision. Draw a digit, and watch the AI predict it instantly!
              </p>
            </div>

            {/* CTA Button */}
            <div className="animate-slide-up delay-700 mb-16">
              <Link to="/dashboard">
                <Button size="lg" className="btn-neon-blue text-lg px-8 py-4">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto animate-slide-up delay-1000">
            <div className="card-neon p-8 rounded-2xl text-center">
              <Brain className="h-12 w-12 text-electric-blue mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">Neural Networks</h3>
              <p className="text-muted-foreground">
                Advanced deep learning algorithms trained to recognize handwritten patterns
              </p>
            </div>

            <div className="card-neon p-8 rounded-2xl text-center">
              <Zap className="h-12 w-12 text-electric-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">Real-time Prediction</h3>
              <p className="text-muted-foreground">
                Instant analysis and prediction of your drawings with lightning speed
              </p>
            </div>

            <div className="card-neon p-8 rounded-2xl text-center">
              <Target className="h-12 w-12 text-neon-purple mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">High Accuracy</h3>
              <p className="text-muted-foreground">
                State-of-the-art computer vision for precise digit recognition
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <div className="flex items-center justify-center space-x-2 mb-8">
              <Sparkles className="h-8 w-8 text-electric-blue" />
              <h2 className="text-3xl font-orbitron font-bold text-neon">
                Powered by Modern AI
              </h2>
              <Sparkles className="h-8 w-8 text-neon-purple" />
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Built with cutting-edge machine learning frameworks and optimized for performance, 
              this application showcases the power of artificial intelligence in pattern recognition.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
