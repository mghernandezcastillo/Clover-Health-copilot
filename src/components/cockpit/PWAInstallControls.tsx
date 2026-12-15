import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Monitor,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { InstallPlatform, PWAInstallState } from '../../hooks/usePWAInstall';
import { Lang } from '../../types';
import { copyToClipboard } from '../../utils/npNotes';

type GuideTab = 'windows' | 'android' | 'ios';

function initialTabForPlatform(platform: InstallPlatform): GuideTab {
  if (platform === 'ios') return 'ios';
  if (platform === 'android') return 'android';
  return 'windows';
}

interface InstallGuideModalProps {
  open: boolean;
  pwa: PWAInstallState;
  lang: Lang;
  onClose: () => void;
}

function InstallGuideModal({
  open,
  pwa,
  lang,
  onClose,
}: InstallGuideModalProps) {
  const [tab, setTab] = useState<GuideTab>(() =>
    initialTabForPlatform(pwa.platform)
  );
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTabForPlatform(pwa.platform));
    }
  }, [open, pwa.platform]);

  if (!open) return null;

  const handleCopyAppUrl = async () => {
    if (typeof window === 'undefined') return;
    const ok = await copyToClipboard(window.location.href);
    if (ok) {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-guide-title"
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl border-t border-[#24332D] bg-[#111816] px-4 pb-6 pt-4 shadow-2xl pb-safe sm:max-w-md sm:rounded-2xl sm:border sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#2B3E37] sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Clover CCV"
              className="h-11 w-11 shrink-0 rounded-xl border border-[#24332D]"
            />
            <div>
              <h3
                id="pwa-install-guide-title"
                className="font-display text-sm font-bold text-[#F3F7F5]"
              >
                {lang === 'es'
                  ? 'Instalar Clover CCV como App'
                  : 'Install Clover CCV as an App'}
              </h3>
              <p className="text-[11px] text-[#8FA49C]">
                {lang === 'es'
                  ? 'Ventana propia sin barra de navegador + modo offline'
                  : 'Standalone native window + full offline support'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8FA49C] hover:bg-[#1C2925] hover:text-[#F3F7F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Direct 1-click native install CTA if browser prompt is ready */}
        {pwa.isInstallable && (
          <button
            type="button"
            onClick={() => {
              void pwa.install().then((accepted) => {
                if (accepted) onClose();
              });
            }}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 text-sm font-bold text-[#051B14] transition-colors hover:bg-[#34D399]"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>
              {lang === 'es'
                ? 'Instalar ahora en este dispositivo'
                : 'Install now on this device'}
            </span>
          </button>
        )}

        {/* Helpful notice when previewed inside an iframe */}
        {pwa.isInIframe && !pwa.isInstallable && (
          <div className="mt-3.5 rounded-xl border border-amber-500/40 bg-[#1F180B] p-3 text-xs text-[#FDE68A]">
            <p className="font-semibold text-[#FEF3C7]">
              {lang === 'es'
                ? 'Ábrela primero en una pestaña propia del navegador'
                : 'Open the app directly in its own browser tab first'}
            </p>
            <p className="mt-1 leading-relaxed text-[#E7D08A]">
              {lang === 'es'
                ? 'Windows, Android e iPhone solo permiten instalar una app cuando se abre en su propia pestaña (fuera de la vista previa). Copia el enlace y ábrelo en Chrome, Edge o Safari:'
                : 'Windows, Android, and iPhone only allow installing an app when opened in its own browser tab. Copy the app link and open it in Chrome, Edge, or Safari:'}
            </p>
            <button
              type="button"
              onClick={() => {
                void handleCopyAppUrl();
              }}
              className="mt-2.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#10B981] px-3 text-xs font-bold text-[#051B14] transition-colors hover:bg-[#34D399]"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{lang === 'es' ? 'Enlace copiado' : 'Link copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'es' ? 'Copiar enlace de la app' : 'Copy app link'}
                  </span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Platform Switcher: Windows | Android | iPhone */}
        <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-1">
          {(
            [
              { id: 'windows', label: 'Windows', Icon: Monitor },
              { id: 'android', label: 'Android', Icon: Smartphone },
              { id: 'ios', label: 'iPhone / iPad', Icon: Share },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                tab === id
                  ? 'bg-[#162822] text-[#34D399]'
                  : 'text-[#8FA49C] hover:text-[#F3F7F5]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Platform-specific instructions */}
        {tab === 'windows' && (
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#D1DDD8]">
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                1
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Abre la app en <strong className="text-[#F3F7F5]">Microsoft Edge</strong> o{' '}
                    <strong className="text-[#F3F7F5]">Google Chrome</strong> en Windows.
                  </>
                ) : (
                  <>
                    Open the app in <strong className="text-[#F3F7F5]">Microsoft Edge</strong> or{' '}
                    <strong className="text-[#F3F7F5]">Google Chrome</strong> on Windows.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                2
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Haz clic en el botón <strong className="text-[#34D399]">Instalar</strong> arriba o en el icono de{' '}
                    <strong className="text-[#34D399]">Instalar aplicación</strong> al lado derecho de la barra de direcciones (o menú{' '}
                    <strong className="text-[#F3F7F5]">⋮ → Enviar y compartir / Aplicaciones → Instalar</strong>).
                  </>
                ) : (
                  <>
                    Click the <strong className="text-[#34D399]">Install</strong> button in the header or the{' '}
                    <strong className="text-[#34D399]">Install app</strong> icon in the address bar (or menu{' '}
                    <strong className="text-[#F3F7F5]">⋮ → Apps → Install Clover CCV Live</strong>).
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                3
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Quedará en el <strong className="text-[#F3F7F5]">Menú Inicio</strong>, el{' '}
                    <strong className="text-[#F3F7F5]">Escritorio</strong> y podrás fijarla a la{' '}
                    <strong className="text-[#34D399]">Barra de tareas</strong> (con clic derecho incluye accesos directos a Inbound y Outbound).
                  </>
                ) : (
                  <>
                    It will appear in the <strong className="text-[#F3F7F5]">Start Menu</strong> and{' '}
                    <strong className="text-[#F3F7F5]">Desktop</strong>, and you can pin it to the{' '}
                    <strong className="text-[#34D399]">Taskbar</strong> with right-click Inbound & Outbound shortcuts.
                  </>
                )}
              </span>
            </li>
          </ol>
        )}

        {tab === 'android' && (
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#D1DDD8]">
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                1
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Abre la app en <strong className="text-[#F3F7F5]">Google Chrome</strong>,{' '}
                    <strong className="text-[#F3F7F5]">Edge</strong> o{' '}
                    <strong className="text-[#F3F7F5]">Samsung Internet</strong> en tu teléfono Android.
                  </>
                ) : (
                  <>
                    Open the app in <strong className="text-[#F3F7F5]">Google Chrome</strong>,{' '}
                    <strong className="text-[#F3F7F5]">Edge</strong>, or{' '}
                    <strong className="text-[#F3F7F5]">Samsung Internet</strong> on your Android phone.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                2
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Toca el menú <strong className="text-[#F3F7F5]">⋮</strong> arriba a la derecha y elige{' '}
                    <strong className="text-[#34D399]">Instalar aplicación</strong> (o{' '}
                    <strong className="text-[#34D399]">Agregar a pantalla de inicio</strong>).
                  </>
                ) : (
                  <>
                    Tap the <strong className="text-[#F3F7F5]">⋮</strong> menu at the top right and select{' '}
                    <strong className="text-[#34D399]">Install app</strong> (or{' '}
                    <strong className="text-[#34D399]">Add to Home screen</strong>).
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                3
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Pulsa <strong className="text-[#34D399]">Instalar</strong>. Aparecerá en tu cajón de apps y pantalla de inicio con su propio icono.
                  </>
                ) : (
                  <>
                    Tap <strong className="text-[#34D399]">Install</strong>. It will appear in your app drawer and home screen with its own icon.
                  </>
                )}
              </span>
            </li>
          </ol>
        )}

        {tab === 'ios' && (
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#D1DDD8]">
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                1
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Abre la app en <strong className="text-[#F3F7F5]">Safari</strong> y toca el botón{' '}
                    <strong className="inline-flex items-center gap-1 text-[#F3F7F5]">
                      <Share className="h-3.5 w-3.5 text-[#34D399]" />
                      Compartir
                    </strong>{' '}
                    en la barra inferior.
                  </>
                ) : (
                  <>
                    Open the app in <strong className="text-[#F3F7F5]">Safari</strong> and tap the{' '}
                    <strong className="inline-flex items-center gap-1 text-[#F3F7F5]">
                      <Share className="h-3.5 w-3.5 text-[#34D399]" />
                      Share
                    </strong>{' '}
                    button in the toolbar.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl border border-[#212E29] bg-[#0B0F0E] p-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#162822] font-mono text-[11px] font-bold text-[#34D399]">
                2
              </span>
              <span>
                {lang === 'es' ? (
                  <>
                    Desliza hacia abajo, selecciona{' '}
                    <strong className="text-[#F3F7F5]">Agregar a inicio</strong> y luego pulsa{' '}
                    <strong className="text-[#34D399]">Agregar</strong>.
                  </>
                ) : (
                  <>
                    Scroll down, tap{' '}
                    <strong className="text-[#F3F7F5]">Add to Home Screen</strong>, and then tap{' '}
                    <strong className="text-[#34D399]">Add</strong>.
                  </>
                )}
              </span>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#24332D] bg-[#16201D] text-xs font-semibold text-[#E2ECE7] transition-colors hover:border-[#364D45] hover:text-[#F3F7F5]"
        >
          {lang === 'es' ? 'Cerrar' : 'Close'}
        </button>
      </div>
    </div>
  );
}

interface PWAInstallHeaderButtonProps {
  pwa: PWAInstallState;
  lang: Lang;
  compact?: boolean;
}

export function PWAInstallHeaderButton({
  pwa,
  lang,
  compact = false,
}: PWAInstallHeaderButtonProps) {
  const [guideOpen, setGuideOpen] = useState(false);

  // Automatically hide once running as an installed standalone app
  if (pwa.isInstalled) return null;

  const handleClick = async () => {
    if (pwa.isInstallable) {
      const accepted = await pwa.install();
      if (accepted) return;
    }
    setGuideOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          void handleClick();
        }}
        title={
          lang === 'es'
            ? 'Instalar Clover CCV en Windows, Android o iPhone'
            : 'Install Clover CCV on Windows, Android, or iPhone'
        }
        aria-label={lang === 'es' ? 'Instalar app' : 'Install app'}
        className={`inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
          compact ? 'lg:px-2' : 'lg:h-9 lg:px-2.5'
        } ${
          pwa.isInstallable
            ? 'border-[#10B981] bg-[#10B981] text-[#051B14] hover:bg-[#34D399]'
            : 'border-[#10B981]/45 bg-[#12261F] text-[#34D399] hover:border-[#10B981] hover:bg-[#163329]'
        }`}
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span className={compact ? 'hidden 2xl:inline' : 'hidden xl:inline'}>
          {lang === 'es' ? 'Instalar app' : 'Install App'}
        </span>
      </button>

      <InstallGuideModal
        open={guideOpen}
        pwa={pwa}
        lang={lang}
        onClose={() => setGuideOpen(false)}
      />
    </>
  );
}

interface PWAInstallSettingsCardProps {
  pwa: PWAInstallState;
  lang: Lang;
}

export function PWAInstallSettingsCard({
  pwa,
  lang,
}: PWAInstallSettingsCardProps) {
  const [guideOpen, setGuideOpen] = useState(false);

  const handleAction = async () => {
    if (pwa.isInstallable) {
      const accepted = await pwa.install();
      if (accepted) return;
    }
    setGuideOpen(true);
  };

  return (
    <>
      <div className="rounded-xl border border-[#24332D] bg-[#0B0F0E] p-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src="/pwa-192x192.png"
              alt="Clover CCV"
              className="h-11 w-11 shrink-0 rounded-xl border border-[#24332D]"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F3F7F5]">
                <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                <span className="truncate">
                  {lang === 'es'
                    ? 'Instalar en Windows y Móvil'
                    : 'Install on Windows & Mobile'}
                </span>
              </div>
              {pwa.isInstalled ? (
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#34D399]">
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Instalada como app en este dispositivo'
                      : 'Installed as an app on this device'}
                  </span>
                </p>
              ) : (
                <p className="mt-0.5 text-[11px] leading-snug text-[#8FA49C]">
                  {lang === 'es'
                    ? 'Instálala en Windows (Edge/Chrome), Android o iPhone con icono propio y modo offline.'
                    : 'Install on Windows (Edge/Chrome), Android, or iPhone with its own icon and offline mode.'}
                </p>
              )}
            </div>
          </div>

          {!pwa.isInstalled && (
            <button
              type="button"
              onClick={() => {
                void handleAction();
              }}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                pwa.isInstallable
                  ? 'bg-[#10B981] text-[#051B14] hover:bg-[#34D399]'
                  : 'border border-[#24332D] bg-[#111816] text-[#D1DDD8] hover:border-[#10B981]/50 hover:text-[#34D399]'
              }`}
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>
                {pwa.isInstallable
                  ? lang === 'es'
                    ? 'Instalar'
                    : 'Install'
                  : lang === 'es'
                    ? 'Instalar app'
                    : 'Install App'}
              </span>
            </button>
          )}
        </div>
      </div>

      <InstallGuideModal
        open={guideOpen}
        pwa={pwa}
        lang={lang}
        onClose={() => setGuideOpen(false)}
      />
    </>
  );
}

interface OfflineIndicatorProps {
  lang: Lang;
}

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 left-3 z-40 flex items-center gap-2 rounded-lg border border-amber-500/40 bg-[#21190B]/95 px-3 py-1.5 text-xs font-medium text-[#FEF3C7] shadow-lg backdrop-blur-sm lg:bottom-4 lg:left-4"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
      <span>
        {lang === 'es'
          ? 'Sin conexión — Guiones y FAQs activos desde caché'
          : 'Offline — Scripts & FAQs running from local cache'}
      </span>
    </div>
  );
}
