import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { AlgorithmName, algorithms } from '@/lib/sortingAlgorithms';
import { BarChart3, Trophy, Lightbulb } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export interface AlgorithmMetrics {
  time: number;
  comparisons: number;
  swaps: number;
}

interface PerformanceComparisonProps {
  results: Record<AlgorithmName, AlgorithmMetrics | null>;
  datasetSize: number;
  datasetType: string;
}

export const PerformanceComparison: React.FC<PerformanceComparisonProps> = ({
  results,
  datasetSize,
  datasetType,
}) => {
  const algorithmNames = Object.keys(algorithms) as AlgorithmName[];
  const colors = algorithmNames.map((name) => algorithms[name].color);
  const labels = algorithmNames.map((name) => algorithms[name].name);

  const hasData = Object.values(results).some((r) => r !== null);

  if (!hasData) {
    return (
      <div className="algo-card text-center py-12">
        <BarChart3 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Comparison Data Yet</h3>
        <p className="text-muted-foreground">
          Click "Compare All" to run all algorithms and see performance comparison
        </p>
      </div>
    );
  }

  // Find best algorithm
  const validResults = Object.entries(results).filter(([_, r]) => r !== null) as [AlgorithmName, AlgorithmMetrics][];
  const bestByTime = validResults.reduce((best, [name, metrics]) => 
    metrics.time < (results[best]?.time || Infinity) ? name : best
  , validResults[0][0]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const timeData = {
    labels,
    datasets: [
      {
        data: algorithmNames.map((name) => results[name]?.time || 0),
        backgroundColor: colors.map(c => c.replace(')', ', 0.7)')),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const comparisonsData = {
    labels,
    datasets: [
      {
        data: algorithmNames.map((name) => results[name]?.comparisons || 0),
        backgroundColor: colors.map(c => c.replace(')', ', 0.7)')),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const swapsData = {
    labels,
    datasets: [
      {
        data: algorithmNames.map((name) => results[name]?.swaps || 0),
        backgroundColor: colors.map(c => c.replace(')', ', 0.7)')),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const getBestExplanation = () => {
    const algo = algorithms[bestByTime].name;
    const time = results[bestByTime]?.time.toFixed(2);
    
    const explanations: Record<string, string> = {
      bubble: 'Bubble Sort performed best, likely due to the data being nearly sorted.',
      selection: 'Selection Sort performed best, though this is unusual for larger datasets.',
      insertion: 'Insertion Sort excelled, indicating the data was nearly sorted.',
      merge: 'Merge Sort consistently performs well with its O(n log n) guarantee.',
      quick: 'Quick Sort\'s efficient partitioning made it the fastest choice.',
    };

    return `${algo} was the fastest (${time}ms). ${explanations[bestByTime]}`;
  };

  return (
    <div className="space-y-6">
      {/* Best Algorithm Banner */}
      <div className="algo-card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Trophy className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg flex items-center gap-2">
              Best Algorithm: {algorithms[bestByTime].name}
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: algorithms[bestByTime].color }}
              />
            </h3>
            <p className="text-muted-foreground mt-1">
              For {datasetType} dataset with {datasetSize} elements
            </p>
            <div className="mt-3 flex items-start gap-2 text-sm">
              <Lightbulb className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <p>{getBestExplanation()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="algo-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Execution Time (ms)
          </h3>
          <div className="h-64">
            <Bar data={timeData} options={chartOptions} />
          </div>
        </div>

        <div className="algo-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-algo-bubble" />
            Comparisons
          </h3>
          <div className="h-64">
            <Bar data={comparisonsData} options={chartOptions} />
          </div>
        </div>

        <div className="algo-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-algo-quick" />
            Swaps / Moves
          </h3>
          <div className="h-64">
            <Bar data={swapsData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="algo-card overflow-x-auto">
        <h3 className="font-semibold mb-4">Detailed Results</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">Algorithm</th>
              <th className="text-right py-3 px-4">Time (ms)</th>
              <th className="text-right py-3 px-4">Comparisons</th>
              <th className="text-right py-3 px-4">Swaps</th>
              <th className="text-right py-3 px-4">Space</th>
            </tr>
          </thead>
          <tbody>
            {algorithmNames.map((name) => {
              const r = results[name];
              const isBest = name === bestByTime;
              const spaceComplexity = name === 'merge' ? 'O(n)' : name === 'quick' ? 'O(log n)' : 'O(1)';
              
              return (
                <tr
                  key={name}
                  className={`border-b border-border/50 ${isBest ? 'bg-primary/5' : ''}`}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ background: algorithms[name].color }}
                      />
                      {algorithms[name].name}
                      {isBest && (
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          Fastest
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 font-mono">
                    {r?.time.toFixed(2) || '-'}
                  </td>
                  <td className="text-right py-3 px-4 font-mono">
                    {r?.comparisons.toLocaleString() || '-'}
                  </td>
                  <td className="text-right py-3 px-4 font-mono">
                    {r?.swaps.toLocaleString() || '-'}
                  </td>
                  <td className="text-right py-3 px-4 font-mono text-muted-foreground">
                    {spaceComplexity}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
