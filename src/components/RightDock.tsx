import { FaqPanel } from './FaqPanel';
import { NpNotesGenerator } from './NpNotesGenerator';
import { QuickNumbersPanel } from './QuickNumbersPanel';
import { CallDirection, GuidePrefs, NpNotesState, RightTab, VisitMode } from '../types';

interface RightDockProps {
  activeTab: RightTab;
  callDirection?: CallDirection;
  focusedFaq?: { id: string; nonce: number } | null;
  prefs: GuidePrefs;
  visitMode: VisitMode;
  notes: NpNotesState;
  laptopMode?: boolean;
  onChangeTab: (tab: RightTab) => void;
  onChangeNotes: (patch: Partial<NpNotesState>) => void;
  onResetCall: () => void;
  onOpenSettings: () => void;
}

export function RightDock({
  activeTab,
  callDirection = 'inbound',
  focusedFaq = null,
  prefs,
  visitMode,
  notes,
  laptopMode = false,
  onChangeTab,
  onChangeNotes,
  onResetCall,
  onOpenSettings,
}: RightDockProps) {
  return (
    <aside
      aria-label="Herramientas de apoyo en llamada"
      className="flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden bg-[#111816] lg:border-l lg:border-[#212E29]"
    >
      {/* Desktop 3-Tab Modular Switcher (Mobile uses dedicated bottom dock tabs) */}
      <div
        className={`hidden shrink-0 border-b border-[#212E29] lg:block ${
          laptopMode ? 'p-2.5' : 'p-3'
        }`}
      >
        <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#212E29] bg-[#0B0F0E] p-1 text-xs">
          {(
            [
              ['nums', 'Nums y Ref'],
              ['faqs', 'FAQs'],
              ['notes', 'NP Notes'],
            ] as Array<[RightTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`min-h-[30px] rounded-md px-1.5 font-semibold whitespace-nowrap transition-colors ${
                activeTab === id
                  ? 'bg-[#162822] text-[#34D399]'
                  : 'text-[#8FA49C] hover:text-[#F3F7F5]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Active Module Body */}
      <div
        className={`cockpit-scroll min-h-0 flex-1 overflow-y-auto pb-20 lg:pb-5 ${
          laptopMode ? 'p-3' : 'p-3.5 lg:p-4'
        }`}
      >
        {activeTab === 'nums' && (
          <QuickNumbersPanel
            prefs={prefs}
            callDirection={callDirection}
            onOpenSettings={onOpenSettings}
          />
        )}
        {activeTab === 'faqs' && (
          <FaqPanel
            lang={prefs.lang}
            prefs={prefs}
            callDirection={callDirection}
            focusedFaq={focusedFaq}
          />
        )}
        {activeTab === 'notes' && (
          <NpNotesGenerator
            visitMode={visitMode}
            notes={notes}
            onChangeNotes={onChangeNotes}
            onResetCall={onResetCall}
          />
        )}
      </div>
    </aside>
  );
}
