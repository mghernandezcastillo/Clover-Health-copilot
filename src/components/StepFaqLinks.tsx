import { useEffect, useState } from 'react';
import { ExternalLink, HelpCircle, X } from 'lucide-react';
import { FAQ_ENTRIES, VISIT_EXAM_EXAMPLES } from '../data/faqs';
import { CallDirection, GuidePrefs, Lang } from '../types';

export interface ContextualFaqLink {
  faqId: string;
  labelEs: string;
  labelEn: string;
}

export const STEP_FAQ_LINKS = {
  reward: [
    { faqId: 'faq-reward-when', labelEs: '¿Cuándo llega?', labelEn: 'When received?' },
    { faqId: 'faq-reward-where', labelEs: '¿Dónde se usa?', labelEn: 'Where to use?' },
    { faqId: 'faq-reward-missing', labelEs: '¿No llegó (>90d)?', labelEn: 'Missing (>90d)?' },
    { faqId: 'faq-pcp-livehealthy-reward', labelEs: '¿Cuenta con PCP?', labelEn: 'PCP count?' },
    { faqId: 'faq-spouse-both-reward', labelEs: '¿Cónyuge + $150?', labelEn: 'Spouse $150?' },
  ],
  address: [
    {
      faqId: 'faq-one-time-address',
      labelEs: '¿Dirección temporal?',
      labelEn: 'Temporary address?',
    },
  ],
  visitInhome: [
    { faqId: 'faq-what-happens', labelEs: '¿Qué revisan / vitales?', labelEn: 'Vitals & checks?' },
    { faqId: 'faq-who-meet', labelEs: '¿Con quién me reúno?', labelEn: 'Who visits?' },
    { faqId: 'faq-pets', labelEs: 'Mascotas', labelEn: 'Pets' },
    { faqId: 'faq-no-one-in-home', labelEs: 'Nadie en casa', labelEn: 'No one in home' },
    { faqId: 'faq-how-know-provider', labelEs: '¿Cómo sé que es Clover?', labelEn: 'Clover ID/uniform?' },
  ],
  visitVirtual: [
    { faqId: 'faq-how-video-work', labelEs: '¿Cómo funciona video?', labelEn: 'How video works?' },
    { faqId: 'faq-not-know-video', labelEs: 'No sé usar video', labelEn: 'Tech help?' },
    { faqId: 'faq-no-device', labelEs: 'Sin dispositivo', labelEn: 'No device?' },
    { faqId: 'faq-who-meet', labelEs: '¿Con quién me reúno?', labelEn: 'Who joins?' },
    { faqId: 'faq-what-happens', labelEs: '¿Qué revisan?', labelEn: 'What happens?' },
  ],
  prepAndConsent: [
    { faqId: 'faq-share-doctor', labelEs: '¿Comparten con mi doctor?', labelEn: 'Shared with PCP?' },
    { faqId: 'faq-caregiver', labelEs: '¿Puede estar un familiar?', labelEn: 'Caregiver join?' },
    { faqId: 'faq-accessibility', labelEs: 'Idioma / accesibilidad', labelEn: 'Language / access' },
  ],
  confirmAndReminder: [
    { faqId: 'faq-prepare', labelEs: '¿Qué debo preparar?', labelEn: 'What to prepare?' },
    { faqId: 'faq-change-cancel', labelEs: 'Cambiar / cancelar', labelEn: 'Change / cancel?' },
    {
      faqId: 'faq-nurse-name-exact-time',
      labelEs: '¿Nombre u hora del NP?',
      labelEn: 'NP name / exact time?',
    },
  ],
  outboundConcerns: [
    { faqId: 'faq-already-doctor', labelEs: 'Ya ve a su médico', labelEn: 'Already sees doctor' },
    { faqId: 'faq-feel-fine', labelEs: 'Se siente bien', labelEn: 'Feels healthy' },
    { faqId: 'faq-no-one-in-home', labelEs: 'Nadie en su hogar', labelEn: 'No one in home' },
    { faqId: 'faq-no-device', labelEs: 'No video / sin equipo', labelEn: 'No video / device' },
    { faqId: 'faq-how-long', labelEs: 'Está muy ocupado', labelEn: 'Too busy (30 min)' },
    { faqId: 'faq-really-clover', labelEs: 'No confía en llamada', labelEn: 'Does not trust call' },
    { faqId: 'faq-what-happens', labelEs: 'No entiende la visita', labelEn: 'What happens?' },
  ],
} as const;

interface StepFaqLinksProps {
  items: readonly ContextualFaqLink[];
  lang: Lang;
  prefs: GuidePrefs;
  callDirection: CallDirection;
  title?: string;
  resetKey?: string | number;
  onOpenInFaqPanel: (faqId: string) => void;
}

export function StepFaqLinks({
  items,
  lang,
  prefs,
  callDirection,
  title,
  resetKey,
  onOpenInFaqPanel,
}: StepFaqLinksProps) {
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  useEffect(() => {
    setActiveFaqId(null);
  }, [resetKey]);

  const activeEntry = activeFaqId
    ? FAQ_ENTRIES.find((f) => f.id === activeFaqId) ?? null
    : null;

  const activeCallback =
    callDirection === 'outbound'
      ? prefs.outboundCallbackNumber.trim()
      : prefs.ourNumber.trim().startsWith('1-')
        ? prefs.ourNumber.trim()
        : `1-${prefs.ourNumber.trim()}`;

  const formatPhone = (text: string) =>
    text.replace(/1-888-778-1478 \(TTY 711\)/g, activeCallback);

  return (
    <div className="space-y-2 rounded-xl border border-[#212E29] bg-[#0E1412] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7B9289]">
          <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
          <span>
            {title ??
              (lang === 'es'
                ? 'FAQs relacionadas (clic para ver aquí)'
                : 'Related FAQs (tap to view inline)')}
          </span>
        </span>
        {activeEntry && (
          <button
            type="button"
            onClick={() => setActiveFaqId(null)}
            aria-label="Cerrar respuesta rápida"
            className="flex h-6 w-6 items-center justify-center rounded text-[#8FA49C] hover:text-[#F3F7F5]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Compact link buttons */}
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const isOpen = activeFaqId === item.faqId;
          return (
            <button
              key={item.faqId}
              type="button"
              onClick={() =>
                setActiveFaqId((prev) => (prev === item.faqId ? null : item.faqId))
              }
              aria-expanded={isOpen}
              className={`min-h-[30px] rounded-lg border px-2.5 text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                isOpen
                  ? 'border-[#10B981] bg-[#12261F] text-[#34D399]'
                  : 'border-[#24332D] bg-[#0B0F0E] text-[#A9BEB5] hover:border-[#364D45] hover:text-[#F3F7F5]'
              }`}
            >
              {lang === 'es' ? item.labelEs : item.labelEn}
            </button>
          );
        })}
      </div>

      {/* Inline expandable answer + direct link to full FAQs panel */}
      {activeEntry && (
        <div className="space-y-2 rounded-xl border border-[#10B981]/35 bg-[#111816] p-3 text-xs">
          <p className="font-semibold text-[#ECFDF5]">
            {lang === 'es' ? activeEntry.questionEs : activeEntry.questionEn}
          </p>
          <p className="text-[13.5px] leading-relaxed text-[#E7F0EC]">
            {formatPhone(
              lang === 'es' ? activeEntry.answerEs : activeEntry.answerEn
            )}
          </p>

          {activeEntry.id === 'faq-what-happens' && (
            <div className="space-y-1.5 rounded-lg border border-[#10B981]/25 bg-[#0D1A15] p-2.5 text-[11.5px]">
              {VISIT_EXAM_EXAMPLES.map((group) => (
                <div key={group.id}>
                  <p className="font-semibold text-[#34D399]">
                    {lang === 'es' ? group.titleEs : group.titleEn}
                  </p>
                  <p className="text-[#D8E5DF]">
                    {(lang === 'es' ? group.itemsEs : group.itemsEn).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          )}

          {(lang === 'es' ? activeEntry.tipEs : activeEntry.tipEn) && (
            <p className="text-[11px] leading-snug text-[#9AB0A7]">
              <strong className="text-[#FBBF24]">Nota: </strong>
              {lang === 'es' ? activeEntry.tipEs : activeEntry.tipEn}
            </p>
          )}

          <div className="flex justify-end border-t border-[#1D2824] pt-2">
            <button
              type="button"
              onClick={() => onOpenInFaqPanel(activeEntry.id)}
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#34D399] hover:underline"
            >
              <span>
                {lang === 'es' ? 'Abrir en panel FAQs' : 'Open in FAQs panel'}
              </span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
