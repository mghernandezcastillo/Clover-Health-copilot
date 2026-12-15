import { RotateCcw, X } from 'lucide-react';
import { PWAInstallSettingsCard } from './cockpit/PWAInstallControls';
import { PWAInstallState } from '../hooks/usePWAInstall';
import { GuidePrefs, TextScale } from '../types';
import { DEFAULT_GUIDE_PREFS } from '../utils/npNotes';

interface SettingsModalProps {
  open: boolean;
  prefs: GuidePrefs;
  pwa: PWAInstallState;
  onUpdatePrefs: (patch: Partial<GuidePrefs>) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export function SettingsModal({
  open,
  prefs,
  pwa,
  onUpdatePrefs,
  onResetDefaults,
  onClose,
}: SettingsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl border-t border-[#24332D] bg-[#111816] px-4 pb-6 pt-4 shadow-2xl pb-safe sm:max-w-md sm:rounded-2xl sm:border sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#2B3E37] sm:hidden" />

        <div className="flex items-center justify-between gap-3 border-b border-[#212E29] pb-3">
          <div>
            <h2
              id="settings-modal-title"
              className="font-display text-base font-bold text-[#F3F7F5]"
            >
              Ajustes rápidos
            </h2>
            <p className="text-xs text-[#8FA49C]">
              Se guardan automáticamente en este dispositivo
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ajustes"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#8FA49C] hover:bg-[#1C2925] hover:text-[#F3F7F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Agent Name */}
          <div>
            <label
              htmlFor="settings-agent-name"
              className="mb-1 block text-xs font-medium text-[#D1DDD8]"
            >
              Tu nombre (Paso 1 · Saludo)
            </label>
            <input
              id="settings-agent-name"
              type="text"
              value={prefs.agentName}
              onChange={(e) => onUpdatePrefs({ agentName: e.target.value })}
              placeholder={DEFAULT_GUIDE_PREFS.agentName}
              className="min-h-[42px] w-full rounded-xl border border-[#24332D] bg-[#0B0F0E] px-3 text-sm text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
            />
          </div>

          {/* Reading text size */}
          <div>
            <span className="mb-1.5 block text-xs font-medium text-[#D1DDD8]">
              Tamaño de texto en los diálogos
            </span>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-1">
              {(
                [
                  ['compact', 'Compacto'],
                  ['normal', 'Normal'],
                  ['large', 'Grande'],
                ] as Array<[TextScale, string]>
              ).map(([scale, label]) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onUpdatePrefs({ textScale: scale })}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                    prefs.textScale === scale
                      ? 'bg-[#10B981] text-[#051B14]'
                      : 'text-[#8FA49C] hover:text-[#F3F7F5]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Editable Reference Numbers & Athena ID */}
          <div className="space-y-2.5 border-t border-[#212E29] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#D1DDD8]">
                Números y Athena ID
              </span>
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#34D399] hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Restablecer del PDF</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="settings-athena-id"
                  className="mb-1 block text-[11px] text-[#8FA49C]"
                >
                  Athena Virtual ID
                </label>
                <input
                  id="settings-athena-id"
                  type="text"
                  value={prefs.athenaVirtualId}
                  onChange={(e) =>
                    onUpdatePrefs({ athenaVirtualId: e.target.value })
                  }
                  className="min-h-[38px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 font-mono text-xs text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-our-num"
                  className="mb-1 block text-[11px] text-[#8FA49C]"
                >
                  Our Number
                </label>
                <input
                  id="settings-our-num"
                  type="text"
                  value={prefs.ourNumber}
                  onChange={(e) => onUpdatePrefs({ ourNumber: e.target.value })}
                  className="min-h-[38px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 font-mono text-xs text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-ms-en"
                  className="mb-1 block text-[11px] text-[#8FA49C]"
                >
                  MS Transfer (EN)
                </label>
                <input
                  id="settings-ms-en"
                  type="text"
                  value={prefs.msTransferEn}
                  onChange={(e) =>
                    onUpdatePrefs({ msTransferEn: e.target.value })
                  }
                  className="min-h-[38px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 font-mono text-xs text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-ms-es"
                  className="mb-1 block text-[11px] text-[#8FA49C]"
                >
                  MS Transfer (ES)
                </label>
                <input
                  id="settings-ms-es"
                  type="text"
                  value={prefs.msTransferEs}
                  onChange={(e) =>
                    onUpdatePrefs({ msTransferEs: e.target.value })
                  }
                  className="min-h-[38px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 font-mono text-xs text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-ob-callback"
                  className="mb-1 block text-[11px] text-[#8FA49C]"
                >
                  Outbound Callback
                </label>
                <input
                  id="settings-ob-callback"
                  type="text"
                  value={prefs.outboundCallbackNumber}
                  onChange={(e) =>
                    onUpdatePrefs({ outboundCallbackNumber: e.target.value })
                  }
                  className="min-h-[38px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 font-mono text-xs text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-ob-reminder"
                  className="mb-1 block text-[11px] text-[#8FA49C]"
                >
                  Outbound Reminder
                </label>
                <input
                  id="settings-ob-reminder"
                  type="text"
                  value={prefs.outboundReminderNumber}
                  onChange={(e) =>
                    onUpdatePrefs({ outboundReminderNumber: e.target.value })
                  }
                  className="min-h-[38px] w-full rounded-lg border border-[#24332D] bg-[#0B0F0E] px-2.5 font-mono text-xs text-[#F3F7F5] focus:border-[#10B981] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* PWA Install card */}
          <div className="border-t border-[#212E29] pt-4">
            <PWAInstallSettingsCard pwa={pwa} lang={prefs.lang} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#10B981] text-sm font-semibold text-[#051B14] transition-colors hover:bg-[#34D399]"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
}
