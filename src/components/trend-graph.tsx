'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import type { RRDataPoint } from '@/lib/types';

const chartConfig = {
  rr: {
    label: 'RR',
    color: 'hsl(var(--primary))',
  },
};

interface TrendGraphProps {
  data: RRDataPoint[];
}

export default function TrendGraph({ data }: TrendGraphProps) {
  const now = Date.now();

  return (
    <Card>
      <CardHeader>
        <CardTitle>RR Trend (Last 60s)</CardTitle>
        <CardDescription>
          Live respiratory rate trend over the past minute.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <AreaChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="timestamp"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                if (value === 0) return '';
                const secondsAgo = Math.round((now - value) / 1000);
                if (secondsAgo % 15 === 0 && secondsAgo <= 60) {
                    return `-${secondsAgo}s`;
                }
                return '';
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[5, 35]}
              allowDataOverflow={true}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(_, payload) => {
                    const point = payload?.[0]?.payload as RRDataPoint | undefined;
                    if (point) {
                        return new Date(point.timestamp).toLocaleTimeString();
                    }
                    return '';
                  }}
                />
              }
            />
            <defs>
                <linearGradient id="fillRR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                </linearGradient>
            </defs>
            <Area
              dataKey="rr"
              type="monotone"
              fill="url(#fillRR)"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
