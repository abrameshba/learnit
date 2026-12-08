import React, { useEffect, useRef, useMemo } from 'react';
import { SortStep } from '@/lib/sortingAlgorithms';

interface VisualizationCanvasProps {
  data: number[];
  step: SortStep | null;
  isRunning: boolean;
  algorithmColor: string;
}

export const VisualizationCanvas: React.FC<VisualizationCanvasProps> = ({
  data,
  step,
  isRunning,
  algorithmColor,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const displayData = useMemo(() => {
    return step?.array || data;
  }, [step, data]);

  const comparing = useMemo(() => new Set(step?.comparing || []), [step]);
  const swapping = useMemo(() => new Set(step?.swapping || []), [step]);
  const sorted = useMemo(() => new Set(step?.sorted || []), [step]);
  const pivot = step?.pivot;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = 20;
    const availableWidth = width - padding * 2;
    // ===== CHART DRAWING ZONE =====
const topReserved = 40;
const bottomReserved = 70;

const chartTop = padding + topReserved;
const chartBottom = height - padding - bottomReserved;
const chartHeight = chartBottom - chartTop;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (displayData.length === 0) {
      ctx.fillStyle = 'hsl(220, 10%, 50%)';
      ctx.font = '16px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No data to display. Configure and run a sort!', width / 2, height / 2);
      return;
    }

    const maxValue = Math.max(...displayData);
    const barWidth = Math.max(1, (availableWidth - displayData.length * 2) / displayData.length);
    const gap = Math.min(2, availableWidth / displayData.length * 0.1);

    displayData.forEach((value, index) => {
      const barHeight = (value/maxValue)*chartHeight;
      const x = padding + index * (barWidth + gap);
      const y = chartBottom-barHeight;

      // Determine bar color
      let fillColor: string;
      let glowColor: string | null = null;

      if (pivot !== undefined && index === pivot) {
        fillColor = 'hsl(280, 75%, 55%)';
        glowColor = 'hsla(280, 75%, 55%, 0.5)';
      } else if (swapping.has(index)) {
        fillColor = 'hsl(340, 85%, 60%)';
        glowColor = 'hsla(340, 85%, 60%, 0.5)';
      } else if (comparing.has(index)) {
        fillColor = 'hsl(45, 95%, 55%)';
        glowColor = 'hsla(45, 95%, 55%, 0.5)';
      } else if (sorted.has(index)) {
        fillColor = 'hsl(160, 75%, 50%)';
      } else {
        fillColor = algorithmColor || 'hsl(230, 70%, 65%)';
      }

      // Draw glow effect
      if (glowColor) {
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      } else {
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
      }

      // Draw bar with rounded top
      ctx.fillStyle = fillColor;
      ctx.beginPath();
      const radius = Math.min(barWidth / 2, 4);
      ctx.moveTo(x, y + barHeight);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.lineTo(x + barWidth - radius, y);
      ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
      ctx.lineTo(x + barWidth, y + barHeight);
      ctx.closePath();
      ctx.fill();

// --- BUBBLE ABOVE BAR ---
if (displayData.length <= 40) {

  const bubbleWidth = Math.max(26, barWidth * 0.85);
  const bubbleHeight = 22;
  const bubbleGap = 8;

  const bubbleX = x + (barWidth - bubbleWidth) / 2;
  const bubbleY = y - bubbleHeight - bubbleGap;

  ctx.fillStyle = fillColor;
  ctx.beginPath();
  ctx.roundRect(bubbleX, bubbleY, bubbleWidth, bubbleHeight, 11);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x + barWidth / 2 - 5, bubbleY + bubbleHeight);
  ctx.lineTo(x + barWidth / 2 + 5, bubbleY + bubbleHeight);
  ctx.lineTo(x + barWidth / 2, bubbleY + bubbleHeight + 6);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.font = 'bold 11px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(value.toString(), x + barWidth / 2, bubbleY + 15);
}

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
    });
  }, [displayData, comparing, swapping, sorted, pivot, algorithmColor]);

  return (
    <div className="visualization-canvas relative">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
      {isRunning && step && (
        <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-border">
          <p className="text-sm font-mono text-muted-foreground truncate">
            {step.message}
          </p>
        </div>
      )}
    </div>
  );
};
