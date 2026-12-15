import { useState } from 'react';
import { Check, Copy, Pencil } from 'lucide-react';
import { CallDirection, GuidePrefs } from '../types';
import { copyToClipboard } from '../utils/npNotes';

interface QuickNumbersPanelProps {
  prefs: GuidePrefs;
  callDirection?: CallDirection;
  onOpenSettings: () => void;
}

export function QuickNumbersPanel({
  prefs,
  callDirection = 'inbound',
  onOpenSettings,
}: QuickNumbersPanelProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const numbers =
    callDirection === 'outbound'
      ? [
          {
            key: 'athena',
            label: 'Athena ID · Virtual Check',
            display: prefs.athenaVirtualId,
            copyValue: prefs.athenaVirtualId,
            highlight: true,
          },
          {
            key: 'ob-callback',
            label: 'Outbound Callback (Cambios / Voicemail)',
            display: prefs.outboundCallbackNumber,
            copyValue: prefs.outboundCallbackNumber
              .replace(/\s*\(TTY\s*711\)/i, '')
              .trim(),
            highlight: false,
          },
          {
            key: 'ob-reminder',
            label: 'Outbound Reminder (Llamada día antes)',
            display: prefs.outboundReminderNumber,
            copyValue: prefs.outboundReminderNumber.trim(),
            highlight: false,
          },
          {
            key: 'ms-en',
            label: 'MS Transfer — English',
            display: prefs.msTransferEn,
            copyValue: prefs.msTransferEn,
            highlight: false,
          },
          {
            key: 'ms-es',
            label: 'MS Transfer — Spanish',
            display: prefs.msTransferEs,
            copyValue: prefs.msTransferEs,
            highlight: false,
          },
        ]
      : [
          {
            key: 'athena',
            label: 'Athena ID · Virtual Check',
            display: prefs.athenaVirtualId,
            copyValue: prefs.athenaVirtualId,
            highlight: true,
          },
          {
            key: 'our',
            label: 'Our Number (Cambios / Cancelar)',
            display: prefs.ourNumber,
            copyValue: prefs.ourNumber.replace(/\s*\(TTY\s*711\)/i, '').trim(),
            highlight: false,
          },
          {
            key: 'ms-en',
            label: 'MS Transfer — English',
            display: prefs.msTransferEn,
            copyValue: prefs.msTransferEn,
            highlight: false,
          },
          {
            key: 'ms-es',
            label: 'MS Transfer — Spanish',
            display: prefs.msTransferEs,
            copyValue: prefs.msTransferEs,
            highlight: false,
          },
        ];

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1400);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-[#F3F7F5]">
          Números y Transferencias
        </h2>
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#34D399] hover:underline"
        >
          <Pencil className="h-3 w-3" />
          <span>Editar</span>
        </button>
      </div>

      {/* 1-Tap Copy Number Rows */}
      <div className="space-y-2">
        {numbers.map((item) => {
          const isCopied = copiedKey === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                void handleCopy(item.key, item.copyValue);
              }}
              className={`group flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors active:scale-[0.99] ${
                isCopied
                  ? 'border-[#10B981] bg-[#122921]'
                  : item.highlight
                    ? 'border-[#10B981]/45 bg-[#10201A] hover:border-[#10B981]'
                    : 'border-[#212E29] bg-[#0E1412] hover:border-[#324940]'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#8FA49C]">
                  {item.label}
                </p>
                <p
                  className={`mt-0.5 truncate font-mono text-sm font-bold tabular-nums ${
                    isCopied
                      ? 'text-[#34D399]'
                      : item.highlight
                        ? 'text-[#6EE7B7]'
                        : 'text-[#F3F7F5]'
                  }`}
                >
                  {item.display}
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap ${
                  isCopied
                    ? 'border-[#10B981]/60 bg-[#163329] text-[#34D399]'
                    : 'border-[#24332D] bg-[#16201D] text-[#A3B6AE] group-hover:text-[#F3F7F5]'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>OK</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Essential Quick Rules */}
      <div className="space-y-2.5 border-t border-[#212E29] pt-4 text-xs">
        <h3 className="font-display text-xs font-bold text-[#E2ECE7]">
          Recordatorios Clave
        </h3>
        <dl className="space-y-2.5 rounded-xl border border-[#212E29] bg-[#0E1412] p-3">
          <div>
            <dt className="text-[11px] font-medium text-[#7B9289]">
              NP Notes (3 puntos clave)
            </dt>
            <dd className="mt-0.5 leading-relaxed text-[#D8E5DF]">
              1. Diabetic · 2. Meds (lista o frascos listos) · 3. Language
            </dd>
          </div>
          <div className="border-t border-[#1C2723] pt-2">
            <dt className="text-[11px] font-medium text-[#7B9289]">
              $150 Reward Rule
            </dt>
            <dd className="mt-0.5 leading-relaxed text-[#D8E5DF]">
              1 vez/año en <strong className="text-[#34D399]">LiveHealthy / Flex / OTC card</strong> ·{' '}
              <strong className="text-[#FCA5A5]">NUNCA decir cash</strong> · hasta 90 días · Groceries OK · Sin alcohol/tabaco/armas.
            </dd>
          </div>
          <div className="border-t border-[#1C2723] pt-2">
            <dt className="text-[11px] font-medium text-[#7B9289]">
              Equipo por tipo de visita
            </dt>
            <dd className="mt-0.5 leading-relaxed text-[#D8E5DF]">
              Virtual: <strong className="text-[#F3F7F5]">NP</strong> · In-Home:{' '}
              <strong className="text-[#F3F7F5]">NP + MA</strong>
            </dd>
          </div>
          <div className="border-t border-[#1C2723] pt-2">
            <dt className="text-[11px] font-medium text-[#7B9289]">
              Athena Providers
            </dt>
            <dd className="mt-0.5 leading-relaxed text-[#D8E5DF]">
              In-Home: <strong className="text-[#F3F7F5]">Mode GEOZONE → GEO ZONE provider</strong>
              <br />
              Virtual / VOW / VOW 2.0: <strong className="text-[#F3F7F5]">NJ 1099 providers (no GEOZONE)</strong>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
