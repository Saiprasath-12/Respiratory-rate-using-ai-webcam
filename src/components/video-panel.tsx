'use client';

import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VideoOff, UserX, SignalLow } from 'lucide-react';
import type { VideoStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface VideoPanelProps {
  status: VideoStatus;
  setStatus: (status: VideoStatus) => void;
}

export default function VideoPanel({ status, setStatus }: VideoPanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Setup camera only once
  useEffect(() => {
    let isMounted = true;
    const setupCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        if (isMounted) setStatus('no_camera');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (isMounted && videoRef.current) {
          videoRef.current.srcObject = stream;
          setStatus('ok');
        }
      } catch (err) {
        if (isMounted) setStatus('no_camera');
        console.error('Camera access error:', err);
      }
    };
    setupCamera();

    return () => {
      isMounted = false;
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [setStatus]);

  // Draw overlay effect
  useEffect(() => {
    let animationFrameId: number;
    const drawOverlay = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState >= video.HAVE_CURRENT_DATA) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const { videoWidth: vw, videoHeight: vh } = video;
        if (canvas.width !== vw) canvas.width = vw;
        if (canvas.height !== vh) canvas.height = vh;

        ctx.clearRect(0, 0, vw, vh);

        if (status === 'ok') {
          // Chest ROI simulation
          const chestX = vw * 0.3,
            chestY = vh * 0.45,
            chestW = vw * 0.4,
            chestH = vh * 0.4;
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

    animationFrameId = requestAnimationFrame(drawOverlay);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [status]);

  const messageMap: Partial<
    Record<VideoStatus, { icon: React.ElementType; message: string }>
  > = {
    no_camera: { icon: VideoOff, message: 'No camera available.' },
    no_person: { icon: UserX, message: 'Searching for patient...' },
    low_signal: { icon: SignalLow, message: 'Weak signal...' },
  };

  const overlay = status !== 'ok' && messageMap[status] ? messageMap[status] : null;

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg">Live Monitor</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative flex aspect-video items-center justify-center bg-muted">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="h-full w-full object-cover"
          />
          <canvas ref={canvasRef} className="absolute inset-0" />
          {overlay && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/80 p-4 text-center backdrop-blur-sm">
              <overlay.icon className="h-10 w-10 text-muted-foreground" />
              <p className="font-medium text-muted-foreground">
                {overlay.message}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
