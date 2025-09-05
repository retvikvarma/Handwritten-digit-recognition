import DrawingCanvas from "@/components/DrawingCanvas";
import { Brain, Sparkles } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Brain className="h-12 w-12 text-electric-blue" />
            <Sparkles className="h-8 w-8 text-neon-purple" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-orbitron font-bold text-neon mb-4">
            AI Drawing Board
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Draw on the canvas below and watch our neural network 
            predict what you've drawn in real-time!
          </p>
        </div>

        {/* Instructions */}
        <div className="card-neon p-6 rounded-2xl mb-8 max-w-4xl mx-auto animate-slide-up">
          <h2 className="text-2xl font-semibold text-electric-blue mb-4">How to Use:</h2>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-electric-blue/20 rounded-full flex items-center justify-center mx-auto">
                <span className="text-electric-blue font-bold text-xl">1</span>
              </div>
              <h3 className="font-semibold">Draw</h3>
              <p className="text-sm text-muted-foreground">
                Use your mouse to draw a digit on the black canvas
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-neon-purple/20 rounded-full flex items-center justify-center mx-auto">
                <span className="text-neon-purple font-bold text-xl">2</span>
              </div>
              <h3 className="font-semibold">Predict</h3>
              <p className="text-sm text-muted-foreground">
                Click "Predict Digit" to analyze your drawing
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-electric-orange/20 rounded-full flex items-center justify-center mx-auto">
                <span className="text-electric-orange font-bold text-xl">3</span>
              </div>
              <h3 className="font-semibold">Results</h3>
              <p className="text-sm text-muted-foreground">
                See the AI's prediction and try again!
              </p>
            </div>
          </div>
        </div>

        {/* Drawing Canvas */}
        <div className="animate-slide-up">
          <DrawingCanvas />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;