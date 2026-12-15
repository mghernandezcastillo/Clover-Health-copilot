import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { NpNotesState, PrefTime, VisitMode, YesNo } from '../types';
import { copyToClipboard, formatNpNotes } from '../utils/npNotes';

interface NpNotesGeneratorProps {
  visitMode: VisitMode;
  notes: NpNotesState;
  onChangeNotes: (patch: Partial<NpNotesState>) => void;
  onResetCall: () => void;
}

interface YesNoToggleProps {
  label: string;
  value: YesNo;
  onChange: (val: YesNo) => void;
}

function YesNoToggle({ label, value, onChange }: YesNoToggleProps) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#212E29] bg-[#0E1412] px-2.5 py-1.5">
      <span className="truncate text-xs font-medium text-[#D1DDD8]">{label}</span>
      <div className="flex shrink-0 items-center gap-1 rounded-md bg-[#16201D] p-0.5">
        {(['Y', 'N'] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`min-h-[32px] min-w-[34px] rounded px-2 text-xs font-mono font-semibold transition-colors lg:min-h-[26px] lg:min-w-[28px] ${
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

export function NpNotesGenerator({
  visitMode,
  notes,
  onChangeNotes,
  onResetCall,
}: NpNotesGeneratorProps) {
  const [copied, setCopied] = useState(false);

  const formattedNote = useMemo(
    () => formatNpNotes(visitMode, notes),
    [visitMode, notes]
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(formattedNote);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Header + Copy / Reset actions */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-sm font-bold text-[#F3F7F5]">
            NP Notes · {visitMode === 'inhome' ? 'In-Home' : 'Virtual'}
          </h2>
          <p className="text-[11px] text-[#8FA49C]">
            1. Diabetic · 2. Meds · 3. Language
          </p>
        </div>
        <button
          type="button"
          onClick={onResetCall}
          title="Limpiar campos para nueva llamada"
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#24332D] bg-[#16201D] px-2.5 text-xs font-medium text-[#D1DDD8] whitespace-nowrap transition-colors hover:border-[#364D45] hover:text-[#F3F7F5] lg:min-h-[32px]"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          <span>Limpiar</span>
        </button>
      </div>

      {/* Live Preview + 1-Tap Copy */}
      <div className="space-y-2">
        <pre className="w-full overflow-x-hidden rounded-xl border border-[#24332D] bg-[#0B0F0E] p-3 font-mono text-[12px] leading-relaxed whitespace-pre-wrap break-words text-[#E2ECE7] select-all">
          {formattedNote}
        </pre>
        <button
          type="button"
          onClick={() => {
            void handleCopy();
          }}
          className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition-colors active:scale-[0.99] ${
            copied
              ? 'bg-[#34D399] text-[#051B14]'
              : 'bg-[#10B981] text-[#051B14] hover:bg-[#34D399]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0" />
              <span>Nota copiada para Athena</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" />
              <span>Copiar NP Notes</span>
            </>
          )}
        </button>
      </div>

      {/* Phone & Address Fields */}
      <div className="space-y-2">
        <div>
          <label
            htmlFor="np-phone"
            className="mb-1 block text-[11px] font-medium text-[#8FA49C]"
          >
            Phone
          </label>
          <input
            id="np-phone"
            type="tel"
            value={notes.phone}
            onChange={(e) => onChangeNotes({ phone: e.target.value })}
            placeholder="Ej. 555-234-5678"
            className="min-h-[42px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-3 font-mono text-xs text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none lg:min-h-[36px]"
          />
        </div>

        <div>
          <label
            htmlFor="np-address"
            className="mb-1 block text-[11px] font-medium text-[#8FA49C]"
          >
            Address
          </label>
          <input
            id="np-address"
            type="text"
            value={notes.address}
            onChange={(e) => onChangeNotes({ address: e.target.value })}
            placeholder="Dirección confirmada"
            className="min-h-[42px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-3 text-xs text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none lg:min-h-[36px]"
          />
        </div>
      </div>

      {/* Quick Y/N Toggles */}
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <YesNoToggle
          label="Diabetes"
          value={notes.diabetes}
          onChange={(diabetes) => onChangeNotes({ diabetes })}
        />
        <YesNoToggle
          label="Meds reminder"
          value={notes.medsReminder}
          onChange={(medsReminder) => onChangeNotes({ medsReminder })}
        />
        {visitMode === 'inhome' ? (
          <>
            <YesNoToggle
              label="Pets reminder"
              value={notes.petsReminder}
              onChange={(petsReminder) => onChangeNotes({ petsReminder })}
            />
            <YesNoToggle
              label="Parking"
              value={notes.parking}
              onChange={(parking) => onChangeNotes({ parking })}
            />
          </>
        ) : (
          <>
            <YesNoToggle
              label="Tech Test"
              value={notes.techTest}
              onChange={(techTest) => onChangeNotes({ techTest })}
            />
            <YesNoToggle
              label="Consent"
              value={notes.consent}
              onChange={(consent) => onChangeNotes({ consent })}
            />
          </>
        )}
        <YesNoToggle
          label="Virtual Reminder"
          value={notes.virtualReminder}
          onChange={(virtualReminder) => onChangeNotes({ virtualReminder })}
        />
      </div>

      {/* Preference Time: AM / PM / EV */}
      <div className="space-y-1.5">
        <span className="block text-[11px] font-medium text-[#8FA49C]">
          Preference time
        </span>
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-1">
          {(['AM', 'PM', 'EV'] as PrefTime[]).map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => onChangeNotes({ preferenceTime: slot })}
              className={`min-h-[38px] rounded-lg font-mono text-xs font-semibold transition-colors lg:min-h-[32px] ${
                notes.preferenceTime === slot
                  ? 'bg-[#10B981] text-[#051B14]'
                  : 'text-[#8FA49C] hover:bg-[#16201D] hover:text-[#F3F7F5]'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* Language quick selector */}
      <div className="space-y-1.5">
        <span className="block text-[11px] font-medium text-[#8FA49C]">
          Language (opcional en la nota)
        </span>
        <div className="flex items-center gap-1.5">
          {(['', 'English', 'Spanish'] as const).map((preset) => {
            const active = notes.language === preset;
            return (
              <button
                key={preset || 'none'}
                type="button"
                onClick={() => onChangeNotes({ language: preset })}
                className={`min-h-[36px] shrink-0 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-colors lg:min-h-[30px] ${
                  active
                    ? 'border-[#10B981] bg-[#132921] text-[#34D399]'
                    : 'border-[#24332D] bg-[#0E1412] text-[#8FA49C] hover:text-[#F3F7F5]'
                }`}
              >
                {preset || 'Omitir'}
              </button>
            );
          })}
          <input
            type="text"
            value={
              notes.language === 'English' || notes.language === 'Spanish'
                ? ''
                : notes.language
            }
            onChange={(e) => onChangeNotes({ language: e.target.value })}
            placeholder="Otro..."
            aria-label="Otro idioma"
            className="min-h-[36px] min-w-0 flex-1 rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 text-xs text-[#F3F7F5] placeholder:text-[#556B63] focus:border-[#10B981] focus:outline-none lg:min-h-[30px]"
          />
        </div>
      </div>
    </div>
  );
}
