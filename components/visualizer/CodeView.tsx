'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { CodeLine, AlgorithmInfo } from '@/lib/algorithms/types';
import { Badge } from '@/components/ui/badge';

interface CodeViewProps {
  algorithmInfo: AlgorithmInfo;
  currentLine: number;
}

interface CodeLineComponentProps {
  line: CodeLine;
  isActive: boolean;
}

const CodeLineComponent = memo(function CodeLineComponent({
  line,
  isActive,
}: CodeLineComponentProps) {
  return (
    <div
      className={cn(
        'flex items-center px-2 py-1 font-mono text-sm transition-all duration-150 rounded',
        isActive
          ? 'bg-[#00ff41]/15 text-[#00ff41] border-l-2 border-[#00ff41]'
          : 'text-[#888] hover:bg-[#1a1a1a]'
      )}
    >
      {/* Line number */}
      <span
        className={cn(
          'w-8 text-right mr-4 select-none',
          isActive ? 'text-[#00ff41]' : 'text-[#444]'
        )}
      >
        {line.lineNumber}
      </span>

      {/* Active indicator */}
      <span className="w-4 mr-2">
        {isActive && (
          <span className="inline-block w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
        )}
      </span>

      {/* Code content with indentation */}
      <span
        style={{ paddingLeft: `${line.indent * 1.5}rem` }}
        className={cn(
          'flex-1 whitespace-pre',
          isActive && 'text-glow font-medium'
        )}
      >
        {line.content}
      </span>
    </div>
  );
});

function CodeViewComponent({ algorithmInfo, currentLine }: CodeViewProps) {
  return (
    <div className="neo-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-mono text-[#00ff41] text-glow">
            {'>'} Code
          </h2>
          <Badge variant="default">{algorithmInfo.name}</Badge>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#666]">
          <span>Ligne:</span>
          <span className="text-[#00ff41] bg-[#00ff41]/10 px-2 py-1 rounded">
            {currentLine || '-'}
          </span>
        </div>
      </div>

      {/* Main content - horizontal layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Algorithm info */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-4">
          {/* Description */}
          <div>
            <h3 className="text-xs font-mono text-[#666] uppercase tracking-wider mb-2">Description</h3>
            <p className="text-sm text-[#888] font-mono leading-relaxed">
              {algorithmInfo.description}
            </p>
          </div>

          {/* Complexity */}
          <div>
            <h3 className="text-xs font-mono text-[#666] uppercase tracking-wider mb-3">Complexite</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-mono">
                <span className="text-[#666]">Meilleur</span>
                <Badge variant="outline">{algorithmInfo.timeComplexity.best}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm font-mono">
                <span className="text-[#666]">Moyenne</span>
                <Badge variant="outline">{algorithmInfo.timeComplexity.average}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm font-mono">
                <span className="text-[#666]">Pire</span>
                <Badge variant="outline">{algorithmInfo.timeComplexity.worst}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm font-mono pt-2 border-t border-[#222]">
                <span className="text-[#666]">Espace</span>
                <Badge variant="secondary">{algorithmInfo.spaceComplexity}</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Code display */}
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="neo-card-inset rounded-lg p-4 max-h-[300px] overflow-y-auto">
            <div className="space-y-0.5">
              {algorithmInfo.code.map((line) => (
                <CodeLineComponent
                  key={line.lineNumber}
                  line={line}
                  isActive={line.lineNumber === currentLine}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const CodeView = memo(CodeViewComponent);
