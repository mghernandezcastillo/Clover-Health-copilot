import { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  CreditCard,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { Lang } from '../types';

export type HipaaOptionId = 'name' | 'dob' | 'phone' | 'address' | 'cpid';

interface HipaaOption {
  id: HipaaOptionId;
  labelEn: string;
  labelEs: string;
  subEn: string;
  subEs: string;
  Icon: typeof User;
}

const HIPAA_OPTIONS: HipaaOption[] = [
  {
    id: 'name',
    labelEn: 'Full Name',
    labelEs: 'Full Name',
    subEn: 'Member name',
    subEs: 'Nombre completo',
    Icon: User,
  },
  {
    id: 'dob',
    labelEn: 'DOB',
    labelEs: 'DOB',
    subEn: 'Date of birth',
    subEs: 'Fecha nac.',
    Icon: Calendar,
  },
  {
    id: 'phone',
    labelEn: 'Phone',
    labelEs: 'Phone',
    subEn: 'Phone number',
    subEs: 'Teléfono',
    Icon: Phone,
  },
  {
    id: 'address',
    labelEn: 'Address',
    labelEs: 'Address',
    subEn: 'Home address',
    subEs: 'Dirección',
    Icon: MapPin,
  },
  {
    id: 'cpid',
    labelEn: 'CPID',
    labelEs: 'CPID',
    subEn: 'Clover ID (last 4)',
    subEs: 'ID Clover (últ. 4)',
    Icon: CreditCard,
  },
];

interface HipaaVerifyTilesProps {
  lang: Lang;
  resetKey?: number;
}

export function HipaaVerifyTiles({
  lang,
  resetKey = 0,
}: HipaaVerifyTilesProps) {
  const [selected, setSelected] = useState<Record<HipaaOptionId, boolean>>({
    name: false,
    dob: false,
    phone: false,
    address: false,
    cpid: false,
  });

  useEffect(() => {
    setSelected({
      name: false,
      dob: false,
      phone: false,
      address: false,
      cpid: false,
    });
  }, [resetKey]);

  const toggle = (id: HipaaOptionId) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCount = Object.values(selected).filter(Boolean).length;

  return (
    <div className="rounded-xl border border-[#212E29] bg-[#111816] p-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#D8E5DF]">
          {lang === 'es'
            ? 'Opciones HIPAA (clic opcional para resaltar)'
            : 'HIPAA Options (optional tap to highlight)'}
        </span>
        <span
          className={`font-mono text-[11px] font-semibold tabular-nums transition-colors ${
            selectedCount >= 3 ? 'text-[#34D399]' : 'text-[#7B9289]'
          }`}
        >
          {selectedCount}/3+
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {HIPAA_OPTIONS.map(({ id, labelEn, labelEs, subEn, subEs, Icon }) => {
          const active = selected[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              aria-pressed={active}
              className={`group relative flex min-h-[84px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-center transition-all active:scale-[0.98] ${
                active
                  ? 'border-[#10B981] bg-[#0F2A20] text-[#ECFDF5] shadow-[0_0_0_1px_rgba(16,185,129,0.25)]'
                  : 'border-[#24332D] bg-[#0B0F0E] text-[#A3B6AE] hover:border-[#364D45] hover:bg-[#101815] hover:text-[#F3F7F5]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-[#051B14]"
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
              )}

              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                  active
                    ? 'border-[#10B981]/60 bg-[#10B981]/20 text-[#34D399]'
                    : 'border-[#212E29] bg-[#141D1A] text-[#7B9289] group-hover:text-[#A7F3D0]'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>

              <div className="min-w-0">
                <p
                  className={`text-xs font-bold leading-tight ${
                    active ? 'text-[#ECFDF5]' : 'text-[#E2ECE7]'
                  }`}
                >
                  {lang === 'es' ? labelEs : labelEn}
                </p>
                <p
                  className={`mt-0.5 text-[10px] leading-tight ${
                    active ? 'text-[#6EE7B7]' : 'text-[#6E857C]'
                  }`}
                >
                  {lang === 'es' ? subEs : subEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
