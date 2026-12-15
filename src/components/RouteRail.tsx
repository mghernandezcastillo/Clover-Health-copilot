import { Home, RotateCcw, Video } from 'lucide-react';
import { CallGuideStep, VisitMode } from '../types';

interface RouteRailProps {
  steps: CallGuideStep[];
  currentStep: number;
  visitMode: VisitMode;
  laptopMode?: boolean;
  onSelectStep: (stepNumber: number) => void;
  onChangeVisitMode: (mode: VisitMode) => void;
  onResetCall: () => void;
}

export function RouteRail({
  steps,
  currentStep,
  visitMode,
  laptopMode = false,
  onSelectStep,
  onChangeVisitMode,
  onResetCall,
}: RouteRailProps) {
  return (
    <aside
      aria-label="Ruta interactiva de los 14 pasos"
      className="flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden bg-[#111816] lg:border-r lg:border-[#212E29]"
    >
      {/* Top Route Header + Quick Branch Indicator */}
      <div
        className={`shrink-0 border-b border-[#212E29] ${
          laptopMode ? 'p-2.5' : 'p-3.5'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xs font-bold tracking-wide text-[#E2ECE7]">
            Ruta Inbound · 14 Pasos
          </h2>
          <span className="font-mono text-[11px] font-semibold text-[#34D399] tabular-nums">
            {String(currentStep).padStart(2, '0')}/14
          </span>
        </div>

        {/* Quick branch switch directly inside the Route rail */}
        <div className="mt-2.5 grid grid-cols-2 gap-1 rounded-lg border border-[#212E29] bg-[#0B0F0E] p-0.5">
          <button
            type="button"
            onClick={() => onChangeVisitMode('inhome')}
            className={`inline-flex min-h-[34px] items-center justify-center gap-1 rounded-md px-2 text-[11px] font-semibold whitespace-nowrap transition-colors lg:min-h-[28px] ${
              visitMode === 'inhome'
                ? 'bg-[#162822] text-[#34D399]'
                : 'text-[#8FA49C] hover:text-[#F3F7F5]'
            }`}
          >
            <Home className="h-3 w-3 shrink-0" />
            <span>In-Home</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeVisitMode('virtual')}
            className={`inline-flex min-h-[34px] items-center justify-center gap-1 rounded-md px-2 text-[11px] font-semibold whitespace-nowrap transition-colors lg:min-h-[28px] ${
              visitMode === 'virtual'
                ? 'bg-[#162822] text-[#34D399]'
                : 'text-[#8FA49C] hover:text-[#F3F7F5]'
            }`}
          >
            <Video className="h-3 w-3 shrink-0" />
            <span>Virtual</span>
          </button>
        </div>
      </div>

      {/* Scrollable 14-Step Free Navigation List (no checkboxes, no locks) */}
      <nav className="cockpit-scroll min-h-0 flex-1 overflow-y-auto p-2 pb-20 lg:pb-3">
        <ol className="space-y-1">
          {steps.map((step) => {
            const isActive = step.number === currentStep;
            const isPast = step.number < currentStep;
            const isBranchStep = Boolean(step.inhome || step.virtual);

            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onSelectStep(step.number)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-lg border px-2.5 text-left transition-colors ${
                    laptopMode ? 'lg:min-h-[32px] lg:py-1' : 'lg:min-h-[36px] lg:py-1.5'
                  } ${
                    isActive
                      ? 'border-[#10B981]/60 bg-[#13261F] text-[#ECFDF5]'
                      : isPast
                        ? 'border-transparent bg-transparent text-[#7D948B] hover:bg-[#16201D] hover:text-[#D8E5DF]'
                        : 'border-transparent bg-transparent text-[#C6D6CF] hover:bg-[#16201D] hover:text-[#F3F7F5]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`w-5 shrink-0 font-mono text-[11px] font-bold tabular-nums ${
                        isActive
                          ? 'text-[#34D399]'
                          : isPast
                            ? 'text-[#4D635B]'
                            : 'text-[#6E857C]'
                      }`}
                    >
                      {String(step.number).padStart(2, '0')}
                    </span>
                    <span className="truncate text-xs font-medium">
                      {step.shortLabel}
                    </span>
                  </span>

                  {isBranchStep && (
                    <span
                      className={`shrink-0 text-[10px] font-medium ${
                        isActive ? 'text-[#6EE7B7]' : 'text-[#5C7269]'
                      }`}
                    >
                      {visitMode === 'inhome' ? 'Home' : 'Virt'}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Bottom 1-Tap New Call action */}
      <div className="hidden shrink-0 border-t border-[#212E29] p-2.5 lg:block">
        <button
          type="button"
          onClick={onResetCall}
          className="flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#24332D] bg-[#16201D] px-3 text-xs font-semibold text-[#D8E5DF] whitespace-nowrap transition-colors hover:border-[#10B981]/50 hover:text-[#34D399]"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          <span>Nueva llamada</span>
        </button>
      </div>
    </aside>
  );
}
