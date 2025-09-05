import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE = (import.meta as any).env?.VITE_API_URL || "http://localhost:5000";

const DrawingCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<string | number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = 400;
    canvas.height = 400;

    // Set drawing styles
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 24; // slightly thicker for better downsampling
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.beginPath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setPrediction(null);

    toast({
      title: "Canvas Cleared",
      description: "Ready for a new digit!",
    });
  };

  const predictDigit = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsLoading(true);
    try {
      const dataUrl = canvas.toDataURL("image/png");
      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl, multi: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");

      const display = typeof data.sequence === "string" && data.sequence.length > 0
        ? data.sequence
        : data.prediction;
      setPrediction(display);
      toast({
        title: "Prediction Complete!",
        description: `AI Prediction: ${display}`,
        duration: 2500,
      });
    } catch (err: any) {
      toast({ title: "Prediction failed", description: String(err), variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* Canvas */}
      <div className="card-neon p-4 rounded-2xl">
        <canvas
          ref={canvasRef}
          className="drawing-canvas cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-4">
        <Button
          onClick={clearCanvas}
          variant="outline"
          size="lg"
          className="btn-neon-orange border-electric-orange/50 hover:border-electric-orange"
        >
          <Trash2 className="mr-2 h-5 w-5" />
          Clear Canvas
        </Button>

        <Button
          onClick={predictDigit}
          disabled={isLoading}
          size="lg"
          className="btn-neon-blue"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Zap className="mr-2 h-5 w-5" />
              Predict
            </>
          )}
        </Button>
      </div>

      {/* Prediction Result */}
      {prediction !== null && (
        <div className="text-center animate-fade-in">
          <div className="text-6xl font-bold text-neon animate-glow-pulse mb-4">
            {prediction}
          </div>
          <p className="text-lg text-muted-foreground">
            AI Prediction: <span className="text-electric-blue font-semibold">{prediction}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default DrawingCanvas;