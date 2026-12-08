import React from 'react';
import { VisualizationCanvas } from '@/components/VisualizationCanvas';
import { ControlPanel } from '@/components/ControlPanel';
import { MetricsDisplay } from '@/components/MetricsDisplay';
import { PerformanceComparison } from '@/components/PerformanceComparison';
import { AlgorithmSummary } from '@/components/AlgorithmSummary';
import { useSortingVisualization } from '@/hooks/useSortingVisualization';
import { algorithms } from '@/lib/sortingAlgorithms';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  Play, 
  BookOpen, 
  Sparkles,
  GraduationCap
} from 'lucide-react';

const Index = () => {
  const {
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
    data,
    currentStep,
    isRunning,
    comparisons,
    swaps,
    time,
    stepCount,
    totalSteps,
    comparisonResults,
    start,
    stop,
    reset,
    compareAll,
  } = useSortingVisualization();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/60">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold gradient-text">
                Sorting Algorithm Visualizer
              </h1>
              <p className="text-sm text-muted-foreground hidden md:block">
                Animated Visualization and Performance Analysis Using Data Analytics
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground hidden sm:inline">
                Educational Tool
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Control Panel - Sidebar */}
          <div className="lg:col-span-1">
            <ControlPanel
              algorithm={algorithm}
              setAlgorithm={setAlgorithm}
              datasetType={datasetType}
              setDatasetType={setDatasetType}
              datasetSize={datasetSize}
              setDatasetSize={setDatasetSize}
              irisColumn={irisColumn}
              setIrisColumn={setIrisColumn}
              manualInput={manualInput}
              setManualInput={setManualInput}
              speed={speed}
              setSpeed={setSpeed}
              isRunning={isRunning}
              onStart={start}
              onStop={stop}
              onReset={reset}
              onCompareAll={compareAll}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Algorithm Label */}
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-full animate-pulse-glow"
                style={{ background: algorithms[algorithm].color }}
              />
              <h2 className="text-2xl font-bold">{algorithms[algorithm].name}</h2>
              {isRunning && (
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium animate-pulse">
                  Running...
                </span>
              )}
            </div>

            {/* Visualization Canvas */}
            <VisualizationCanvas
              data={data}
              step={currentStep}
              isRunning={isRunning}
              algorithmColor={algorithms[algorithm].color}
            />

            {/* Metrics Display */}
            <MetricsDisplay
              comparisons={comparisons}
              swaps={swaps}
              time={time}
              stepCount={stepCount}
              totalSteps={totalSteps}
              isRunning={isRunning}
            />

            {/* Tabs for Performance & Summary */}
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:w-96">
                <TabsTrigger value="performance" className="gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Performance
                </TabsTrigger>
                <TabsTrigger value="summary" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  Algorithm Guide
                </TabsTrigger>
              </TabsList>

              <TabsContent value="performance" className="mt-6">
                <PerformanceComparison
                  results={comparisonResults}
                  datasetSize={datasetSize}
                  datasetType={datasetType}
                />
              </TabsContent>

              <TabsContent value="summary" className="mt-6">
                <AlgorithmSummary />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Built for educational purposes • Sorting Algorithm Visualization & Performance Analysis
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
