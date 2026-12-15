import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  HelpCircle,
  Home,
  PhoneOff,
  RotateCcw,
  ShieldAlert,
  UserCheck,
  Users,
  Video,
  Voicemail,
} from 'lucide-react';
import { NP_QUESTIONS_CUE } from '../data/callGuide';
import {
  buildOutboundScripts,
  OUTBOUND_AFTER_CALL_WORK,
  OUTBOUND_CONCERN_LIST,
  OUTBOUND_STEPS,
} from '../data/outboundGuide';
import {
  GuidePrefs,
  Lang,
  NpNotesState,
  OutboundCallContext,
  PrefTime,
  TextScale,
  VisitMode,
  YesNo,
} from '../types';
import { copyToClipboard, formatNpNotes } from '../utils/npNotes';

interface OutboundStageProps {
  currentStep: number;
  voicemailActive: boolean;
  prefs: GuidePrefs;
  visitMode: VisitMode;
  notes: NpNotesState;
  callContext: OutboundCallContext;
  laptopMode?: boolean;
  effectiveTextScale: TextScale;
  onSelectStep: (stepNumber: number) => void;
  onToggleVoicemail: (open: boolean) => void;
  onChangeVisitMode: (mode: VisitMode) => void;
  onChangeNotes: (patch: Partial<NpNotesState>) => void;
  onChangeCallContext: (patch: Partial<OutboundCallContext>) => void;
  onOpenFaqs: () => void;
  onResetCall: () => void;
}

const SPOKEN_CLASSES: Record<TextScale, string> = {
  compact: 'text-[15px] leading-[1.55] lg:text-[16px]',
  normal: 'text-[17px] leading-[1.6] lg:text-[18.5px]',
  large: 'text-[19.5px] leading-[1.6] lg:text-[21px]',
};

function InlineYesNo({
  label,
  value,
  onChange,
}: {
  label: string;
  value: YesNo;
  onChange: (val: YesNo) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#212E29] bg-[#0B0F0E] px-2.5 py-1.5">
      <span className="truncate text-xs font-medium text-[#D1DDD8]">{label}</span>
      <div className="flex shrink-0 items-center gap-1 rounded-md bg-[#16201D] p-0.5">
        {(['Y', 'N'] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`min-h-[30px] min-w-[30px] rounded px-2 font-mono text-xs font-semibold transition-colors lg:min-h-[26px] lg:min-w-[26px] ${
              value === opt
                ? opt === 'Y'
                  ? 'bg-[#10B981] text-[#051B14]'
                  : 'bg-[#33453E] text-[#F3F7F5]'
                : 'text-[#8FA49C] hover:text-[#F3F7F5]'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OutboundStage({
  currentStep,
  voicemailActive,
  prefs,
  visitMode,
  notes,
  callContext,
  laptopMode = false,
  effectiveTextScale,
  onSelectStep,
  onToggleVoicemail,
  onChangeVisitMode,
  onChangeNotes,
  onChangeCallContext,
  onOpenFaqs,
  onResetCall,
}: OutboundStageProps) {
  // Interactive local branch states per step
  const [introMode, setIntroMode] = useState<'member' | 'someoneElse'>('member');
  const [showCallbackPrompt, setShowCallbackPrompt] = useState(false);
  const [step3Branch, setStep3Branch] = useState<'interested' | 'unsure'>('interested');
  const [step4Outcome, setStep4Outcome] = useState<'none' | 'yes' | 'no'>('none');
  const [verifyBranch, setVerifyBranch] = useState<'verified' | 'worried' | 'refused'>('verified');
  const [virtualSubBranch, setVirtualSubBranch] = useState<'yes' | 'noVirtual' | 'njGaIpad'>('yes');
  const [showInhomeObjection, setShowInhomeObjection] = useState(false);
  const [showDeviceDelivery, setShowDeviceDelivery] = useState(false);
  const [consentOutcome, setConsentOutcome] = useState<'yes' | 'noReask' | 'stillNo'>('yes');
  const [showNeitherWorks, setShowNeitherWorks] = useState(false);
  const [showAfterCallRef, setShowAfterCallRef] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const lang: Lang = prefs.lang;
  const scripts = useMemo(
    () => buildOutboundScripts(prefs, callContext),
    [prefs, callContext]
  );

  const step = OUTBOUND_STEPS.find((s) => s.number === currentStep) ?? OUTBOUND_STEPS[0];
  const prevStep = OUTBOUND_STEPS.find((s) => s.number === currentStep - 1) ?? null;
  const nextStep = OUTBOUND_STEPS.find((s) => s.number === currentStep + 1) ?? null;

  const formattedNote = useMemo(
    () => formatNpNotes(visitMode, notes),
    [visitMode, notes]
  );

  // Reset per-call local toggles when returning to Step 1 on fresh call
  const handleResetAll = () => {
    setIntroMode('member');
    setShowCallbackPrompt(false);
    setStep3Branch('interested');
    setStep4Outcome('none');
    setVerifyBranch('verified');
    setVirtualSubBranch('yes');
    setShowInhomeObjection(false);
    setShowDeviceDelivery(false);
    setConsentOutcome('yes');
    setShowNeitherWorks(false);
    setShowAfterCallRef(false);
    onResetCall();
  };

  // Keyboard shortcuts (disabled while typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || voicemailActive) return;

      if (e.key === 'ArrowRight' && nextStep) {
        e.preventDefault();
        onSelectStep(nextStep.number);
      } else if (e.key === 'ArrowLeft' && prevStep) {
        e.preventDefault();
        onSelectStep(prevStep.number);
      } else if (currentStep === 3 && e.key === '1') {
        e.preventDefault();
        setStep3Branch('interested');
      } else if (currentStep === 3 && e.key === '2') {
        e.preventDefault();
        setStep3Branch('unsure');
      } else if (currentStep === 6 && e.key === '1') {
        e.preventDefault();
        onChangeVisitMode('inhome');
      } else if (currentStep === 6 && e.key === '2') {
        e.preventDefault();
        onChangeVisitMode('virtual');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentStep, nextStep, prevStep, voicemailActive, onSelectStep, onChangeVisitMode]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    }
  };

  const progressPct = voicemailActive
    ? 100
    : Math.round((currentStep / OUTBOUND_STEPS.length) * 100);
  const spokenSizeClass = SPOKEN_CLASSES[effectiveTextScale];
  const t = (b: { en: string; es: string }) => (lang === 'es' ? b.es : b.en);

  // Smart bottom CTA destination for Step 3 (Interested jumps directly to Step 5!)
  const smartNextTarget =
    currentStep === 3 && step3Branch === 'interested'
      ? OUTBOUND_STEPS.find((s) => s.number === 5) ?? nextStep
      : nextStep;

  return (
    <section
      aria-label={voicemailActive ? 'Buzón de Voz Outbound' : `Paso Outbound ${step.number}: ${step.title}`}
      className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#0B0F0E]"
    >
      {/* Top Progress Bar + Step Header + 1-Tap Outbound Quick Actions */}
      <div
        className={`shrink-0 border-b border-[#212E29] bg-[#0E1412] ${
          laptopMode ? 'px-4 py-2' : 'px-4 py-2.5 lg:px-6 lg:py-3'
        }`}
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#8FA49C]">
              <span className="font-mono font-bold text-[#34D399] tabular-nums">
                {voicemailActive
                  ? 'Outbound · Buzón de Voz'
                  : `Outbound · Paso ${String(step.number).padStart(2, '0')} de ${OUTBOUND_STEPS.length}`}
              </span>
              {!voicemailActive && step.isBranchStep && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#A7F3D0]">
                    {visitMode === 'inhome' ? 'In-Home' : 'Virtual'}
                  </span>
                </>
              )}
            </div>
            <h1
              className={`mt-0.5 truncate font-display font-bold tracking-tight text-[#F3F7F5] ${
                laptopMode ? 'text-base lg:text-lg' : 'text-lg lg:text-xl'
              }`}
            >
              {voicemailActive
                ? lang === 'es'
                  ? 'Guion de Correo de Voz (Voicemail)'
                  : 'Voicemail Script (Official)'
                : step.title}
            </h1>
          </div>

          {/* Instant 1-Tap Quick Actions: Contesta otro + Buzón de Voz */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                onToggleVoicemail(false);
                setIntroMode('someoneElse');
                onSelectStep(1);
              }}
              title="Contesta otra persona (Regla de privacidad)"
              className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                !voicemailActive && currentStep === 1 && introMode === 'someoneElse'
                  ? 'border-[#10B981] bg-[#132921] text-[#34D399]'
                  : 'border-[#24332D] bg-[#16201D] text-[#C6D6CF] hover:border-[#364D45] hover:text-[#F3F7F5]'
              }`}
            >
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Contesta otro</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleVoicemail(!voicemailActive)}
              title="Abrir guion oficial de Buzón de Voz"
              className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                voicemailActive
                  ? 'border-[#10B981] bg-[#10B981] text-[#051B14]'
                  : 'border-[#24332D] bg-[#16201D] text-[#C6D6CF] hover:border-[#364D45] hover:text-[#F3F7F5]'
              }`}
            >
              <Voicemail className="h-3.5 w-3.5 shrink-0" />
              <span>Buzón</span>
            </button>
          </div>
        </div>

        {/* Optional Quick Member Context Strip (live-fills <Preferred Name>, <Year>, <Prior CCV>) */}
        <div className="mx-auto mt-2 grid max-w-2xl grid-cols-12 gap-1.5">
          <input
            type="text"
            aria-label="Nombre del miembro (opcional)"
            value={callContext.preferredName}
            onChange={(e) => onChangeCallContext({ preferredName: e.target.value })}
            placeholder="Nombre miembro (opcional)"
            className="col-span-6 h-8 rounded-lg border border-[#212E29] bg-[#0B0F0E] px-2.5 text-xs text-[#F3F7F5] placeholder:text-[#586D65] focus:border-[#10B981] focus:outline-none sm:col-span-5"
          />
          <input
            type="text"
            aria-label="Miembro desde año (opcional)"
            value={callContext.memberSinceYear}
            onChange={(e) => onChangeCallContext({ memberSinceYear: e.target.value })}
            placeholder="Año (ej. 2022)"
            className="col-span-3 h-8 rounded-lg border border-[#212E29] bg-[#0B0F0E] px-2 font-mono text-xs text-[#F3F7F5] placeholder:text-[#586D65] focus:border-[#10B981] focus:outline-none sm:col-span-3"
          />
          <input
            type="text"
            aria-label="CCV anterior mes/año (opcional)"
            value={callContext.priorCcvDate}
            onChange={(e) => onChangeCallContext({ priorCcvDate: e.target.value })}
            placeholder="CCV ant. (opcional)"
            className="col-span-3 h-8 rounded-lg border border-[#212E29] bg-[#0B0F0E] px-2 text-xs text-[#F3F7F5] placeholder:text-[#586D65] focus:border-[#10B981] focus:outline-none sm:col-span-4"
          />
        </div>

        {/* Thin continuous progress bar */}
        <div className="mx-auto mt-2 h-1 max-w-2xl overflow-hidden rounded-full bg-[#1C2824]">
          <div
            className="h-full rounded-full bg-[#10B981] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Scrollable Active Outbound Stage */}
      <div
        className={`cockpit-scroll min-h-0 flex-1 overflow-y-auto ${
          laptopMode ? 'px-4 py-3.5' : 'px-4 py-4 lg:px-7 lg:py-5'
        }`}
      >
        <div className="mx-auto max-w-2xl space-y-4">
          {/* ===================== VOICEMAIL OVERLAY VIEW ===================== */}
          {voicemailActive ? (
            <>
              <div
                className={`rounded-2xl border border-[#10B981]/45 bg-[#111816] ${
                  laptopMode ? 'p-4' : 'p-4 sm:p-6'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#7B9289]">
                  <span className="font-semibold text-[#34D399]">
                    {lang === 'es'
                      ? 'Guion obligatorio · Buzón de Voz (ES)'
                      : 'Official Voicemail Script (EN)'}
                  </span>
                  <span className="font-mono text-[11px] text-[#8FA49C]">
                    {prefs.outboundCallbackNumber}
                  </span>
                </div>
                <div className="space-y-3.5">
                  {scripts.voicemail.map((line, i) => (
                    <p key={i} className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                      {t(line)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleVoicemail(false)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#24332D] bg-[#16201D] px-4 text-xs font-semibold text-[#E2ECE7] hover:border-[#364D45]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Volver al Paso {String(currentStep).padStart(2, '0')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#10B981] px-4 text-xs font-bold text-[#051B14] hover:bg-[#34D399]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Nueva llamada Outbound</span>
                </button>
              </div>
            </>
          ) : (
            <>
              {/* ===================== STEP 1: INTRODUCTION ===================== */}
              {step.number === 1 && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setIntroMode('member')}
                      className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                        introMode === 'member'
                          ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                          : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43]'
                      }`}
                    >
                      <UserCheck className="h-4 w-4 shrink-0 text-[#34D399]" />
                      <span>Miembro en línea</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIntroMode('someoneElse')}
                      className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                        introMode === 'someoneElse'
                          ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                          : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43]'
                      }`}
                    >
                      <Users className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                      <span>Contesta otra persona</span>
                    </button>
                  </div>

                  {introMode === 'someoneElse' ? (
                    <div className="space-y-3 rounded-2xl border border-amber-500/40 bg-[#111816] p-4 sm:p-6">
                      <p className="text-xs font-semibold text-[#FBBF24]">
                        {lang === 'es' ? 'Si responde otra persona' : 'If someone else answers'}
                      </p>
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step1SomeoneElse.askName)}
                      </p>
                      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-[#1F180B] px-3.5 py-2.5 text-xs font-semibold text-[#FDE68A]">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                        <span>{t(scripts.step1SomeoneElse.privacyRule)}</span>
                      </div>
                      <div className="border-t border-[#1E2A25] pt-3">
                        <p className="mb-1 text-xs font-semibold text-[#FCA5A5]">
                          {lang === 'es' ? '[Si la respuesta es negativa]' : '[If not]'}
                        </p>
                        <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                          {t(scripts.step1SomeoneElse.ifNotAvailable)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIntroMode('member')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#10B981] px-4 text-xs font-bold text-[#051B14] hover:bg-[#34D399]"
                      >
                        <UserCheck className="h-4 w-4" />
                        <span>Ya está el miembro en línea → Leer saludo oficial</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7B9289]">
                        <span className="font-medium">
                          {lang === 'es'
                            ? 'Saludo oficial obligatorio (ES)'
                            : 'Official Outbound Greeting (EN)'}
                        </span>
                        <span className="font-mono text-[11px] text-[#34D399]">
                          {prefs.agentName}
                        </span>
                      </div>

                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step1MemberOnPhone.greeting)}
                      </p>

                      <div className="rounded-xl border border-[#24332D] bg-[#0D1512] px-3.5 py-2.5">
                        <p className="text-[11px] font-semibold text-[#34D399]">
                          {lang === 'es'
                            ? 'Opcional (si sabemos cuándo se inscribió en Clover)'
                            : 'Optional (if we know when they joined Clover)'}
                        </p>
                        <p className={`mt-1 text-[#D8E5DF] ${spokenSizeClass}`}>
                          {t(scripts.step1MemberOnPhone.sinceYear)}
                        </p>
                      </div>

                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step1MemberOnPhone.recordingAndTime)}
                      </p>

                      <div className="border-t border-[#1E2A25] pt-3">
                        <button
                          type="button"
                          onClick={() => setShowCallbackPrompt((v) => !v)}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                            showCallbackPrompt
                              ? 'border-amber-500/60 bg-[#1F180B] text-[#FDE68A]'
                              : 'border-[#24332D] bg-[#0E1412] text-[#A3B6AE] hover:text-[#F3F7F5]'
                          }`}
                        >
                          <span>
                            {lang === 'es'
                              ? '[Si dice que no es buen momento]'
                              : '[If not a good time]'}
                          </span>
                          {showCallbackPrompt ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                        {showCallbackPrompt && (
                          <p className={`mt-2.5 text-[#FEF3C7] ${spokenSizeClass}`}>
                            {t(scripts.step1MemberOnPhone.ifNotGoodTime)}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-[#212E29] bg-[#0E1412] px-4 py-3 text-xs leading-relaxed text-[#9EB2AA]">
                    <strong className="text-[#34D399]">Regla del guion: </strong>
                    {t(scripts.step1GeneralTip)}
                  </div>
                </>
              )}

              {/* ===================== STEP 2: EXPLAIN THE CCV ===================== */}
              {step.number === 2 && (
                <>
                  <div className="space-y-3.5 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                    <p className="text-xs font-medium text-[#7B9289]">
                      {lang === 'es'
                        ? 'Guion oficial obligatorio · Explicar la visita (ES)'
                        : 'Official Script · Explain the Clover Care Visit (EN)'}
                    </p>
                    {scripts.step2Explain.map((line, i) => (
                      <p key={i} className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(line)}
                      </p>
                    ))}
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-[#1F180B] px-3.5 py-2.5 text-xs font-medium text-[#FDE68A]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                    <span>
                      Regla $150: recompensa en LiveHealthy / Flex / OTC card (1 vez/año). NUNCA decir cash.
                    </span>
                  </div>
                </>
              )}

              {/* ===================== STEP 3: RESPOND TO MEMBER ===================== */}
              {step.number === 3 && (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep3Branch('interested')}
                      className={`flex min-h-[62px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        step3Branch === 'interested'
                          ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                          : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43]'
                      }`}
                    >
                      <span className="text-xs font-bold text-[#34D399]">
                        1 · Interesado
                      </span>
                      <span className="mt-0.5 text-[11px] opacity-80">
                        Salta directo al Paso 05 · Verificación
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep3Branch('unsure')}
                      className={`flex min-h-[62px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        step3Branch === 'unsure'
                          ? 'border-amber-500 bg-[#1F180B] text-[#FEF3C7]'
                          : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43]'
                      }`}
                    >
                      <span className="text-xs font-bold text-[#FBBF24]">
                        2 · Inseguro / No interesado
                      </span>
                      <span className="mt-0.5 text-[11px] opacity-80">
                        Avanza al Paso 04 · Inquietud
                      </span>
                    </button>
                  </div>

                  {step3Branch === 'interested' ? (
                    <div className="space-y-3 rounded-2xl border border-[#10B981]/45 bg-[#111816] p-4 sm:p-6">
                      <p className="text-xs font-semibold text-[#34D399]">
                        {lang === 'es' ? '[Si está interesado]' : '[Interested]'}
                      </p>
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step3Interested)}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 rounded-2xl border border-amber-500/40 bg-[#111816] p-4 sm:p-6">
                      <p className="text-xs font-semibold text-[#FBBF24]">
                        {lang === 'es'
                          ? '[Si no está seguro / no está interesado]'
                          : '[Unsure / Not interested]'}
                      </p>
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step3Unsure.spoken)}
                      </p>
                      <p className="rounded-xl border border-[#212E29] bg-[#0E1412] px-3.5 py-2.5 text-xs text-[#A3B6AE]">
                        <strong className="text-[#FBBF24]">Tip: </strong>
                        {t(scripts.step3Unsure.tip)}
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* ===================== STEP 4: UNDERSTAND CONCERN ===================== */}
              {step.number === 4 && (
                <>
                  <div className="space-y-3.5 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                    <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                      {t(scripts.step4Concern.openPrompt)}
                    </p>
                    <p className="rounded-xl border border-[#212E29] bg-[#0E1412] px-3.5 py-2.5 text-xs leading-relaxed text-[#A3B6AE]">
                      {t(scripts.step4Concern.tip)}
                    </p>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#7B9289]">
                          Inquietudes comunes (toca para abrir FAQs)
                        </span>
                        <button
                          type="button"
                          onClick={onOpenFaqs}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399] hover:underline"
                        >
                          <HelpCircle className="h-3.5 w-3.5" />
                          <span>Abrir FAQs</span>
                        </button>
                      </div>
                      <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {OUTBOUND_CONCERN_LIST.map((item, idx) => (
                          <li key={idx}>
                            <button
                              type="button"
                              onClick={onOpenFaqs}
                              className="flex min-h-[38px] w-full items-center gap-2 rounded-lg border border-[#212E29] bg-[#0B0F0E] px-3 py-1.5 text-left text-xs text-[#D8E5DF] transition-colors hover:border-[#10B981]/50 hover:text-[#F3F7F5]"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
                              <span className="leading-snug">{t(item)}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#1E2A25] pt-3">
                      <p className={`font-medium text-[#ECFDF5] ${spokenSizeClass}`}>
                        {t(scripts.step4Concern.askTimes)}
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setStep4Outcome('yes')}
                          className={`min-h-[44px] rounded-xl border px-3 text-xs font-bold transition-colors ${
                            step4Outcome === 'yes'
                              ? 'border-[#10B981] bg-[#12261F] text-[#34D399]'
                              : 'border-[#24332D] bg-[#0E1412] text-[#D8E5DF] hover:border-[#10B981]/50'
                          }`}
                        >
                          [Sí] Quiere ver horarios
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep4Outcome('no')}
                          className={`min-h-[44px] rounded-xl border px-3 text-xs font-bold transition-colors ${
                            step4Outcome === 'no'
                              ? 'border-rose-500/70 bg-[#251317] text-[#FCA5A5]'
                              : 'border-[#24332D] bg-[#0E1412] text-[#D8E5DF] hover:border-rose-500/40'
                          }`}
                        >
                          [No] Declina visita
                        </button>
                      </div>
                    </div>
                  </div>

                  {step4Outcome === 'yes' && (
                    <div className="space-y-3 rounded-2xl border border-[#10B981]/45 bg-[#10201A] p-4 sm:p-5">
                      <p className="text-xs font-semibold text-[#34D399]">
                        {lang === 'es' ? '[Sí] → Ir a Verificación' : '[Yes] → Proceed to Verification'}
                      </p>
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step4Concern.ifYes)}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectStep(5)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#10B981] px-4 text-xs font-bold text-[#051B14] hover:bg-[#34D399]"
                      >
                        <span>Ir al Paso 05 · Verificación</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {step4Outcome === 'no' && (
                    <div className="space-y-3 rounded-2xl border border-rose-500/40 bg-[#1B1012] p-4 sm:p-5">
                      <p className="text-xs font-semibold text-[#FCA5A5]">
                        {lang === 'es' ? '[No] · Cierre oficial' : '[No] · Polite Close'}
                      </p>
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step4Concern.ifNo)}
                      </p>
                      <button
                        type="button"
                        onClick={handleResetAll}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-rose-500/45 bg-[#2A161A] px-4 text-xs font-bold text-[#FECACA] hover:bg-[#361B20]"
                      >
                        <PhoneOff className="h-4 w-4" />
                        <span>Finalizar y nueva llamada</span>
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* ===================== STEP 5: MEMBER VERIFICATION + CAPTURE ===================== */}
              {step.number === 5 && (
                <>
                  <div className="space-y-3.5 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                    <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                      {t(scripts.step5Verify.prompt)}
                    </p>
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-[#1F180B] px-3.5 py-2.5 text-xs leading-relaxed text-[#FDE68A]">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                      <span>{t(scripts.step5Verify.rule)}</span>
                    </div>
                  </div>

                  {/* 3-Way Verification Response Switch */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ['verified', 'Verificó OK'],
                        ['worried', 'Preocupado'],
                        ['refused', 'No verifica'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setVerifyBranch(id)}
                        className={`min-h-[42px] rounded-xl border px-2 text-xs font-semibold transition-colors ${
                          verifyBranch === id
                            ? id === 'verified'
                              ? 'border-[#10B981] bg-[#12261F] text-[#34D399]'
                              : id === 'worried'
                                ? 'border-amber-500 bg-[#1F180B] text-[#FDE68A]'
                                : 'border-rose-500/70 bg-[#251317] text-[#FCA5A5]'
                            : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:text-[#F3F7F5]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {verifyBranch === 'verified' && (
                    <div className="space-y-3.5">
                      <div className="space-y-2.5 rounded-xl border border-[#10B981]/35 bg-[#10201A] p-4">
                        <p className={`font-semibold text-[#ECFDF5] ${spokenSizeClass}`}>
                          {t(scripts.step5Verify.verified)}
                        </p>
                        <div className="space-y-1.5 border-t border-[#1D3B30] pt-2.5 text-xs text-[#C6E8DA]">
                          <p className="font-semibold text-[#6EE7B7]">
                            Trust Builder (opcional si está aprobado · no nombrar doctores):
                          </p>
                          <p>{t(scripts.step5Verify.trustSinceYear)}</p>
                          <p>{t(scripts.step5Verify.trustPriorCcv)}</p>
                        </div>
                      </div>

                      {/* Inline Phone & Address capture synced straight to NP Notes */}
                      <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#212E29] bg-[#111816] p-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ob-verify-phone"
                            className="mb-1 block text-xs font-semibold text-[#D8E5DF]"
                          >
                            Phone (copia a NP Notes)
                          </label>
                          <input
                            id="ob-verify-phone"
                            type="tel"
                            value={notes.phone}
                            onChange={(e) => onChangeNotes({ phone: e.target.value })}
                            placeholder="Teléfono verificado..."
                            className="min-h-[42px] w-full rounded-xl border border-[#24332D] bg-[#0B0F0E] px-3 font-mono text-sm text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ob-verify-address"
                            className="mb-1 block text-xs font-semibold text-[#D8E5DF]"
                          >
                            Address (copia a NP Notes)
                          </label>
                          <input
                            id="ob-verify-address"
                            type="text"
                            value={notes.address}
                            onChange={(e) => onChangeNotes({ address: e.target.value })}
                            placeholder="Dirección confirmada..."
                            className="min-h-[42px] w-full rounded-xl border border-[#24332D] bg-[#0B0F0E] px-3 text-sm text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#212E29] bg-[#0E1412] px-4 py-3">
                        <p className="mb-1.5 text-[11px] font-semibold text-[#7B9289]">
                          En pantalla / Sistema (Athena & LHV)
                        </p>
                        <ul className="space-y-1 text-xs text-[#C6D6CF]">
                          <li>• Verificar 3 puntos (CPID, Address, Full Name, DOB, Phone)</li>
                          <li>• Clic on Validate Address</li>
                          <li>• Ir a LiveHealthy Visit APP (LHV APP)</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {verifyBranch === 'worried' && (
                    <div className="space-y-3 rounded-2xl border border-amber-500/40 bg-[#111816] p-4 sm:p-6">
                      <p className="text-xs font-semibold text-[#FBBF24]">
                        {lang === 'es'
                          ? '[El miembro está preocupado por la verificación]'
                          : '[Member is worried about verification]'}
                      </p>
                      {scripts.step5Verify.worried.map((line, i) => (
                        <p key={i} className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                          {t(line)}
                        </p>
                      ))}
                    </div>
                  )}

                  {verifyBranch === 'refused' && (
                    <div className="space-y-3 rounded-2xl border border-rose-500/40 bg-[#1B1012] p-4 sm:p-6">
                      <p className="text-xs font-semibold text-[#FCA5A5]">
                        {lang === 'es'
                          ? '[El miembro no verifica su identidad]'
                          : '[Member will not verify]'}
                      </p>
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step5Verify.willNotVerify)}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-xs font-semibold text-[#FCA5A5]">
                          {t(scripts.step5Verify.willNotVerifyTip)}
                        </span>
                        <button
                          type="button"
                          onClick={handleResetAll}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-rose-500/45 bg-[#2A161A] px-3.5 text-xs font-bold text-[#FECACA]"
                        >
                          <PhoneOff className="h-3.5 w-3.5" />
                          <span>Nueva llamada</span>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ===================== STEP 6: RECOMMEND VISIT TYPE ===================== */}
              {step.number === 6 && (
                <>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onChangeVisitMode('inhome')}
                      className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        visitMode === 'inhome'
                          ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                          : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-xs font-semibold">
                        <Home className="h-4 w-4 text-[#34D399]" />
                        <span>1 · In-Home</span>
                      </span>
                      <span className="mt-0.5 text-[11px] opacity-80">
                        Domiciliaria · GEOZONE
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onChangeVisitMode('virtual')}
                      className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        visitMode === 'virtual'
                          ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                          : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-xs font-semibold">
                        <Video className="h-4 w-4 text-[#34D399]" />
                        <span>2 · Virtual (Video)</span>
                      </span>
                      <span className="mt-0.5 text-[11px] opacity-80">
                        ID {prefs.athenaVirtualId} · NJ 1099
                      </span>
                    </button>
                  </div>

                  {visitMode === 'virtual' ? (
                    <div className="space-y-4">
                      <div className="space-y-3 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                        <p className="text-xs font-semibold text-[#34D399]">
                          {lang === 'es'
                            ? 'Si se recomienda una visita virtual'
                            : 'If a virtual visit is recommended'}
                        </p>
                        <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                          {t(scripts.step6VisitType.virtual.pitch)}
                        </p>

                        <div className="grid grid-cols-3 gap-1.5 border-t border-[#1E2A25] pt-3">
                          {(
                            [
                              ['yes', 'Sí tiene equipo'],
                              ['noVirtual', 'No quiere video'],
                              ['njGaIpad', 'NJ/GA sin equipo'],
                            ] as const
                          ).map(([id, label]) => (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setVirtualSubBranch(id)}
                              className={`min-h-[38px] rounded-lg border px-2 text-[11px] font-semibold transition-colors ${
                                virtualSubBranch === id
                                  ? 'border-[#10B981] bg-[#132921] text-[#34D399]'
                                  : 'border-[#24332D] bg-[#0E1412] text-[#9EB2AA] hover:text-[#F3F7F5]'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        {virtualSubBranch === 'yes' && (
                          <p className={`rounded-xl border border-[#10B981]/35 bg-[#0E1D17] p-3.5 text-[#ECFDF5] ${spokenSizeClass}`}>
                            {t(scripts.step6VisitType.virtual.ifYes)}
                          </p>
                        )}
                        {virtualSubBranch === 'noVirtual' && (
                          <div className="space-y-2 rounded-xl border border-amber-500/35 bg-[#1A150B] p-3.5">
                            <p className={`text-[#FEF3C7] ${spokenSizeClass}`}>
                              {t(scripts.step6VisitType.virtual.doesNotWant)}
                            </p>
                            <p className="text-xs text-[#E7D08A]">
                              {t(scripts.step6VisitType.virtual.familyHelpTip)}
                            </p>
                          </div>
                        )}
                        {virtualSubBranch === 'njGaIpad' && (
                          <div className="space-y-2 rounded-xl border border-[#10B981]/35 bg-[#0E1D17] p-3.5">
                            <p className="text-[11px] font-semibold text-[#6EE7B7]">
                              New Jersey & Georgia only — iPad delivery
                            </p>
                            <p className={`text-[#ECFDF5] ${spokenSizeClass}`}>
                              {t(scripts.step6VisitType.virtual.njGaNoDevice)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3.5 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                      <p className="text-xs font-semibold text-[#34D399]">
                        {lang === 'es'
                          ? 'Si se recomienda una visita domiciliaria'
                          : 'If an in-home visit is recommended'}
                      </p>
                      {scripts.step6VisitType.inhome.pitch.map((line, i) => (
                        <p key={i} className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                          {t(line)}
                        </p>
                      ))}

                      <div className="border-t border-[#1E2A25] pt-3">
                        <button
                          type="button"
                          onClick={() => setShowInhomeObjection((v) => !v)}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                            showInhomeObjection
                              ? 'border-amber-500/60 bg-[#1F180B] text-[#FDE68A]'
                              : 'border-[#24332D] bg-[#0E1412] text-[#A3B6AE] hover:text-[#F3F7F5]'
                          }`}
                        >
                          <span>
                            {lang === 'es'
                              ? '[No desea a alguien en su hogar]'
                              : '[Does not want someone in the home]'}
                          </span>
                          {showInhomeObjection ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {showInhomeObjection && (
                          <div className="mt-2.5 space-y-2.5 rounded-xl border border-amber-500/35 bg-[#1A150B] p-3.5">
                            <p className={`text-[#FEF3C7] ${spokenSizeClass}`}>
                              {t(scripts.step6VisitType.inhome.doesNotWant)}
                            </p>
                            <p className="text-xs text-[#E7D08A]">
                              {t(scripts.step6VisitType.inhome.doesNotWantTip)}
                            </p>
                            <button
                              type="button"
                              onClick={() => onChangeVisitMode('virtual')}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#10B981] px-3 text-xs font-bold text-[#051B14]"
                            >
                              <Video className="h-3.5 w-3.5" />
                              <span>Cambiar a Visita Virtual</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-[#212E29] bg-[#0E1412] px-4 py-2.5 text-xs text-[#9EB2AA]">
                    {t(scripts.step6VisitType.rule)}
                  </div>
                </>
              )}

              {/* ===================== STEP 7: VIRTUAL TEST / CONSENT / NP NOTES ===================== */}
              {step.number === 7 && (
                <>
                  {visitMode === 'inhome' ? (
                    <div className="rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                      <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                        {t(scripts.step7Prep.inhomeLead)}
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Official Virtual Link Script */}
                      <div className="space-y-3 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                        <p className="text-xs font-semibold text-[#34D399]">
                          {lang === 'es'
                            ? 'Información adicional · Cita Virtual'
                            : 'Additional for Virtual'}
                        </p>
                        {scripts.step7Prep.virtualLink.map((line, i) => (
                          <p key={i} className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                            {t(line)}
                          </p>
                        ))}
                        <p className="text-xs text-[#9EB2AA]">
                          {t(scripts.step7Prep.virtualLinkTip)}
                        </p>

                        <div className="border-t border-[#1E2A25] pt-2.5">
                          <button
                            type="button"
                            onClick={() => setShowDeviceDelivery((v) => !v)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399] hover:underline"
                          >
                            <span>
                              {showDeviceDelivery ? 'Ocultar' : 'Ver'} guion si es entrega de tableta (NJ/GA)
                            </span>
                            {showDeviceDelivery ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                          {showDeviceDelivery && (
                            <p className={`mt-2 text-[#D8E5DF] ${spokenSizeClass}`}>
                              {t(scripts.step7Prep.deviceDeliveryNote)}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* 1-Tap Copy Athena ID 390284 */}
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#10B981]/40 bg-[#10201A] px-4 py-3">
                        <div>
                          <p className="text-[11px] font-medium text-[#8FA49C]">
                            Athena ID · Virtual Check
                          </p>
                          <p className="font-mono text-lg font-bold text-[#6EE7B7] tabular-nums">
                            {prefs.athenaVirtualId.trim() || '390284'}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#9EB2AA]">
                            Patient ID → Appointment → Send link → Blue link (Yes I hear it / Yes see it)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            void handleCopy(
                              'athena',
                              prefs.athenaVirtualId.trim() || '390284'
                            );
                          }}
                          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-[#10B981] px-4 text-xs font-semibold text-[#051B14] whitespace-nowrap transition-colors hover:bg-[#34D399]"
                        >
                          {copiedKey === 'athena' ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span>ID copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span>Copiar ID</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Concise Printed Telehealth Consent Reminder + Official Outbound Response Branches */}
                      <div className="space-y-3 rounded-xl border border-amber-500/45 bg-[#1F180B] p-4 text-xs text-[#FDE68A]">
                        <div className="flex items-start gap-2.5">
                          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                          <div>
                            <p className="font-semibold text-[#FEF3C7]">
                              Consentimiento de Telesalud — Leer tu hoja impresa (EN / ES)
                            </p>
                            <p className="mt-0.5 leading-snug text-[#E7D08A]">
                              Lee el aviso verbatim impreso y selecciona la respuesta del miembro:
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setConsentOutcome('yes');
                              onChangeNotes({ consent: 'Y' });
                            }}
                            className={`min-h-[36px] rounded-lg border px-2 text-xs font-bold transition-colors ${
                              consentOutcome === 'yes'
                                ? 'border-[#10B981] bg-[#12261F] text-[#34D399]'
                                : 'border-amber-500/30 bg-[#141008] text-[#E7D08A]'
                            }`}
                          >
                            [Sí] Autoriza
                          </button>
                          <button
                            type="button"
                            onClick={() => setConsentOutcome('noReask')}
                            className={`min-h-[36px] rounded-lg border px-2 text-xs font-bold transition-colors ${
                              consentOutcome === 'noReask'
                                ? 'border-amber-400 bg-[#2E220C] text-[#FEF3C7]'
                                : 'border-amber-500/30 bg-[#141008] text-[#E7D08A]'
                            }`}
                          >
                            [No] Re-pedir
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setConsentOutcome('stillNo');
                              onChangeNotes({ consent: 'N' });
                            }}
                            className={`min-h-[36px] rounded-lg border px-2 text-xs font-bold transition-colors ${
                              consentOutcome === 'stillNo'
                                ? 'border-rose-500/70 bg-[#2A1418] text-[#FECACA]'
                                : 'border-amber-500/30 bg-[#141008] text-[#E7D08A]'
                            }`}
                          >
                            [Sigue No]
                          </button>
                        </div>

                        <p className={`rounded-lg bg-[#141008]/90 p-3 text-[#F5FAF7] ${spokenSizeClass}`}>
                          {consentOutcome === 'yes'
                            ? t(scripts.step7Prep.consentYes)
                            : consentOutcome === 'noReask'
                              ? t(scripts.step7Prep.consentNoReask)
                              : t(scripts.step7Prep.consentStillNo)}
                        </p>
                      </div>
                    </>
                  )}

                  {/* Inline NP Questions & Live Y/N Toggles */}
                  <div className="space-y-3 rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
                    <div>
                      <p className="text-xs font-semibold text-[#E2ECE7]">
                        NP Notes · Preguntas rápidas
                      </p>
                      <ol className="mt-1.5 space-y-1 text-xs text-[#C6D6CF]">
                        {NP_QUESTIONS_CUE.map((q) => (
                          <li key={q.num} className="leading-snug">
                            <span className="font-mono font-semibold text-[#34D399] tabular-nums">
                              {q.num}.
                            </span>{' '}
                            <span className="font-semibold text-[#F3F7F5]">
                              {q.label}:
                            </span>{' '}
                            <span>{lang === 'es' ? q.es : q.en}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 border-t border-[#1E2A25] pt-3">
                      <InlineYesNo
                        label="Diabetes"
                        value={notes.diabetes}
                        onChange={(diabetes) => onChangeNotes({ diabetes })}
                      />
                      <InlineYesNo
                        label="Meds"
                        value={notes.medsReminder}
                        onChange={(medsReminder) => onChangeNotes({ medsReminder })}
                      />
                      {visitMode === 'inhome' ? (
                        <>
                          <InlineYesNo
                            label="Pets"
                            value={notes.petsReminder}
                            onChange={(petsReminder) => onChangeNotes({ petsReminder })}
                          />
                          <InlineYesNo
                            label="Parking"
                            value={notes.parking}
                            onChange={(parking) => onChangeNotes({ parking })}
                          />
                        </>
                      ) : (
                        <>
                          <InlineYesNo
                            label="Tech Test"
                            value={notes.techTest}
                            onChange={(techTest) => onChangeNotes({ techTest })}
                          />
                          <InlineYesNo
                            label="Consent"
                            value={notes.consent}
                            onChange={(consent) => onChangeNotes({ consent })}
                          />
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1 rounded-lg border border-[#212E29] bg-[#0B0F0E] p-0.5">
                        {(['AM', 'PM', 'EV'] as PrefTime[]).map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => onChangeNotes({ preferenceTime: slot })}
                            className={`min-h-[32px] rounded-md px-2.5 font-mono text-xs font-semibold transition-colors lg:min-h-[28px] ${
                              notes.preferenceTime === slot
                                ? 'bg-[#10B981] text-[#051B14]'
                                : 'text-[#8FA49C] hover:text-[#F3F7F5]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1">
                        {(['', 'English', 'Spanish'] as const).map((preset) => (
                          <button
                            key={preset || 'omit'}
                            type="button"
                            onClick={() => onChangeNotes({ language: preset })}
                            className={`min-h-[32px] rounded-lg border px-2 text-[11px] font-medium whitespace-nowrap transition-colors lg:min-h-[28px] ${
                              notes.language === preset
                                ? 'border-[#10B981] bg-[#132921] text-[#34D399]'
                                : 'border-[#24332D] bg-[#0B0F0E] text-[#8FA49C] hover:text-[#F3F7F5]'
                            }`}
                          >
                            {preset || 'Sin idioma'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ===================== STEP 8: SCHEDULE IN ATHENA + NP NOTES ===================== */}
              {step.number === 8 && (
                <>
                  <div className="space-y-3 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                    <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                      {t(scripts.step8Schedule.askTime)}
                    </p>
                    <p className="text-xs text-[#9EB2AA]">
                      {t(scripts.step8Schedule.offerTwoTip)}
                    </p>
                    <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                      {t(scripts.step8Schedule.offerTwo)}
                    </p>
                    <div className="border-t border-[#1E2A25] pt-2.5">
                      <button
                        type="button"
                        onClick={() => setShowNeitherWorks((v) => !v)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#FBBF24] hover:underline"
                      >
                        <span>
                          {lang === 'es' ? '[Ninguna funciona]' : '[Neither works]'}
                        </span>
                        {showNeitherWorks ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                      {showNeitherWorks && (
                        <p className={`mt-2 text-[#FEF3C7] ${spokenSizeClass}`}>
                          {t(scripts.step8Schedule.neitherWorks)}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Operational Athena Provider Rules (GEOZONE vs NJ 1099) */}
                  <div className="rounded-xl border border-[#212E29] bg-[#0E1412] px-4 py-3">
                    <p className="mb-1.5 text-[11px] font-semibold text-[#7B9289]">
                      En Athena · {visitMode === 'inhome' ? 'In-Home (GEOZONE)' : 'Virtual (NJ 1099)'}
                    </p>
                    {visitMode === 'inhome' ? (
                      <ul className="space-y-1 text-xs leading-relaxed text-[#C6D6CF]">
                        <li>• In providers Open Mode GEOZONE → Go GEO ZONE provider → find the NP in the area</li>
                        <li>• Offer 2 specific appointments</li>
                        <li>• Si acepta: pegar NP Notes abajo y reconfirmar Phone number</li>
                      </ul>
                    ) : (
                      <ul className="space-y-1 text-xs leading-relaxed text-[#C6D6CF]">
                        <li>• Just find the visits with NJ 1099 providers (no GEOZONE)</li>
                        <li>• Offer 2 specific appointments</li>
                        <li>• Si acepta: pegar NP Notes abajo y reconfirmar Phone number</li>
                      </ul>
                    )}
                  </div>

                  {/* Live NP Notes Copy Card */}
                  <div className="space-y-2 rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#E2ECE7]">
                        NP Notes listas para pegar ({visitMode === 'inhome' ? 'In-Home' : 'Virtual'})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          void handleCopy('npnote', formattedNote);
                        }}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-[#10B981] px-3 text-xs font-semibold text-[#051B14] whitespace-nowrap transition-colors hover:bg-[#34D399]"
                      >
                        {copiedKey === 'npnote' ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copiar Nota</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="w-full overflow-x-hidden rounded-lg border border-[#1E2A25] bg-[#0B0F0E] p-2.5 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap break-words text-[#D8E5DF] select-all">
                      {formattedNote}
                    </pre>
                  </div>
                </>
              )}

              {/* ===================== STEP 9: CONFIRM VISIT ===================== */}
              {step.number === 9 && (
                <div className="space-y-3.5 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                  <p className={`font-semibold text-[#ECFDF5] ${spokenSizeClass}`}>
                    {t(scripts.step9Confirm.header)}
                  </p>
                  <ul className="space-y-1.5 rounded-xl border border-[#212E29] bg-[#0E1412] p-3.5 text-xs text-[#D8E5DF]">
                    {scripts.step9Confirm.recapBullets.map((b, i) => (
                      <li key={i} className="leading-relaxed">
                        • {t(b)}
                      </li>
                    ))}
                    {(notes.address.trim() || notes.phone.trim()) && (
                      <li className="border-t border-[#1C2824] pt-2 font-mono text-[11px] text-[#6EE7B7]">
                        {notes.address.trim() && `Address: ${notes.address.trim()}`}
                        {notes.address.trim() && notes.phone.trim() && ' · '}
                        {notes.phone.trim() && `Phone: ${notes.phone.trim()}`}
                      </li>
                    )}
                  </ul>
                  <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                    {t(scripts.step9Confirm.prepLine)}
                  </p>
                  <div className="rounded-xl border border-[#10B981]/35 bg-[#0E1D17] p-3.5">
                    <p className="mb-1 text-[11px] font-semibold text-[#34D399]">
                      {visitMode === 'inhome'
                        ? lang === 'es'
                          ? 'Para visita domiciliaria (In-Home)'
                          : 'For an in-home visit'
                        : lang === 'es'
                          ? 'Para visita por video (Virtual)'
                          : 'For a video visit'}
                    </p>
                    <p className={`text-[#ECFDF5] ${spokenSizeClass}`}>
                      {visitMode === 'inhome'
                        ? t(scripts.step9Confirm.inhomeReminder)
                        : t(scripts.step9Confirm.virtualReminder)}
                    </p>
                  </div>
                </div>
              )}

              {/* ===================== STEPS 10, 11, 12: COMPACT SYSTEM ACTIONS ===================== */}
              {step.number === 10 && (
                <div className="rounded-2xl border border-[#10B981]/35 bg-[#10201A] p-6 text-center">
                  <p className="text-xs font-medium text-[#7FCDB0]">Acción en sistema</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#ECFDF5]">
                    Mark in LVH APP
                  </p>
                </div>
              )}

              {step.number === 11 && (
                <div className="rounded-2xl border border-[#10B981]/35 bg-[#10201A] p-6 text-center">
                  <p className="text-xs font-medium text-[#7FCDB0]">Acción en sistema</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#ECFDF5]">
                    Add Encounter
                  </p>
                </div>
              )}

              {step.number === 12 && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#10B981]/35 bg-[#10201A] p-6 text-center">
                    <p className="text-xs font-medium text-[#7FCDB0]">Acción en sistema</p>
                    <p className="mt-1.5 font-display text-xl font-bold text-[#ECFDF5]">
                      Fill the form (Big Kahuna)
                    </p>
                  </div>

                  {/* Optional expandable After-Call Work reference from Outbound PDF Step 9 */}
                  <div className="rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
                    <button
                      type="button"
                      onClick={() => setShowAfterCallRef((v) => !v)}
                      className="flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[#D8E5DF]"
                    >
                      <span>Referencia · After-Call Work (Paso 9 del PDF)</span>
                      {showAfterCallRef ? (
                        <ChevronUp className="h-4 w-4 text-[#34D399]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#8FA49C]" />
                      )}
                    </button>
                    {showAfterCallRef && (
                      <ul className="mt-2.5 grid grid-cols-1 gap-1 border-t border-[#1E2A25] pt-2.5 text-xs text-[#A3B6AE] sm:grid-cols-2">
                        {OUTBOUND_AFTER_CALL_WORK.map((item, idx) => (
                          <li key={idx}>• {t(item)}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

              {/* ===================== STEP 13: REMINDER & OFFICIAL CLOSE ===================== */}
              {step.number === 13 && (
                <div className="space-y-3.5 rounded-2xl border border-[#212E29] bg-[#111816] p-4 sm:p-6">
                  <p className="text-xs font-semibold text-[#34D399]">
                    {lang === 'es' ? 'Cierre oficial Outbound' : 'Official Outbound Closing'}
                  </p>
                  <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                    {t(scripts.step13Close.reminderAndChange)}
                  </p>
                  <p className={`text-[#F5FAF7] ${spokenSizeClass}`}>
                    {t(scripts.step13Close.teachBack)}
                  </p>
                  <p className="text-xs text-[#9EB2AA]">
                    {t(scripts.step13Close.teachBackTip)}
                  </p>
                  <p className={`border-t border-[#1E2A25] pt-3 text-[#F5FAF7] ${spokenSizeClass}`}>
                    {t(scripts.step13Close.warmThanks)}
                  </p>
                  <p className="text-xs text-[#9EB2AA]">
                    {t(scripts.step13Close.transferTip)}
                  </p>
                  <p className={`font-semibold text-[#ECFDF5] ${spokenSizeClass}`}>
                    {t(scripts.step13Close.goodbye)}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Bottom Interactive Step Action Bar */}
      {!voicemailActive && (
        <div
          className={`shrink-0 border-t border-[#212E29] bg-[#111816] ${
            laptopMode ? 'px-4 py-2.5' : 'px-4 py-3 lg:px-6'
          }`}
        >
          <div className="mx-auto flex max-w-2xl items-center gap-2.5">
            {prevStep && (
              <button
                type="button"
                onClick={() => onSelectStep(prevStep.number)}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#24332D] bg-[#16201D] px-3.5 text-xs font-semibold text-[#D8E5DF] whitespace-nowrap transition-colors hover:border-[#364D45] hover:text-[#F3F7F5] lg:min-h-[42px]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">Atrás</span>
              </button>
            )}

            {smartNextTarget ? (
              <button
                type="button"
                onClick={() => onSelectStep(smartNextTarget.number)}
                className="flex min-h-[46px] min-w-0 flex-1 items-center justify-between gap-2 rounded-xl bg-[#10B981] px-4 text-sm font-bold text-[#051B14] transition-colors hover:bg-[#34D399] active:scale-[0.99] lg:min-h-[42px]"
              >
                <span className="truncate">
                  Siguiente · {String(smartNextTarget.number).padStart(2, '0')}{' '}
                  {smartNextTarget.shortLabel}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleResetAll}
                className="flex min-h-[46px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 text-sm font-bold text-[#051B14] transition-colors hover:bg-[#34D399] active:scale-[0.99] lg:min-h-[42px]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span className="truncate">Nueva llamada · Volver al Paso 01</span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
