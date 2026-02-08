'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { getEnsembledRR } from '@/app/actions';
import type { RRDataPoint, RRStatus, VideoStatus } from '@/lib/types';
import VideoPanel from '@/components/video-panel';
import RRCard from '@/components/rr-card';
import TrendGraph from '@/components/trend-graph';
import InsightsPanel from '@/components/insights-panel';
import { useToast } from '@/hooks/use-toast';

const createInitialHistory = (): RRDataPoint[] => {
  const now = Date.now();
  return Array.from({ length: 60 }, (_, i) => ({
    timestamp: now - (59 - i) * 1000,
    rr: 0,
    confidence: 0,
  }));
};

export default function Dashboard() {
  const [rrHistory, setRrHistory] = useState<RRDataPoint[]>(createInitialHistory);
  const [videoStatus, setVideoStatus] = useState<VideoStatus>('ok');
  const { toast } = useToast();
  const lastToastTime = useRef<number>(0);

  useEffect(() => {
    // This effect will simulate 'no_person' and 'low_signal'
    const videoStatusInterval = setInterval(() => {
      // Don't change status if camera is already off
      if (videoStatus === 'no_camera') {
        clearInterval(videoStatusInterval);
        return;
      }

      const statuses: VideoStatus[] = ['ok', 'ok', 'ok', 'ok', 'no_person', 'low_signal'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setVideoStatus(randomStatus);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(videoStatusInterval);
  }, [videoStatus]);


  useEffect(() => {
    const interval = setInterval(async () => {
      if (videoStatus !== 'ok') {
         if (rrHistory[rrHistory.length - 1].rr !== 0) {
            const zeroDataPoint: RRDataPoint = {
              timestamp: Date.now(),
              rr: 0,
              confidence: 0,
            };
            setRrHistory(prev => [...prev.slice(-59), zeroDataPoint]);
        }
        return;
      }
      
      // 1. Simulate inputs for RR estimation
      const opticalFlowRR = 16 + (Math.random() - 0.5) * 8; // Range: 12-20
      const deepLearningRR = opticalFlowRR + (Math.random() - 0.5) * 4;

      try {
        // 2. Call server action to get ensembled RR
        const { finalRR } = await getEnsembledRR({ opticalFlowRR, deepLearningRR });

        const newDataPoint: RRDataPoint = {
          timestamp: Date.now(),
          rr: Math.round(finalRR),
          confidence: 95 + (Math.random() - 0.5) * 10, // Range: 90-100%
        };

        // 3. Update state
        setRrHistory(prev => [...prev.slice(-59), newDataPoint]);

      } catch (error) {
        console.error("Failed to get respiratory rate:", error);
      }
    }, 1500); // Update every 1.5 seconds for a smoother demo

    return () => clearInterval(interval);
  }, [videoStatus, rrHistory]);

  const { currentData, status, insight } = useMemo(() => {
    const currentData = rrHistory[rrHistory.length - 1];

    if (videoStatus === 'no_camera') {
        return {
            currentData: { rr: 0, confidence: 0 },
            status: 'Normal' as RRStatus,
            insight: 'Camera not detected. Please check your connection and browser permissions.',
        };
    }
    if (videoStatus === 'no_person') {
        return {
            currentData: { rr: 0, confidence: 0 },
            status: 'Normal' as RRStatus,
            insight: 'No patient detected. Please ensure the patient is in front of the camera.',
        };
    }
    if (videoStatus === 'low_signal') {
        return {
            currentData: { rr: 0, confidence: 0 },
            status: 'Watch' as RRStatus,
            insight: 'Signal is weak, unable to get a reliable reading. Adjusting sensor.',
        };
    }

    if (!currentData || currentData.rr === 0) {
      return {
        currentData: { rr: 0, confidence: 0 },
        status: 'Normal' as RRStatus,
        insight: 'Initializing sensor data...',
      };
    }

    let status: RRStatus = 'Normal';
    let insight = 'Patient is stable. Respiratory rate is within normal range.';

    if (currentData.rr < 10 || currentData.rr > 30) {
      status = 'Critical';
      insight = 'Critical respiratory rate detected. Immediate attention required.';
    } else if (currentData.rr > 22) {
      status = 'Watch';
      insight = 'Respiratory rate is elevated. Continue monitoring closely.';
    } else if (currentData.rr < 12) {
      status = 'Watch';
      insight = 'Respiratory rate is low. Continue monitoring closely.';
    }
    
    if (rrHistory.length > 1) {
      const prevData = rrHistory[rrHistory.length - 2];
      if (prevData.rr > 0 && (currentData.rr / prevData.rr >= 1.4 || currentData.rr / prevData.rr <= 0.6)) {
        if(status !== 'Critical') status = 'Watch';
        insight = 'Sudden change in respiratory rate detected. Monitor for distress.';
      }
    }

    return { currentData, status, insight };
  }, [rrHistory, videoStatus]);

  useEffect(() => {
    const now = Date.now();
    if (status === 'Critical' && now - lastToastTime.current > 30000) { // Throttle toast to every 30s
      toast({
        variant: "destructive",
        title: "Critical Alert",
        description: `Respiratory rate is ${currentData.rr} bpm.`,
      });
      lastToastTime.current = now;
    }
  }, [status, currentData.rr, toast]);

  return (
    <div className="grid h-full gap-4 p-4 md:gap-8 md:p-6 lg:grid-cols-3">
      <div className="grid auto-rows-max gap-4 md:gap-8 lg:col-span-2">
        <div className="grid gap-4 sm:grid-cols-2 md:gap-8">
          <VideoPanel status={videoStatus} setStatus={setVideoStatus} />
          <RRCard
            rr={currentData.rr}
            confidence={currentData.confidence}
            status={status}
            videoStatus={videoStatus}
          />
        </div>
        <TrendGraph data={rrHistory} />
      </div>
      <div className="grid auto-rows-max gap-4 md:gap-8">
        <InsightsPanel insight={insight} status={status} />
      </div>
    </div>
  );
}
