export type Lang = 'en' | 'es';
export type CallDirection = 'inbound' | 'outbound';
export type VisitMode = 'inhome' | 'virtual';
export type TextScale = 'compact' | 'normal' | 'large';
export type YesNo = 'Y' | 'N';
export type PrefTime = 'AM' | 'PM' | 'EV';
export type MobileTab = 'script' | 'route' | 'nums' | 'faqs' | 'notes';
export type RightTab = 'nums' | 'faqs' | 'notes';
export type FaqCategory = 'general' | 'visit-types' | 'rewards' | 'scheduling';

export interface GuidePrefs {
  agentName: string;
  lang: Lang;
  textScale: TextScale;
  ourNumber: string;
  outboundCallbackNumber: string;
  outboundReminderNumber: string;
  msTransferEn: string;
  msTransferEs: string;
  athenaVirtualId: string;
}

export interface OutboundCallContext {
  preferredName: string;
  memberSinceYear: string;
  priorCcvDate: string;
}

export interface NpNotesState {
  phone: string;
  address: string;
  petsReminder: YesNo;
  medsReminder: YesNo;
  parking: YesNo;
  virtualReminder: YesNo;
  diabetes: YesNo;
  preferenceTime: PrefTime;
  techTest: YesNo;
  consent: YesNo;
  language: string;
}

export interface BilingualText {
  en: string;
  es: string;
}

export interface GuideStepContent {
  spoken?: BilingualText[];
  actions?: string[];
  warningNote?: string;
  showAthenaIdCopy?: boolean;
  showConsentReminder?: boolean;
  showNpQuestionsCue?: boolean;
}

export interface CallGuideStep {
  number: number;
  id: string;
  title: string;
  shortLabel: string;
  isCompactAction?: boolean;
  inlineField?: 'phone' | 'address';
  shared?: GuideStepContent;
  inhome?: GuideStepContent;
  virtual?: GuideStepContent;
}

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  questionEn: string;
  questionEs: string;
  answerEn: string;
  answerEs: string;
  tipEn?: string;
  tipEs?: string;
}

export interface ClinicalExampleGroup {
  id: 'vitals' | 'physical' | 'inhome';
  titleEn: string;
  titleEs: string;
  itemsEn: string[];
  itemsEs: string[];
}
