import React from 'react';
import { AlgorithmName, algorithms, algorithmInfo } from '@/lib/sortingAlgorithms';
import { 
  BookOpen, 
  Clock, 
  HardDrive, 
  CheckCircle2, 
  XCircle,
  Info
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const AlgorithmSummary: React.FC = () => {
  const algorithmNames = Object.keys(algorithms) as AlgorithmName[];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <BookOpen className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Algorithm Reference Guide</h2>
          <p className="text-muted-foreground">Educational notes for each sorting algorithm</p>
        </div>
      </div>

      <Accordion type="multiple" className="space-y-4">
        {algorithmNames.map((name) => {
          const algo = algorithms[name];
          const info = algorithmInfo[name];

          return (
            <AccordionItem
              key={name}
              value={name}
              className="algo-card border-none"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: algo.color }}
                  />
                  <span className="text-lg font-semibold">{algo.name}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="space-y-6">
                  {/* Working Principle */}
                  <div className="flex gap-3">
                    <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium mb-1">How It Works</h4>
                      <p className="text-muted-foreground">{info.principle}</p>
                    </div>
                  </div>

                  {/* Complexity */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-3">
                      <Clock className="w-5 h-5 text-algo-bubble shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium mb-2">Time Complexity</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Best Case:</span>
                            <span className="font-mono">{info.bestTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Average:</span>
                            <span className="font-mono">{info.avgTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Worst Case:</span>
                            <span className="font-mono">{info.worstTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <HardDrive className="w-5 h-5 text-algo-merge shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium mb-2">Space Complexity</h4>
                        <p className="font-mono">{info.space}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {info.space === 'O(1)' && 'In-place sorting (uses constant extra memory)'}
                          {info.space === 'O(n)' && 'Requires additional array for merging'}
                          {info.space === 'O(log n)' && 'Recursive call stack depth'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* When to Use */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-algo-merge shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium mb-1">Best For</h4>
                        <p className="text-sm text-muted-foreground">{info.bestFor}</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium mb-1">Not Suitable For</h4>
                        <p className="text-sm text-muted-foreground">{info.notSuitableFor}</p>
                      </div>
                    </div>
                  </div>

                  {/* Visual Tag */}
                  <div
                    className="w-full h-1 rounded-full"
                    style={{ background: algo.gradient }}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {/* Quick Reference Card */}
      <div className="algo-card bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <h3 className="font-bold mb-4">Quick Selection Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p><strong>Small dataset (&lt;50 elements):</strong></p>
            <p className="text-muted-foreground">Any algorithm works well. Insertion Sort is often fastest.</p>
          </div>
          <div className="space-y-2">
            <p><strong>Large dataset (&gt;1000 elements):</strong></p>
            <p className="text-muted-foreground">Use Merge Sort or Quick Sort for O(n log n) performance.</p>
          </div>
          <div className="space-y-2">
            <p><strong>Nearly sorted data:</strong></p>
            <p className="text-muted-foreground">Insertion Sort or Bubble Sort achieve O(n) best case.</p>
          </div>
          <div className="space-y-2">
            <p><strong>Memory constrained:</strong></p>
            <p className="text-muted-foreground">Quick Sort (in-place) or Insertion/Selection Sort.</p>
          </div>
          <div className="space-y-2">
            <p><strong>Stable sort required:</strong></p>
            <p className="text-muted-foreground">Merge Sort or Insertion Sort maintain element order.</p>
          </div>
          <div className="space-y-2">
            <p><strong>Worst-case guarantee needed:</strong></p>
            <p className="text-muted-foreground">Merge Sort guarantees O(n log n) in all cases.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
