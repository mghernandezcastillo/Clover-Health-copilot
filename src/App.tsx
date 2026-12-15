import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ClipboardList,
  GitBranch,
  HelpCircle,
  Home,
  Laptop,
  Maximize2,
  MessageSquareText,
  Minimize2,
  PanelLeft,
  PanelRight,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  RotateCcw,
  Settings,
  Video,
} from 'lucide-react';
import { ActiveStepStage } from './components/ActiveStepStage';
import { OutboundRouteRail } from './components/OutboundRouteRail';
import { OutboundStage } from './components/OutboundStage';
import { RightDock } from './components/RightDock';
import { RouteRail } from './components/RouteRail';
import { SettingsModal } from './components/SettingsModal';
import {
  OfflineIndicator,
  PWAInstallHeaderButton,
} from './components/cockpit/PWAInstallControls';
import { buildCallGuideSteps } from './data/callGuide';
import { OUTBOUND_STEPS } from './data/outboundGuide';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  CallDirection,
  GuidePrefs,
  MobileTab,
  NpNotesState,
  OutboundCallContext,
  RightTab,
  TextScale,
  VisitMode,
} from './types';
import {
  createDefaultNpNotes,
  DEFAULT_GUIDE_PREFS,
  loadGuidePrefs,
  saveGuidePrefs,
} from './utils/npNotes';

function createDefaultOutboundContext(): OutboundCallContext {
  return {
    preferredName: '',
    memberSinceYear: '',
    priorCcvDate: '',
  };
}

export default function App() {
  const [prefs, setPrefs] = useState<GuidePrefs>(() => loadGuidePrefs());
  const [callDirection, setCallDirection] = useState<CallDirection>(() => {
    if (typeof window === 'undefined') return 'inbound';
    const mode = new URLSearchParams(window.location.search).get('mode');
    return mode === 'outbound' ? 'outbound' : 'inbound';
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [outboundStep, setOutboundStep] = useState(1);
  const [outboundVoicemail, setOutboundVoicemail] = useState(false);
  const [outboundContext, setOutboundContext] = useState<OutboundCallContext>(() =>
    createDefaultOutboundContext()
  );
  const [visitMode, setVisitMode] = useState<VisitMode>('inhome');
  const [notes, setNotes] = useState<NpNotesState>(() => createDefaultNpNotes());
  const [callResetKey, setCallResetKey] = useState(0);
  const [focusedFaq, setFocusedFaq] = useState<{ id: string; nonce: number } | null>(
    null
  );
  const [mobileTab, setMobileTab] = useState<MobileTab>('script');
  const [rightTab, setRightTab] = useState<RightTab>('nums');
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Opt-in Small-Laptop Sidekick Mode (stored strictly per-device)
  const [laptopMode, setLaptopMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem('clover_ccv_laptop_mode_v1') === '1';
    } catch {
      return false;
    }
  });
  const [laptopTextScale, setLaptopTextScale] = useState<TextScale>(() => {
    if (typeof window === 'undefined') return 'compact';
    try {
      const saved = window.localStorage.getItem(
        'clover_ccv_laptop_text_scale_v1'
      );
      if (saved === 'compact' || saved === 'normal' || saved === 'large') {
        return saved;
      }
      return 'compact';
    } catch {
      return 'compact';
    }
  });
  const [laptopLeftOpen, setLaptopLeftOpen] = useState(true);
  const [laptopRightOpen, setLaptopRightOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );

  const pwa = usePWAInstall();
  const steps = useMemo(() => buildCallGuideSteps(prefs), [prefs]);

  useEffect(() => {
    saveGuidePrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        'clover_ccv_laptop_mode_v1',
        laptopMode ? '1' : '0'
      );
    } catch {
      // Ignore storage errors
    }
  }, [laptopMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        'clover_ccv_laptop_text_scale_v1',
        laptopTextScale
      );
    } catch {
      // Ignore storage errors
    }
  }, [laptopTextScale]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void document.documentElement.requestFullscreen?.();
    }
  }, []);

  const updatePrefs = useCallback((patch: Partial<GuidePrefs>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateNotes = useCallback((patch: Partial<NpNotesState>) => {
    setNotes((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateOutboundContext = useCallback(
    (patch: Partial<OutboundCallContext>) => {
      setOutboundContext((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const handleSelectStep = useCallback((stepNum: number) => {
    setCurrentStep(stepNum);
    setMobileTab('script');
  }, []);

  const handleSelectOutboundStep = useCallback((stepNum: number) => {
    setOutboundStep(stepNum);
    setOutboundVoicemail(false);
    setMobileTab('script');
  }, []);

  const handleOpenOutboundVoicemail = useCallback(() => {
    setOutboundVoicemail(true);
    setMobileTab('script');
  }, []);

  const handleOpenFaqsFromStage = useCallback(
    (faqId?: string) => {
      if (faqId) {
        setFocusedFaq({ id: faqId, nonce: Date.now() });
      }
      setRightTab('faqs');
      setMobileTab('faqs');
      if (laptopMode) {
        setLaptopRightOpen(true);
      }
    },
    [laptopMode]
  );

  const resetCall = useCallback(() => {
    setNotes(createDefaultNpNotes());
    setCallResetKey((k) => k + 1);
    if (callDirection === 'outbound') {
      setOutboundStep(1);
      setOutboundVoicemail(false);
      setOutboundContext(createDefaultOutboundContext());
    } else {
      setCurrentStep(1);
    }
    setMobileTab('script');
  }, [callDirection]);

  const resetDefaults = useCallback(() => {
    setPrefs((prev) => ({
      ...DEFAULT_GUIDE_PREFS,
      agentName: prev.agentName || DEFAULT_GUIDE_PREFS.agentName,
      lang: prev.lang,
      textScale: prev.textScale,
    }));
  }, []);

  const cycleLaptopScale = useCallback(() => {
    setLaptopTextScale((prev) =>
      prev === 'compact' ? 'normal' : prev === 'normal' ? 'large' : 'compact'
    );
  }, []);

  const activeRightTabForRender: RightTab =
    mobileTab === 'nums' || mobileTab === 'faqs' || mobileTab === 'notes'
      ? mobileTab
      : rightTab;

  const showLeftDesktop = !laptopMode || laptopLeftOpen;
  const showRightDesktop = !laptopMode || laptopRightOpen;

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0B0F0E] text-[#F3F7F5]">
      {/* Single-Row Top Bar */}
      <header
        className={`flex shrink-0 items-center justify-between gap-1.5 border-b border-[#212E29] bg-[#111816] px-2.5 sm:gap-2 sm:px-3 lg:px-4 ${
          laptopMode ? 'h-12' : 'h-12 lg:h-14'
        }`}
      >
        {/* Left: Brand Wordmark + Inbound | Outbound Switch */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden font-display text-sm font-bold tracking-tight text-[#F3F7F5] whitespace-nowrap sm:inline lg:text-base">
            Clover CCV
          </span>

          <div
            role="group"
            aria-label="Modo de llamada"
            className="flex items-center rounded-lg border border-[#24332D] bg-[#0B0F0E] p-0.5"
          >
            <button
              type="button"
              onClick={() => setCallDirection('inbound')}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-2.5 ${
                callDirection === 'inbound'
                  ? 'bg-[#10B981] text-[#051B14]'
                  : 'text-[#8FA49C] hover:text-[#F3F7F5]'
              }`}
            >
              <PhoneIncoming className="h-3.5 w-3.5 shrink-0" />
              <span>Inbound</span>
            </button>
            <button
              type="button"
              onClick={() => setCallDirection('outbound')}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-2.5 ${
                callDirection === 'outbound'
                  ? 'bg-[#10B981] text-[#051B14]'
                  : 'text-[#8FA49C] hover:text-[#F3F7F5]'
              }`}
            >
              <PhoneOutgoing className="h-3.5 w-3.5 shrink-0" />
              <span>Outbound</span>
            </button>
          </div>
        </div>

        {/* Center: Visit Mode Switch (In-Home | Virtual) + Dialogue Lang (EN | ES) */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Tipo de visita"
            className="hidden items-center rounded-lg border border-[#24332D] bg-[#0B0F0E] p-0.5 md:flex"
          >
            <button
              type="button"
              onClick={() => setVisitMode('inhome')}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-2.5 ${
                visitMode === 'inhome'
                  ? 'bg-[#10B981] text-[#051B14]'
                  : 'text-[#8FA49C] hover:text-[#F3F7F5]'
              }`}
            >
              <Home className="h-3.5 w-3.5 shrink-0" />
              <span>In-Home</span>
            </button>
            <button
              type="button"
              onClick={() => setVisitMode('virtual')}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-2.5 ${
                visitMode === 'virtual'
                  ? 'bg-[#10B981] text-[#051B14]'
                  : 'text-[#8FA49C] hover:text-[#F3F7F5]'
              }`}
            >
              <Video className="h-3.5 w-3.5 shrink-0" />
              <span>Virtual</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Idioma de los diálogos"
            className="flex items-center rounded-lg border border-[#24332D] bg-[#0B0F0E] p-0.5"
          >
            {(['en', 'es'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => updatePrefs({ lang: code })}
                className={`h-8 rounded-md px-2 font-mono text-xs font-semibold uppercase whitespace-nowrap transition-colors sm:px-2.5 ${
                  prefs.lang === code
                    ? 'bg-[#1A332A] text-[#34D399]'
                    : 'text-[#8FA49C] hover:text-[#F3F7F5]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Laptop Mode controls (Desktop only) + Nueva + PWA + Settings */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* Desktop Small-Laptop Sidekick Mode Controls */}
          <div className="hidden items-center gap-1 lg:flex">
            <button
              type="button"
              onClick={() => setLaptopMode((prev) => !prev)}
              title={
                laptopMode
                  ? 'Desactivar Modo Portátil'
                  : 'Activar Modo Portátil (pantalla compacta)'
              }
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                laptopMode
                  ? 'border-[#10B981]/60 bg-[#132921] text-[#34D399]'
                  : 'border-[#24332D] bg-[#16201D] text-[#A3B6AE] hover:text-[#F3F7F5]'
              }`}
            >
              <Laptop className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">Portátil</span>
            </button>

            {laptopMode && (
              <>
                <button
                  type="button"
                  onClick={() => setLaptopLeftOpen((prev) => !prev)}
                  title="Mostrar / ocultar Ruta"
                  aria-label="Mostrar u ocultar Ruta"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                    laptopLeftOpen
                      ? 'border-[#10B981]/50 bg-[#132921] text-[#34D399]'
                      : 'border-[#24332D] bg-[#16201D] text-[#8FA49C] hover:text-[#F3F7F5]'
                  }`}
                >
                  <PanelLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLaptopRightOpen((prev) => !prev)}
                  title="Mostrar / ocultar Panel Derecho"
                  aria-label="Mostrar u ocultar Panel Derecho"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                    laptopRightOpen
                      ? 'border-[#10B981]/50 bg-[#132921] text-[#34D399]'
                      : 'border-[#24332D] bg-[#16201D] text-[#8FA49C] hover:text-[#F3F7F5]'
                  }`}
                >
                  <PanelRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={cycleLaptopScale}
                  title="Cambiar tamaño de texto en Modo Portátil"
                  className="flex h-8 items-center justify-center rounded-lg border border-[#24332D] bg-[#16201D] px-2 font-mono text-[11px] font-semibold text-[#D1DDD8] hover:border-[#364D45] hover:text-[#34D399]"
                >
                  {laptopTextScale === 'compact'
                    ? 'A-'
                    : laptopTextScale === 'normal'
                      ? 'A'
                      : 'A+'}
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                  aria-label="Pantalla completa"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#24332D] bg-[#16201D] text-[#A3B6AE] hover:text-[#F3F7F5]"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </>
            )}
          </div>

          <PWAInstallHeaderButton pwa={pwa} lang={prefs.lang} compact={laptopMode} />

          <button
            type="button"
            onClick={resetCall}
            title="Limpiar datos e iniciar nueva llamada"
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#24332D] bg-[#16201D] px-2.5 text-xs font-semibold text-[#E2ECE7] whitespace-nowrap transition-colors hover:border-[#364D45] hover:text-[#F3F7F5] lg:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span className={laptopMode ? 'hidden xl:inline' : ''}>Nueva</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Ajustes"
            title="Ajustes"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#24332D] bg-[#16201D] text-[#A3B6AE] transition-colors hover:border-[#364D45] hover:text-[#F3F7F5] lg:h-9 lg:w-9"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main 3-Column Modular Cockpit (Desktop/Laptop) / Single Active Module (Mobile) */}
      <main className="flex min-h-0 flex-1 overflow-hidden">
        {/* COLUMN 1: LEFT ROUTE RAIL */}
        <div
          className={`${
            mobileTab === 'route' ? 'flex w-full flex-1' : 'hidden'
          } min-h-0 shrink-0 ${
            showLeftDesktop
              ? laptopMode
                ? 'lg:flex lg:w-[196px] lg:flex-none'
                : 'lg:flex lg:w-[228px] lg:flex-none xl:w-[252px]'
              : 'lg:hidden'
          }`}
        >
          {callDirection === 'inbound' ? (
            <RouteRail
              steps={steps}
              currentStep={currentStep}
              visitMode={visitMode}
              laptopMode={laptopMode}
              onSelectStep={handleSelectStep}
              onChangeVisitMode={setVisitMode}
              onResetCall={resetCall}
            />
          ) : (
            <OutboundRouteRail
              steps={OUTBOUND_STEPS}
              currentStep={outboundStep}
              voicemailActive={outboundVoicemail}
              visitMode={visitMode}
              laptopMode={laptopMode}
              onSelectStep={handleSelectOutboundStep}
              onOpenVoicemail={handleOpenOutboundVoicemail}
              onChangeVisitMode={setVisitMode}
              onResetCall={resetCall}
            />
          )}
        </div>

        {/* COLUMN 2: CENTER ACTIVE INTERACTIVE STAGE */}
        <div
          className={`${
            mobileTab === 'script' ? 'flex' : 'hidden'
          } min-h-0 min-w-0 flex-1 flex-col lg:flex`}
        >
          {callDirection === 'inbound' ? (
            <ActiveStepStage
              steps={steps}
              currentStep={currentStep}
              prefs={prefs}
              visitMode={visitMode}
              notes={notes}
              callResetKey={callResetKey}
              laptopMode={laptopMode}
              effectiveTextScale={laptopMode ? laptopTextScale : prefs.textScale}
              onSelectStep={handleSelectStep}
              onChangeVisitMode={setVisitMode}
              onChangeNotes={updateNotes}
              onOpenFaq={handleOpenFaqsFromStage}
              onResetCall={resetCall}
            />
          ) : (
            <OutboundStage
              currentStep={outboundStep}
              voicemailActive={outboundVoicemail}
              prefs={prefs}
              visitMode={visitMode}
              notes={notes}
              callContext={outboundContext}
              callResetKey={callResetKey}
              laptopMode={laptopMode}
              effectiveTextScale={laptopMode ? laptopTextScale : prefs.textScale}
              onSelectStep={handleSelectOutboundStep}
              onToggleVoicemail={setOutboundVoicemail}
              onChangeVisitMode={setVisitMode}
              onChangeNotes={updateNotes}
              onChangeCallContext={updateOutboundContext}
              onOpenFaqs={handleOpenFaqsFromStage}
              onResetCall={resetCall}
            />
          )}
        </div>

        {/* COLUMN 3: RIGHT MODULAR SUPPORT DOCK (Nums | FAQs | NP Notes) */}
        <div
          className={`${
            mobileTab === 'nums' ||
            mobileTab === 'faqs' ||
            mobileTab === 'notes'
              ? 'flex w-full flex-1'
              : 'hidden'
          } min-h-0 shrink-0 ${
            showRightDesktop
              ? laptopMode
                ? 'lg:flex lg:w-[304px] lg:flex-none'
                : 'lg:flex lg:w-[340px] lg:flex-none xl:w-[376px]'
              : 'lg:hidden'
          }`}
        >
          <RightDock
            activeTab={activeRightTabForRender}
            callDirection={callDirection}
            focusedFaq={focusedFaq}
            prefs={prefs}
            visitMode={visitMode}
            notes={notes}
            laptopMode={laptopMode}
            onChangeTab={(tab) => {
              setRightTab(tab);
              if (mobileTab === 'nums' || mobileTab === 'faqs' || mobileTab === 'notes') {
                setMobileTab(tab);
              }
            }}
            onChangeNotes={updateNotes}
            onResetCall={resetCall}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </div>
      </main>

      {/* Mobile Bottom 5-Tab Modular Navigation */}
      <nav
        aria-label="Navegación modular móvil"
        className="shrink-0 border-t border-[#212E29] bg-[#111816]/95 backdrop-blur-md pb-safe lg:hidden"
      >
        <div className="grid h-14 grid-cols-5">
          {(
            [
              { id: 'script', label: 'Guion', Icon: MessageSquareText },
              { id: 'route', label: 'Ruta', Icon: GitBranch },
              { id: 'nums', label: 'Nums', Icon: Phone },
              { id: 'faqs', label: 'FAQs', Icon: HelpCircle },
              { id: 'notes', label: 'Notas', Icon: ClipboardList },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = mobileTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMobileTab(id);
                  if (id === 'nums' || id === 'faqs' || id === 'notes') {
                    setRightTab(id);
                  }
                }}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition-colors ${
                  active ? 'text-[#34D399]' : 'text-[#8FA49C]'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator lang={prefs.lang} />

      <SettingsModal
        open={settingsOpen}
        prefs={prefs}
        pwa={pwa}
        onUpdatePrefs={updatePrefs}
        onResetDefaults={resetDefaults}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
