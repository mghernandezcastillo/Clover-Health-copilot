import { GuidePrefs, NpNotesState, VisitMode } from '../types';

const PREFS_STORAGE_KEY = 'clover_ccv_guide_prefs_v3';

export const DEFAULT_GUIDE_PREFS: GuidePrefs = {
  agentName: 'Michael',
  lang: 'en',
  textScale: 'normal',
  ourNumber: '888-778-1478 (TTY 711)',
  outboundCallbackNumber: '201-620-9983 (TTY 711)',
  outboundReminderNumber: '1-888-254-7488',
  msTransferEn: '19495491045',
  msTransferEs: '19495491051',
  athenaVirtualId: '390284',
};

export function createDefaultNpNotes(): NpNotesState {
  return {
    phone: '',
    address: '',
    petsReminder: 'Y',
    medsReminder: 'Y',
    parking: 'Y',
    virtualReminder: 'Y',
    diabetes: 'N',
    preferenceTime: 'AM',
    techTest: 'Y',
    consent: 'Y',
    language: '',
  };
}

export function loadGuidePrefs(): GuidePrefs {
  if (typeof window === 'undefined') return { ...DEFAULT_GUIDE_PREFS };
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GUIDE_PREFS };
    const parsed = JSON.parse(raw) as Partial<GuidePrefs>;
    return {
      agentName:
        typeof parsed.agentName === 'string' && parsed.agentName.trim()
          ? parsed.agentName
          : DEFAULT_GUIDE_PREFS.agentName,
      lang: parsed.lang === 'es' ? 'es' : 'en',
      textScale:
        parsed.textScale === 'compact' ||
        parsed.textScale === 'normal' ||
        parsed.textScale === 'large'
          ? parsed.textScale
          : 'normal',
      ourNumber:
        typeof parsed.ourNumber === 'string' && parsed.ourNumber.trim()
          ? parsed.ourNumber
          : DEFAULT_GUIDE_PREFS.ourNumber,
      outboundCallbackNumber:
        typeof parsed.outboundCallbackNumber === 'string' &&
        parsed.outboundCallbackNumber.trim()
          ? parsed.outboundCallbackNumber
          : DEFAULT_GUIDE_PREFS.outboundCallbackNumber,
      outboundReminderNumber:
        typeof parsed.outboundReminderNumber === 'string' &&
        parsed.outboundReminderNumber.trim()
          ? parsed.outboundReminderNumber
          : DEFAULT_GUIDE_PREFS.outboundReminderNumber,
      msTransferEn:
        typeof parsed.msTransferEn === 'string' && parsed.msTransferEn.trim()
          ? parsed.msTransferEn
          : DEFAULT_GUIDE_PREFS.msTransferEn,
      msTransferEs:
        typeof parsed.msTransferEs === 'string' && parsed.msTransferEs.trim()
          ? parsed.msTransferEs
          : DEFAULT_GUIDE_PREFS.msTransferEs,
      athenaVirtualId:
        typeof parsed.athenaVirtualId === 'string' && parsed.athenaVirtualId.trim()
          ? parsed.athenaVirtualId
          : DEFAULT_GUIDE_PREFS.athenaVirtualId,
    };
  } catch {
    return { ...DEFAULT_GUIDE_PREFS };
  }
}

export function saveGuidePrefs(prefs: GuidePrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function formatNpNotes(mode: VisitMode, notes: NpNotesState): string {
  const phone = notes.phone.trim() || 'XXX';
  const address = notes.address.trim() || 'XXX';
  const langSuffix = notes.language.trim() ? ` // Language: ${notes.language.trim()}` : '';

  if (mode === 'inhome') {
    return (
      `Phone: ${phone} // Address: ${address} // Pets reminder: ${notes.petsReminder} / Meds reminder: ${notes.medsReminder} // Parking: ${notes.parking} // Virtual Reminder: ${notes.virtualReminder} //\n` +
      `Additional Notes: Diabetes: ${notes.diabetes} // Preference time: ${notes.preferenceTime}${langSuffix}`
    );
  }

  return (
    `Phone: ${phone} // Address: ${address} // Meds reminder: ${notes.medsReminder} // Virtual Reminder: ${notes.virtualReminder} //\n` +
    `Additional Notes: Diabetes: ${notes.diabetes} //\n` +
    `Preference time: ${notes.preferenceTime} // Tech Test: ${notes.techTest} // Consent: ${notes.consent}${langSuffix}`
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
