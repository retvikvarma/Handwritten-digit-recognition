import { Brain, Code, Database, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl lg:text-5xl font-orbitron font-bold text-neon mb-6">
            About Neural Sketch AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the technology and innovation behind our handwritten digit recognition system
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Project Overview */}
          <div className="card-neon p-8 rounded-2xl mb-8 animate-slide-up">
            <h2 className="text-2xl font-semibold text-electric-blue mb-4">Project Overview</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Neural Sketch AI is an advanced machine learning application that demonstrates the power 
              of artificial intelligence in pattern recognition. Using deep learning algorithms, our system 
              can accurately identify handwritten digits from 0 to 9 in real-time.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              This project serves as both an educational tool and a practical demonstration of how 
              modern AI can be applied to solve real-world problems in computer vision and pattern recognition.
            </p>
          </div>

          {/* Technology Stack */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="card-neon p-6 rounded-2xl animate-slide-up">
              <Brain className="h-10 w-10 text-electric-blue mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">Machine Learning</h3>
              <p className="text-muted-foreground">
                Built on convolutional neural networks (CNNs) optimized for image recognition 
                and pattern detection in handwritten data.
              </p>
            </div>

            <div className="card-neon p-6 rounded-2xl animate-slide-up">
              <Code className="h-10 w-10 text-electric-orange mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">Modern Frontend</h3>
              <p className="text-muted-foreground">
                Developed with React, TypeScript, and Tailwind CSS for a responsive 
                and interactive user experience.
              </p>
            </div>

            <div className="card-neon p-6 rounded-2xl animate-slide-up">
              <Database className="h-10 w-10 text-neon-purple mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">Data Processing</h3>
              <p className="text-muted-foreground">
                Real-time image processing and data normalization for optimal 
                model performance and accuracy.
              </p>
            </div>

            <div className="card-neon p-6 rounded-2xl animate-slide-up">
              <Zap className="h-10 w-10 text-electric-blue mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-neon">Performance</h3>
              <p className="text-muted-foreground">
                Optimized for speed and accuracy with sub-second prediction times 
                and high precision results.
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="card-neon p-8 rounded-2xl animate-slide-up">
            <h2 className="text-2xl font-semibold text-electric-blue mb-6">Key Features</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-electric-blue/20 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-electric-blue rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Interactive Drawing Canvas</h4>
                  <p className="text-muted-foreground">Intuitive drawing interface for digit input</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-electric-orange/20 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-electric-orange rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Real-time Prediction</h4>
                  <p className="text-muted-foreground">Instant AI analysis and digit recognition</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-neon-purple/20 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-neon-purple rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Modern UI/UX</h4>
                  <p className="text-muted-foreground">Clean, responsive design with smooth animations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;