import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  PhoneOff,
  ShieldAlert,
} from 'lucide-react';
import { Lang, TextScale } from '../types';

interface HipaaWorriedDrawerProps {
  lang: Lang;
  effectiveTextScale: TextScale;
  resetKey?: number;
  onResetCall: () => void;
}

const SPOKEN_CLASSES: Record<TextScale, string> = {
  compact: 'text-[14.5px] leading-[1.55] lg:text-[15.5px]',
  normal: 'text-[16px] leading-[1.6] lg:text-[17px]',
  large: 'text-[18px] leading-[1.6] lg:text-[19px]',
};

export function HipaaWorriedDrawer({
  lang,
  effectiveTextScale,
  resetKey = 0,
  onResetCall,
}: HipaaWorriedDrawerProps) {
  const [open, setOpen] = useState(false);
  const [refusedView, setRefusedView] = useState(false);

  useEffect(() => {
    setOpen(false);
    setRefusedView(false);
  }, [resetKey]);

  const spokenClass = SPOKEN_CLASSES[effectiveTextScale];

  return (
    <div className="rounded-xl border border-[#212E29] bg-[#0E1412]">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            if (!next) setRefusedView(false);
            return next;
          });
        }}
        aria-expanded={open}
        className="flex min-h-[42px] w-full items-center justify-between gap-2 px-3.5 py-2 text-left transition-colors hover:bg-[#131C19]"
      >
        <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#D8E5DF]">
          <ShieldAlert className="h-4 w-4 shrink-0 text-[#FBBF24]" />
          <span className="truncate">
            {lang === 'es'
              ? '¿El miembro desconfía de dar sus datos? (solo si aplica)'
              : 'Member worried about verification? (only if needed)'}
          </span>
        </span>
        <span className="shrink-0 text-[#8FA49C]">
          {open ? (
            <ChevronUp className="h-4 w-4 text-[#FBBF24]" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </span>
      </button>

      {open && (
        <div className="space-y-3 border-t border-[#212E29] p-3.5">
          {!refusedView ? (
            <>
              <div className="space-y-3 rounded-xl border border-amber-500/35 bg-[#121614] p-3.5">
                <p className="text-xs font-semibold text-[#FCA5A5]">
                  {lang === 'es'
                    ? '[El miembro está preocupado por la verificación]'
                    : '[Member is worried about verification]'}
                </p>

                {lang === 'es' ? (
                  <>
                    <p className={`text-[#F5FAF7] ${spokenClass}`}>
                      Comprendo. Siempre es conveniente tener cuidado. Nunca pediré su número de Seguro Social, información bancaria o número de tarjeta de crédito. Usamos estas preguntas para proteger su información y asegurarnos de programar a la persona correcta.
                    </p>
                    <p className={`text-[#F5FAF7] ${spokenClass}`}>
                      Si prefiere llamar a Clover usted mismo, puede llamar al número que figura en el reverso de su tarjeta de id. de miembro de Clover y preguntar por una Clover Care Visit. ¿Le gustaría continuar ahora o prefiere llamarnos?
                    </p>
                  </>
                ) : (
                  <>
                    <p className={`text-[#F5FAF7] ${spokenClass}`}>
                      I understand. It is always smart to be careful. I will never ask for your Social Security number, bank information, or credit card number. We use these questions to protect your information and make sure we schedule the right person.
                    </p>
                    <p className={`text-[#F5FAF7] ${spokenClass}`}>
                      If you would rather call Clover yourself, you can call the number on the back of your Clover member ID card and ask about a Clover Care Visit. Would you like to continue now, or would you rather call us back?
                    </p>
                  </>
                )}
              </div>

              <p className="rounded-lg border border-[#212E29] bg-[#0B0F0E] px-3 py-2 text-[11.5px] leading-snug text-[#A3B6AE]">
                <strong className="text-[#34D399]">Regla: </strong>
                Nombra los 3 datos prohibidos exactos: Social Security, información bancaria y tarjeta de crédito.
              </p>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setRefusedView(false);
                  }}
                  className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border border-[#10B981]/50 bg-[#10261E] px-3.5 text-left text-xs font-semibold text-[#ECFDF5] transition-colors hover:bg-[#143227]"
                >
                  <span>1 · Tranquilo — Verifica los 3 puntos ahora</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                </button>

                <button
                  type="button"
                  onClick={() => setRefusedView(true)}
                  className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-[#231215] px-3.5 text-left text-xs font-semibold text-[#FECACA] transition-colors hover:bg-[#2F171B]"
                >
                  <span>2 · Prefiere llamar luego / No verifica</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FCA5A5]" />
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-3 rounded-xl border border-rose-500/40 bg-[#1B1012] p-3.5">
              <p className="text-xs font-semibold text-[#FCA5A5]">
                {lang === 'es'
                  ? '[El miembro no verifica su identidad]'
                  : '[Member will not verify]'}
              </p>
              <p className={`text-[#F5FAF7] ${spokenClass}`}>
                {lang === 'es'
                  ? 'Está bien. No podemos discutir su información ni programar la visita sin verificar quién es usted. Puede llamar al número que figura en el reverso de su tarjeta de id. de miembro de Clover y preguntar por una Clover Care Visit. Gracias por su tiempo.'
                  : "That's okay. We cannot discuss your information or schedule the visit without verifying who you are. You can call the number on the back of your Clover member ID card and ask about a Clover Care Visit. Thank you for your time."}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRefusedView(false)}
                  className="text-xs font-semibold text-[#A3B6AE] hover:text-[#F3F7F5] hover:underline"
                >
                  ← Volver a la objeción
                </button>
                <button
                  type="button"
                  onClick={onResetCall}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-500/45 bg-[#2A161A] px-3 text-xs font-bold text-[#FECACA] hover:bg-[#381D22]"
                >
                  <PhoneOff className="h-3.5 w-3.5" />
                  <span>Finalizar y nueva llamada</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
