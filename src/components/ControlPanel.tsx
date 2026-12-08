import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Play, Square, RotateCcw, Zap } from 'lucide-react';
import { AlgorithmName, algorithms } from '@/lib/sortingAlgorithms';
import { DatasetType, IrisColumn, irisColumnLabels } from '@/lib/datasets';

interface ControlPanelProps {
  algorithm: AlgorithmName;
  setAlgorithm: (algo: AlgorithmName) => void;
  datasetType: DatasetType;
  setDatasetType: (type: DatasetType) => void;
  datasetSize: number;
  setDatasetSize: (size: number) => void;
  irisColumn: IrisColumn;
  setIrisColumn: (col: IrisColumn) => void;
  manualInput: string;
  setManualInput: (input: string) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  isRunning: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onCompareAll: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  algorithm,
  setAlgorithm,
  datasetType,
  setDatasetType,
  datasetSize,
  setDatasetSize,
  irisColumn,
  setIrisColumn,
  manualInput,
  setManualInput,
  speed,
  setSpeed,
  isRunning,
  onStart,
  onStop,
  onReset,
  onCompareAll,
}) => {
  return (
    <div className="algo-card space-y-6">
      <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
        <Zap className="w-5 h-5 text-primary" />
        Control Panel
      </h2>

      {/* Algorithm Selection */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Sorting Algorithm</Label>
        <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as AlgorithmName)}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(algorithms).map(([key, { name, color }]) => (
              <SelectItem key={key} value={key}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                  {name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Dataset Type */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Dataset Type</Label>
        <Select value={datasetType} onValueChange={(v) => setDatasetType(v as DatasetType)}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="random">Random</SelectItem>
            <SelectItem value="sorted">Already Sorted</SelectItem>
            <SelectItem value="reverse">Reverse Sorted</SelectItem>
            <SelectItem value="iris">Iris Dataset</SelectItem>
            <SelectItem value="manual">Manual Input</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Dataset Size (for non-manual) */}
      {datasetType !== 'manual' && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-medium">Dataset Size</Label>
            <span className="text-sm font-mono text-muted-foreground">{datasetSize}</span>
          </div>
          <Slider
            value={[datasetSize]}
            onValueChange={(v) => setDatasetSize(v[0])}
            min={10}
            max={200}
            step={10}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">
            Smaller sizes recommended for slower animations (10-50)
          </p>
        </div>
      )}

      {/* Iris Column Selection */}
      {datasetType === 'iris' && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Iris Column</Label>
          <Select value={irisColumn} onValueChange={(v) => setIrisColumn(v as IrisColumn)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(irisColumnLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Manual Input */}
      {datasetType === 'manual' && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Enter Numbers (1-100)</Label>
          <Textarea
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder="e.g., 42, 17, 89, 3, 56, 28"
            className="min-h-[80px] font-mono"
          />
          <p className="text-xs text-muted-foreground">
            Separate numbers with commas or spaces
          </p>
        </div>
      )}

      {/* Animation Speed */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label className="text-sm font-medium">Animation Speed</Label>
          <span className="text-sm font-mono text-muted-foreground">
            {speed < 200 ? 'Very Slow' : speed < 400 ? 'Slow' : speed < 600 ? 'Medium' : 'Fast'}
          </span>
        </div>
        <Slider
          value={[speed]}
          onValueChange={(v) => setSpeed(v[0])}
          min={50}
          max={800}
          step={50}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground">
          Lower = slower animations (better for learning)
        </p>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {!isRunning ? (
          <Button onClick={onStart} className="col-span-2 gap-2">
            <Play className="w-4 h-4" />
            Start Visualization
          </Button>
        ) : (
          <Button onClick={onStop} variant="destructive" className="col-span-2 gap-2">
            <Square className="w-4 h-4" />
            Stop
          </Button>
        )}
        <Button onClick={onReset} variant="outline" className="gap-2" disabled={isRunning}>
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
        <Button onClick={onCompareAll} variant="secondary" className="gap-2" disabled={isRunning}>
          <Zap className="w-4 h-4" />
          Compare All
        </Button>
      </div>
    </div>
  );
};
