'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Video } from 'lucide-react';

export default function VideoPanel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let animationFrameId: number;

    const setupCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('Camera access is not supported by your browser.');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError('Camera access denied. Please enable camera access in your browser settings.');
        console.error(err);
      }
    };

    const drawOverlay = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === 4) {
        const { videoWidth: vw, videoHeight: vh } = video;
        canvas.width = vw;
        canvas.height = vh;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Face blur simulation
          const faceX = vw * 0.4, faceY = vh * 0.15, faceW = vw * 0.2, faceH = vh * 0.25;
          ctx.filter = 'blur(16px)';
          ctx.fillStyle = '#E6F3FF'; // Use background color for a subtle effect
          ctx.fillRect(faceX, faceY, faceW, faceH);
          ctx.filter = 'none';

          // Chest ROI simulation
          const chestX = vw * 0.3, chestY = vh * 0.45, chestW = vw * 0.4, chestH = vh * 0.4;
          ctx.strokeStyle = 'hsl(var(--primary))';
          ctx.lineWidth = 2;
          ctx.strokeRect(chestX, chestY, chestW, chestH);

          // Add some fake feature points
          ctx.fillStyle = 'hsl(var(--accent))';
          for (let i = 0; i < 5; i++) {
             const x = chestX + Math.random() * chestW;
             const y = chestY + Math.random() * chestH;
             ctx.beginPath();
             ctx.arc(x, y, 2, 0, 2 * Math.PI);
             ctx.fill();
          }
        }
      }
      animationFrameId = requestAnimationFrame(drawOverlay);
    };

    setupCamera();
    
    videoRef.current?.addEventListener('loadeddata', () => {
        drawOverlay();
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg">Live Monitor</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-video bg-muted flex items-center justify-center">
          {error ? (
            <div className="flex flex-col items-center gap-2 text-center text-muted-foreground p-4">
                <Video className="w-12 h-12" />
                <p>{error}</p>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-cover"
              />
              <canvas ref={canvasRef} className="absolute inset-0" />
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
