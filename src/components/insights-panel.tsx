import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { RRStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface InsightsPanelProps {
  insight: string;
  status: RRStatus;
}

const statusInfo: Record<RRStatus, { icon: React.ElementType, className: string, title: string }> = {
    Normal: { icon: CheckCircle2, className: 'text-status-normal', title: 'Status: Normal' },
    Watch: { icon: AlertCircle, className: 'text-status-watch', title: 'Status: Watch' },
    Critical: { icon: ShieldAlert, className: 'text-status-critical', title: 'Status: Critical' },
}

export default function InsightsPanel({ insight, status }: InsightsPanelProps) {
  const { icon: Icon, className, title } = statusInfo[status];
  const [statusPrefix, statusText] = title.split(': ');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Clinical Insights</CardTitle>
        <CardDescription>Automated analysis of respiratory data.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-start gap-4 rounded-lg border p-4">
          <Icon className={cn("mt-1 h-5 w-5 flex-shrink-0", className)} />
          <div className="flex-1">
            <p className={cn("font-semibold")}>
              {statusPrefix}: <span className={className}>{statusText}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              {insight}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-lg border p-4">
            <div className="flex-1">
                <p className="font-semibold">Normal Ranges</p>
                <ul className="text-sm text-muted-foreground list-disc pl-5 mt-2 space-y-1">
                    <li>Adults: 12-20 breaths/min</li>
                    <li>Status "Watch": 22+ or &lt;12</li>
                    <li>Status "Critical": 30+ or &lt;10</li>
                </ul>
            </div>
        </div>
        <div className="flex items-start gap-4 rounded-lg border p-4">
            <div className="flex-1">
                <p className="font-semibold">Privacy Notice</p>
                <p className="text-sm text-muted-foreground mt-2">
                    This system operates with full privacy. Faces are blurred in real-time, and no video or images are stored. Only anonymized respiratory rate data is saved.
                </p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
