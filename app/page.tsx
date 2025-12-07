'use client';

import Footer from '@/components/ui/footer';
import Header from '@/components/ui/header';
import { Visualizer, CodeView, ControlPanel } from '@/components/visualizer';
import { useSortingVisualizer } from '@/hooks/useSortingVisualizer';

export default function Home() {
  const {
    array,
    status,
    selectedAlgorithm,
    algorithmInfo,
    currentLine,
    description,
    arraySize,
    speed,
    start,
    pause,
    resume,
    reset,
    setAlgorithm,
    setArraySize,
    setSpeed,
  } = useSortingVisualizer();

  return (
    <main className="min-h-screen bg-[#0a0a0a] matrix-bg p-4 md:p-8">
      <Header />

      <div className="space-y-6">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 xl:col-span-3">
            <ControlPanel
              status={status}
              selectedAlgorithm={selectedAlgorithm}
              arraySize={arraySize}
              speed={speed}
              onStart={start}
              onPause={pause}
              onResume={resume}
              onReset={reset}
              onAlgorithmChange={setAlgorithm}
              onArraySizeChange={setArraySize}
              onSpeedChange={setSpeed}
            />
          </aside>

          <section className="lg:col-span-8 xl:col-span-9 min-h-[400px]">
            <Visualizer array={array} description={description} />
          </section>
        </div>

        <section>
          <CodeView
            algorithmInfo={algorithmInfo}
            currentLine={currentLine}
          />
        </section>
      </div>

      <Footer />
    </main>
  );
}
