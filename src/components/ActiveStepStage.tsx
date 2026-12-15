import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileText,
  Home,
  RotateCcw,
  Video,
} from 'lucide-react';
import { HipaaVerifyTiles } from './HipaaVerifyTiles';
import { HipaaWorriedDrawer } from './HipaaWorriedDrawer';
import { STEP_FAQ_LINKS, StepFaqLinks } from './StepFaqLinks';
import { NP_QUESTIONS_CUE } from '../data/callGuide';
import {
  CallGuideStep,
  GuidePrefs,
  GuideStepContent,
  Lang,
  NpNotesState,
  PrefTime,
  TextScale,
  VisitMode,
  YesNo,
} from '../types';
import { copyToClipboard, formatNpNotes } from '../utils/npNotes';

interface ActiveStepStageProps {
  steps: CallGuideStep[];
  currentStep: number;
  prefs: GuidePrefs;
  visitMode: VisitMode;
  notes: NpNotesState;
  callResetKey?: number;
  laptopMode?: boolean;
  effectiveTextScale: TextScale;
  onSelectStep: (stepNumber: number) => void;
  onChangeVisitMode: (mode: VisitMode) => void;
  onChangeNotes: (patch: Partial<NpNotesState>) => void;
  onOpenFaq: (faqId?: string) => void;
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

export function ActiveStepStage({
  steps,
  currentStep,
  prefs,
  visitMode,
  notes,
  callResetKey = 0,
  laptopMode = false,
  effectiveTextScale,
  onSelectStep,
  onChangeVisitMode,
  onChangeNotes,
  onOpenFaq,
  onResetCall,
}: ActiveStepStageProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const [showOptionalAddress, setShowOptionalAddress] = useState(false);

  useEffect(() => {
    setShowOptionalAddress(false);
  }, [callResetKey]);

  const lang: Lang = prefs.lang;
  const step = steps.find((s) => s.number === currentStep) ?? steps[0];
  const prevStep = steps.find((s) => s.number === currentStep - 1) ?? null;
  const nextStep = steps.find((s) => s.number === currentStep + 1) ?? null;

  const content: GuideStepContent = useMemo(() => {
    if (step.shared) return step.shared;
    return (visitMode === 'inhome' ? step.inhome : step.virtual) ?? {};
  }, [step, visitMode]);

  const formattedNote = useMemo(
    () => formatNpNotes(visitMode, notes),
    [visitMode, notes]
  );

  // Keyboard shortcuts for fast live-call navigation (disabled when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowRight' && nextStep) {
        e.preventDefault();
        onSelectStep(nextStep.number);
      } else if (e.key === 'ArrowLeft' && prevStep) {
        e.preventDefault();
        onSelectStep(prevStep.number);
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
  }, [currentStep, nextStep, prevStep, onSelectStep, onChangeVisitMode]);

  const handleCopyAthenaId = async () => {
    const ok = await copyToClipboard(prefs.athenaVirtualId.trim() || '390284');
    if (ok) {
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1500);
    }
  };

  const handleCopyNpNote = async () => {
    const ok = await copyToClipboard(formattedNote);
    if (ok) {
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 1600);
    }
  };

  const progressPct = Math.round((currentStep / steps.length) * 100);
  const spokenSizeClass = SPOKEN_CLASSES[effectiveTextScale];
  const isBranchStep = Boolean(step.inhome || step.virtual);

  return (
    <section
      aria-label={`Paso ${step.number}: ${step.title}`}
      className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#0B0F0E]"
    >
      {/* Top Progress Bar + Step Header */}
      <div
        className={`shrink-0 border-b border-[#212E29] bg-[#0E1412] ${
          laptopMode ? 'px-4 py-2.5' : 'px-4 py-3 lg:px-6 lg:py-3.5'
        }`}
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#8FA49C]">
              <span className="font-mono font-bold text-[#34D399] tabular-nums">
                Paso {String(step.number).padStart(2, '0')} de {steps.length}
              </span>
              {isBranchStep && (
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
              {step.title}
            </h1>
          </div>

          <span className="shrink-0 font-mono text-xs font-medium text-[#6E857C] tabular-nums">
            {progressPct}%
          </span>
        </div>

        {/* Thin continuous progress bar */}
        <div className="mx-auto mt-2.5 h-1 max-w-2xl overflow-hidden rounded-full bg-[#1C2824]">
          <div
            className="h-full rounded-full bg-[#10B981] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Scrollable Active Stage Content */}
      <div
        className={`cockpit-scroll min-h-0 flex-1 overflow-y-auto ${
          laptopMode ? 'px-4 py-4' : 'px-4 py-5 lg:px-7 lg:py-6'
        }`}
      >
        <div className="mx-auto max-w-2xl space-y-4">
          {/* STEP 6 SPECIAL: Interactive Branch Selector (In-Home vs Virtual) */}
          {step.number === 6 && (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeVisitMode('inhome')}
                className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  visitMode === 'inhome'
                    ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                    : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43] hover:text-[#F3F7F5]'
                }`}
              >
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <Home className="h-4 w-4 text-[#34D399]" />
                  <span>1 · In-Person (In-Home)</span>
                </span>
                <span className="mt-0.5 text-[11px] opacity-80">
                  Visita a domicilio · GEOZONE
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeVisitMode('virtual')}
                className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  visitMode === 'virtual'
                    ? 'border-[#10B981] bg-[#12261F] text-[#ECFDF5]'
                    : 'border-[#24332D] bg-[#111816] text-[#9EB2AA] hover:border-[#354B43] hover:text-[#F3F7F5]'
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
          )}

          {/* Primary Spoken Dialogue Card */}
          {content.spoken && content.spoken.length > 0 && (
            <div
              className={`rounded-2xl border border-[#212E29] bg-[#111816] ${
                laptopMode ? 'p-4' : 'p-4 sm:p-6'
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#7B9289]">
                <span className="font-medium">
                  {lang === 'es' ? 'Diálogo en español' : 'Spoken script (English)'}
                </span>
                {step.number === 1 && (
                  <span className="font-mono text-[11px] text-[#34D399]">
                    {prefs.agentName}
                  </span>
                )}
              </div>
              <div className="space-y-3.5">
                {content.spoken.map((line, idx) => (
                  <p
                    key={idx}
                    className={`font-normal text-[#F5FAF7] ${spokenSizeClass}`}
                  >
                    {lang === 'es' ? line.es : line.en}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Compact System Action Highlight (Steps 10, 11, 12) */}
          {step.isCompactAction && content.actions && content.actions.length > 0 && (
            <div className="rounded-2xl border border-[#10B981]/35 bg-[#10201A] p-5 text-center sm:p-6">
              <p className="text-xs font-medium text-[#7FCDB0]">
                Acción en sistema
              </p>
              <p className="mt-1.5 font-display text-xl font-bold text-[#ECFDF5]">
                {content.actions[0]}
              </p>
            </div>
          )}

          {/* Step 2 HIPAA: 5 Illustrated Optional Clickable Verification Options */}
          {step.number === 2 && (
            <HipaaVerifyTiles lang={lang} resetKey={callResetKey} />
          )}

          {/* Step 2 Inline Phone Input synced straight to NP Notes */}
          {step.inlineField === 'phone' && (
            <div className="rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
              <label
                htmlFor="stage-hipaa-phone"
                className="mb-1.5 block text-xs font-semibold text-[#D8E5DF]"
              >
                Phone (se copia automático a NP Notes)
              </label>
              <input
                id="stage-hipaa-phone"
                type="tel"
                value={notes.phone}
                onChange={(e) => onChangeNotes({ phone: e.target.value })}
                placeholder="Pega o escribe el teléfono del miembro..."
                className="min-h-[44px] w-full rounded-xl border border-[#24332D] bg-[#0B0F0E] px-3.5 font-mono text-sm text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none"
              />
            </div>
          )}

          {/* Step 2 HIPAA: Discreet collapsible objection ONLY if member is worried */}
          {step.number === 2 && (
            <HipaaWorriedDrawer
              lang={lang}
              effectiveTextScale={effectiveTextScale}
              resetKey={callResetKey}
              onResetCall={onResetCall}
            />
          )}

          {/* Step 3 Address: Informative cue with optional expandable input */}
          {step.inlineField === 'address' && (
            <div className="rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#D8E5DF]">
                  {lang === 'es'
                    ? 'Solo pide al miembro confirmar su dirección y haz clic en Validate Address.'
                    : 'Simply ask the member to confirm their address and click Validate Address.'}
                </p>
                <button
                  type="button"
                  onClick={() => setShowOptionalAddress((v) => !v)}
                  className="inline-flex min-h-[30px] shrink-0 items-center rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 text-[11px] font-semibold text-[#34D399] whitespace-nowrap transition-colors hover:border-[#10B981]/50"
                >
                  {showOptionalAddress || notes.address.trim()
                    ? 'Ocultar campo'
                    : '+ Anotar dirección (opcional)'}
                </button>
              </div>

              {(showOptionalAddress || notes.address.trim().length > 0) && (
                <div className="mt-2.5">
                  <input
                    id="stage-confirm-address"
                    type="text"
                    aria-label="Dirección opcional para NP Notes"
                    value={notes.address}
                    onChange={(e) => onChangeNotes({ address: e.target.value })}
                    placeholder="Opcional: pega la dirección si quieres incluirla en NP Notes..."
                    className="min-h-[42px] w-full rounded-xl border border-[#24332D] bg-[#0B0F0E] px-3.5 text-sm text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* Step 7 Virtual: 1-Tap Athena Virtual Check ID Copy */}
          {content.showAthenaIdCopy && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#10B981]/40 bg-[#10201A] px-4 py-3">
              <div>
                <p className="text-[11px] font-medium text-[#8FA49C]">
                  Athena ID · Virtual Check
                </p>
                <p className="font-mono text-lg font-bold text-[#6EE7B7] tabular-nums">
                  {prefs.athenaVirtualId.trim() || '390284'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  void handleCopyAthenaId();
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-[#10B981] px-4 text-xs font-semibold text-[#051B14] whitespace-nowrap transition-colors hover:bg-[#34D399]"
              >
                {copiedId ? (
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
          )}

          {/* Step 7 Virtual: Concise Printed Consent Reminder (no verbose consent text) */}
          {content.showConsentReminder && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/45 bg-[#1F180B] px-4 py-3 text-xs text-[#FDE68A]">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
              <div>
                <p className="font-semibold text-[#FEF3C7]">
                  2. Consent — Leer tu hoja impresa de Telehealth Consent (EN / ES)
                </p>
                <p className="mt-0.5 leading-snug text-[#E7D08A]">
                  Lee el consentimiento impreso al miembro y deja marcado{' '}
                  <span className="font-mono font-semibold text-[#FEF3C7]">
                    Consent: Y
                  </span>{' '}
                  abajo.
                </p>
              </div>
            </div>
          )}

          {/* Step 7 Interactive NP Questions + Inline Y/N Toggles */}
          {content.showNpQuestionsCue && (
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
                      onChange={(petsReminder) =>
                        onChangeNotes({ petsReminder })
                      }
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

              {/* Quick AM/PM/EV & Language row */}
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
          )}

          {/* Step 8 Special: Live 1-Tap Copy NP Notes right when offering/booking the slot */}
          {step.number === 8 && (
            <div className="space-y-2 rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#E2ECE7]">
                  NP Notes listas para pegar si acepta ({visitMode === 'inhome' ? 'In-Home' : 'Virtual'})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void handleCopyNpNote();
                  }}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-[#10B981] px-3 text-xs font-semibold text-[#051B14] whitespace-nowrap transition-colors hover:bg-[#34D399]"
                >
                  {copiedNote ? (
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
          )}

          {/* Operational Action Instructions (for non-compact steps) */}
          {!step.isCompactAction &&
            content.actions &&
            content.actions.length > 0 && (
              <div className="rounded-xl border border-[#212E29] bg-[#0E1412] px-4 py-3">
                <p className="mb-1.5 text-[11px] font-semibold text-[#7B9289]">
                  En pantalla / Sistema
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#C6D6CF]">
                  {content.actions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]/75"
                      />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Warning Note (e.g. Never say cash) */}
          {content.warningNote && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-[#1F180B] px-3.5 py-2.5 text-xs font-medium text-[#FDE68A]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
              <span>{content.warningNote}</span>
            </div>
          )}

          {/* Contextual Related FAQ Mini-Links (Inline preview + deep link to FAQs panel) */}
          {step.number === 3 && (
            <StepFaqLinks
              items={STEP_FAQ_LINKS.address}
              lang={lang}
              prefs={prefs}
              callDirection="inbound"
              resetKey={`${step.number}-${callResetKey}`}
              onOpenInFaqPanel={onOpenFaq}
            />
          )}
          {step.number === 5 && (
            <StepFaqLinks
              items={STEP_FAQ_LINKS.reward}
              lang={lang}
              prefs={prefs}
              callDirection="inbound"
              title={
                lang === 'es'
                  ? 'Preguntas frecuentes sobre los $150'
                  : 'Related $150 Reward FAQs'
              }
              resetKey={`${step.number}-${callResetKey}`}
              onOpenInFaqPanel={onOpenFaq}
            />
          )}
          {step.number === 6 && (
            <StepFaqLinks
              items={
                visitMode === 'inhome'
                  ? STEP_FAQ_LINKS.visitInhome
                  : STEP_FAQ_LINKS.visitVirtual
              }
              lang={lang}
              prefs={prefs}
              callDirection="inbound"
              resetKey={`${step.number}-${visitMode}-${callResetKey}`}
              onOpenInFaqPanel={onOpenFaq}
            />
          )}
          {step.number === 7 && (
            <StepFaqLinks
              items={STEP_FAQ_LINKS.prepAndConsent}
              lang={lang}
              prefs={prefs}
              callDirection="inbound"
              resetKey={`${step.number}-${callResetKey}`}
              onOpenInFaqPanel={onOpenFaq}
            />
          )}
          {(step.number === 9 || step.number === 13) && (
            <StepFaqLinks
              items={STEP_FAQ_LINKS.confirmAndReminder}
              lang={lang}
              prefs={prefs}
              callDirection="inbound"
              resetKey={`${step.number}-${callResetKey}`}
              onOpenInFaqPanel={onOpenFaq}
            />
          )}
        </div>
      </div>

      {/* Bottom Interactive Step Action Bar */}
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

          {nextStep ? (
            <button
              type="button"
              onClick={() => onSelectStep(nextStep.number)}
              className="flex min-h-[46px] min-w-0 flex-1 items-center justify-between gap-2 rounded-xl bg-[#10B981] px-4 text-sm font-bold text-[#051B14] transition-colors hover:bg-[#34D399] active:scale-[0.99] lg:min-h-[42px]"
            >
              <span className="truncate">
                Siguiente · {String(nextStep.number).padStart(2, '0')}{' '}
                {nextStep.shortLabel}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetCall}
              className="flex min-h-[46px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 text-sm font-bold text-[#051B14] transition-colors hover:bg-[#34D399] active:scale-[0.99] lg:min-h-[42px]"
            >
              <RotateCcw className="h-4 w-4 shrink-0" />
              <span className="truncate">Nueva llamada · Volver al Paso 01</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
