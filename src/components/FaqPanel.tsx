import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { FAQ_ENTRIES, QUICK_FAQ_CHIPS, VISIT_EXAM_EXAMPLES } from '../data/faqs';
import { CallDirection, FaqCategory, GuidePrefs, Lang } from '../types';

interface FaqPanelProps {
  lang: Lang;
  prefs: GuidePrefs;
  callDirection?: CallDirection;
  focusedFaq?: { id: string; nonce: number } | null;
}

export function FaqPanel({
  lang,
  prefs,
  callDirection = 'inbound',
  focusedFaq = null,
}: FaqPanelProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>('faq-what-happens');

  useEffect(() => {
    if (!focusedFaq?.id) return;
    setCategory('all');
    setQuery('');
    setOpenId(focusedFaq.id);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`faq-panel-item-${focusedFaq.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }, [focusedFaq]);

  const activeCallback =
    callDirection === 'outbound'
      ? prefs.outboundCallbackNumber.trim()
      : prefs.ourNumber.trim().startsWith('1-')
        ? prefs.ourNumber.trim()
        : `1-${prefs.ourNumber.trim()}`;

  const replacePhone = (text: string) =>
    text.replace(/1-888-778-1478 \(TTY 711\)/g, activeCallback);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ENTRIES.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.questionEn.toLowerCase().includes(q) ||
        item.questionEs.toLowerCase().includes(q) ||
        item.answerEn.toLowerCase().includes(q) ||
        item.answerEs.toLowerCase().includes(q) ||
        (item.tipEn?.toLowerCase().includes(q) ?? false) ||
        (item.tipEs?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [category, query]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {/* Search input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E857C]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'es'
              ? 'Buscar $150, vitales, mascotas, doctor, video...'
              : 'Search $150, vitals, pets, doctor, video...'
          }
          className="min-h-[42px] w-full rounded-xl border border-[#24332D] bg-[#0B0F0E] pl-9 pr-9 text-xs text-[#F3F7F5] placeholder:text-[#5B7068] focus:border-[#10B981] focus:outline-none lg:min-h-[38px]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Limpiar búsqueda"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#8FA49C] hover:text-[#F3F7F5]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Category tabs */}
      <div className="grid grid-cols-5 gap-1 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-1">
        {(
          [
            ['all', lang === 'es' ? 'Todas' : 'All'],
            ['general', 'CCV'],
            ['visit-types', lang === 'es' ? 'Visitas' : 'Visits'],
            ['rewards', '$150'],
            ['scheduling', lang === 'es' ? 'Agenda' : 'Sched'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setCategory(id)}
            className={`min-h-[34px] truncate rounded-lg px-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors lg:min-h-[30px] ${
              category === id
                ? 'bg-[#10B981] text-[#051B14]'
                : 'text-[#8FA49C] hover:text-[#F3F7F5]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1-tap quick jumps */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible">
        {QUICK_FAQ_CHIPS.map((chip) => {
          const isSelected = openId === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
                setOpenId(chip.id);
              }}
              className={`min-h-[32px] shrink-0 rounded-lg border px-2.5 text-[11px] font-medium whitespace-nowrap transition-colors lg:min-h-[28px] ${
                isSelected
                  ? 'border-[#10B981]/60 bg-[#12261F] text-[#34D399]'
                  : 'border-[#24332D] bg-[#0E1412] text-[#9CAFA7] hover:border-[#364D45] hover:text-[#F3F7F5]'
              }`}
            >
              {lang === 'es' ? chip.labelEs : chip.labelEn}
            </button>
          );
        })}
      </div>

      {/* FAQ accordion list */}
      <div className="divide-y divide-[#212E29] border-t border-[#212E29]">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#6E857C]">
            {lang === 'es'
              ? 'No se encontraron preguntas para esa búsqueda.'
              : 'No matching FAQs found.'}
          </p>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            const question = lang === 'es' ? item.questionEs : item.questionEn;
            const answer = replacePhone(lang === 'es' ? item.answerEs : item.answerEn);
            const tip = lang === 'es' ? item.tipEs : item.tipEn;

            return (
              <div
                key={item.id}
                id={`faq-panel-item-${item.id}`}
                className="py-2.5"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[40px] w-full items-center justify-between gap-2 text-left lg:min-h-[32px]"
                >
                  <span className="text-[13px] font-semibold leading-snug text-[#F3F7F5]">
                    {question}
                  </span>
                  <span className="shrink-0 text-[#6E857C]">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#34D399]" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-2 space-y-2">
                    <p className="rounded-xl border border-[#212E29] bg-[#0E1412] p-3 text-[13.5px] leading-relaxed text-[#E7F0EC]">
                      {answer}
                    </p>

                    {item.id === 'faq-what-happens' && (
                      <div className="space-y-2 rounded-xl border border-[#10B981]/30 bg-[#0D1A15] p-3 text-xs">
                        {VISIT_EXAM_EXAMPLES.map((group) => (
                          <div key={group.id}>
                            <p className="font-semibold text-[#34D399]">
                              {lang === 'es' ? group.titleEs : group.titleEn}
                            </p>
                            <p className="mt-0.5 leading-snug text-[#D8E5DF]">
                              {(lang === 'es' ? group.itemsEs : group.itemsEn).join(' · ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {tip && (
                      <p className="text-[11.5px] leading-snug text-[#9AB0A7]">
                        <strong className="text-[#FBBF24]">Nota: </strong>
                        {tip}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
