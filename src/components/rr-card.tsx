import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { RRStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface RRCardProps {
  rr: number;
  confidence: number;
  status: RRStatus;
}

const statusStyles: Record<RRStatus, string> = {
  Normal: 'text-status-normal',
  Watch: 'text-status-watch',
  Critical: 'text-status-critical',
};

export default function RRCard({ rr, confidence, status }: RRCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Respiratory Rate</CardTitle>
        <CardDescription>Real-time estimation</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-2">
        <div className="relative">
          <p className={cn(
            'text-7xl font-bold transition-colors duration-500',
            rr > 0 ? statusStyles[status] : 'text-muted-foreground'
            )}>
            {rr > 0 ? rr : '--'}
          </p>
        </div>
        <p className="text-sm">
          {rr > 0 ? (
            <>
              <span className={cn('font-semibold', statusStyles[status])}>
                {status}
              </span>
              <span className="text-muted-foreground">
                {' '}
                | {confidence.toFixed(0)}% confidence
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">Awaiting data...</span>
          )}
        </p>
        <p className="text-xs text-muted-foreground font-headline">breaths/min</p>
      </CardContent>
    </Card>
  );
}
