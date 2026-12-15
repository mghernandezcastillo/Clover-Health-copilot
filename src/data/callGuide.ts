import { CallGuideStep, GuidePrefs } from '../types';

export const NP_QUESTIONS_CUE = [
  {
    num: 1,
    label: 'Diabetic',
    en: 'Are you diabetic? / Do you have diabetes?',
    es: '¿Es usted diabético / tiene diabetes?',
  },
  {
    num: 2,
    label: 'Meds',
    en: 'Please have your medications ready or an up-to-date medicine list ready.',
    es: 'Por favor tenga sus medicamentos o una lista actualizada de medicinas a la mano.',
  },
  {
    num: 3,
    label: 'Language',
    en: 'Confirm preferred language for the visit.',
    es: 'Confirmar el idioma preferido para la visita.',
  },
];

export function buildCallGuideSteps(prefs: GuidePrefs): CallGuideStep[] {
  const agent = prefs.agentName.trim() || 'Michael';
  const ourNum = prefs.ourNumber.trim() || '888-778-1478 (TTY 711)';
  const displayOurNum = ourNum.startsWith('1-') ? ourNum : `1-${ourNum}`;

  return [
    {
      number: 1,
      id: 'step-1',
      title: 'SALUDO',
      shortLabel: 'Saludo',
      shared: {
        spoken: [
          {
            en: `Thank you for calling Clover Health, this is ${agent}, how can I help you today?`,
            es: `Gracias por llamar a Clover Health, le habla ${agent}, ¿en qué le puedo ayudar hoy?`,
          },
        ],
      },
    },
    {
      number: 2,
      id: 'step-2',
      title: 'HIPAA',
      shortLabel: 'HIPAA',
      inlineField: 'phone',
      shared: {
        spoken: [
          {
            en: 'In order to protect your privacy I need to ask a few questions so I can help you out...',
            es: 'Para proteger su privacidad, necesito hacerle unas preguntas para poder ayudarle...',
          },
        ],
        actions: ['Verificar HIPAA: NAME · DOB · PHONE (copy)'],
      },
    },
    {
      number: 3,
      id: 'step-3',
      title: 'CONFIRMAR DIRECCIÓN',
      shortLabel: 'Dirección',
      inlineField: 'address',
      shared: {
        spoken: [
          {
            en: 'Thank you for verifying. Can you please confirm your address?',
            es: 'Gracias por verificar. ¿Me puede confirmar su dirección?',
          },
        ],
        actions: ['Confirm address (copy) → clic en Validate Address'],
      },
    },
    {
      number: 4,
      id: 'step-4',
      title: 'VERIFICAR LHV APP',
      shortLabel: 'LHV App',
      shared: {
        spoken: [
          {
            en: 'Thank you for confirming this information. Please give me just a moment while I check your account.',
            es: 'Gracias por confirmar esta información. Permítame un momento mientras reviso su cuenta.',
          },
        ],
        actions: ['Pedir un momento e ir a LiveHealthy Visit APP'],
      },
    },
    {
      number: 5,
      id: 'step-5',
      title: 'REWARD REMINDER',
      shortLabel: '$150',
      shared: {
        spoken: [
          {
            en: 'Just to let you know, for completing the LHV you will receive $150 reward dollars on your flex card (OTC card).',
            es: 'Solo para que sepa, al completar su visita LiveHealthy recibirá $150 en recompensas en su tarjeta flex (tarjeta OTC).',
          },
        ],
        actions: ['LiveHealthy Visit APP'],
        warningNote: 'Nunca decir "cash" / efectivo — siempre reward dollars en LiveHealthy / flex / OTC card.',
      },
    },
    {
      number: 6,
      id: 'step-6',
      title: 'VISIT TYPE',
      shortLabel: 'Tipo',
      inhome: {
        spoken: [
          {
            en: 'The visit option we recommend for you is an in-person visit. A member of the care team will come to you. You can complete the visit in a place that is comfortable for you, and you do not need to travel.',
            es: 'La opción de visita que le recomendamos es una visita presencial a domicilio. Un miembro del equipo de atención irá hasta donde usted esté. Puede hacer la visita en un lugar cómodo para usted y no necesita viajar.',
          },
          {
            en: 'I can check the next available times for you. Is a morning or afternoon usually better?',
            es: 'Puedo revisar los próximos horarios disponibles para usted. ¿Por lo general le conviene más en la mañana o en la tarde?',
          },
        ],
      },
      virtual: {
        spoken: [
          {
            en: 'The visit option we recommend for you is a video visit. You can complete the whole visit from anywhere using a smartphone, tablet, or computer. You do not need to travel anywhere. Do you have a device you can use and internet connection?',
            es: 'La opción de visita que le recomendamos es una visita por video. Puede realizar toda la visita desde cualquier lugar usando un teléfono inteligente, tableta o computadora. No necesita viajar. ¿Tiene un dispositivo que pueda usar y conexión a internet?',
          },
        ],
      },
    },
    {
      number: 7,
      id: 'step-7',
      title: 'ADDITIONAL QUESTIONS',
      shortLabel: 'Preguntas',
      inhome: {
        spoken: [
          {
            en: 'Let me ask you a couple of questions.',
            es: 'Permítame hacerle un par de preguntas.',
          },
        ],
        showNpQuestionsCue: true,
        actions: ['Fill NP notes (Diabetes, Meds, Pets, Parking, Language)'],
      },
      virtual: {
        spoken: [
          {
            en: 'Ok, now we will send you a link by text message or email to test your device. Which do you prefer?',
            es: 'Muy bien, ahora le enviaremos un enlace por mensaje de texto o correo electrónico para probar su dispositivo. ¿Cuál prefiere?',
          },
          {
            en: 'I can check the next available times for you. Is a morning, afternoon, or evening usually better?',
            es: 'Puedo revisar los próximos horarios disponibles para usted. ¿Por lo general le conviene más en la mañana, tarde o noche?',
          },
        ],
        showAthenaIdCopy: true,
        showConsentReminder: true,
        showNpQuestionsCue: true,
        actions: [
          `1. Open Athena & paste ID ${prefs.athenaVirtualId.trim() || '390284'} → find by patient ID → scroll & click on appointment → send link`,
          'Blue link or letters → pedir al miembro presionar "Yes I hear it" y "Yes I see it"',
          '2. Consent → leer tu hoja impresa de Telehealth Consent (EN / ES)',
          '3. Preguntar preferencia: morning, afternoon, or evening',
          '4. Fill NP notes (Diabetes, Meds, Language, Tech Test, Consent)',
        ],
      },
    },
    {
      number: 8,
      id: 'step-8',
      title: 'ASK FOR HOLD TIME TO FIND APPTS',
      shortLabel: 'Buscar cita',
      inhome: {
        spoken: [
          {
            en: 'Please give me a brief moment while I look for the best available appointment in your area.',
            es: 'Permítame un breve momento mientras busco la mejor cita disponible en su área.',
          },
        ],
        actions: [
          'In providers → Open Mode GEOZONE para encontrar la GEOZONE',
          'Go GEO ZONE provider → buscar el NP en el área y ofrecer la cita',
          'Si acepta: copiar y pegar NP Notes y reconfirmar el número de teléfono',
        ],
      },
      virtual: {
        spoken: [
          {
            en: 'Please give me a brief moment while I look for the best available video appointment for you.',
            es: 'Permítame un breve momento mientras busco la mejor cita por video disponible para usted.',
          },
        ],
        actions: [
          'VIRTUAL / VOW / VOW 2.0 → Just find the visits with NJ 1099 providers (no GEOZONE)',
          'Si acepta: copiar y pegar NP Notes y reconfirmar el número de teléfono',
        ],
      },
    },
    {
      number: 9,
      id: 'step-9',
      title: 'CONFIRM VISIT',
      shortLabel: 'Confirmar',
      shared: {
        spoken: [
          {
            en: "Great, your LHV is scheduled. Do you have a pen and paper handy to take notes of your appointment details? Also I'll give you a phone number just in case you need to cancel or reschedule.",
            es: 'Excelente, su visita LiveHealthy quedó programada. ¿Tiene papel y lápiz a la mano para anotar los detalles de su cita? También le daré un número de teléfono por si necesita cancelar o reprogramar.',
          },
        ],
        actions: ['Confirmar en voz alta: Date · Time · Visit type'],
      },
    },
    {
      number: 10,
      id: 'step-10',
      title: 'DISCUSSION',
      shortLabel: 'Discussion',
      isCompactAction: true,
      shared: {
        actions: ['Mark in LHV APP'],
      },
    },
    {
      number: 11,
      id: 'step-11',
      title: 'ENCOUNTER',
      shortLabel: 'Encounter',
      isCompactAction: true,
      shared: {
        actions: ['Add encounter'],
      },
    },
    {
      number: 12,
      id: 'step-12',
      title: 'BIG KAHUNA',
      shortLabel: 'Big Kahuna',
      isCompactAction: true,
      shared: {
        actions: ['Fill the form'],
      },
    },
    {
      number: 13,
      id: 'step-13',
      title: 'REMINDER',
      shortLabel: 'Reminder',
      inhome: {
        spoken: [
          {
            en: `You will receive a reminder call the day before your appointment. If you need to change the appointment, call ${displayOurNum} or the number on the back of your Clover ID card.`,
            es: `Recibirá una llamada de recordatorio el día antes de su cita. Si necesita cambiar la cita, llame al ${displayOurNum} o al número que está en el reverso de su tarjeta de Clover.`,
          },
          {
            en: 'Just to make sure I explained everything clearly, can you tell me the day and type of visit we scheduled?',
            es: 'Solo para asegurarme de haber explicado todo con claridad, ¿me puede decir el día y el tipo de visita que programamos?',
          },
          {
            en: 'The NP will call you before arriving.',
            es: 'El enfermero profesional (NP) le llamará antes de llegar.',
          },
        ],
      },
      virtual: {
        spoken: [
          {
            en: `You will receive a reminder call the day before your appointment. If you need to change the appointment, call ${displayOurNum} or the number on the back of your Clover ID card.`,
            es: `Recibirá una llamada de recordatorio el día antes de su cita. Si necesita cambiar la cita, llame al ${displayOurNum} o al número que está en el reverso de su tarjeta de Clover.`,
          },
          {
            en: 'Just to make sure I explained everything clearly, can you tell me the day and type of visit we scheduled?',
            es: 'Solo para asegurarme de haber explicado todo con claridad, ¿me puede decir el día y el tipo de visita que programamos?',
          },
          {
            en: "The day before you will receive a new link, please don't open the link that day.",
            es: 'El día antes recibirá un enlace nuevo; por favor no abra el enlace ese día.',
          },
          {
            en: 'The NP will call you the day of your appointment a few minutes before, to let you know you can join the meeting.',
            es: 'El enfermero profesional (NP) le llamará el día de su cita unos minutos antes para avisarle que ya puede unirse a la videollamada.',
          },
        ],
      },
    },
    {
      number: 14,
      id: 'step-14',
      title: 'CLOSE',
      shortLabel: 'Cierre',
      shared: {
        spoken: [
          {
            en: 'Is there anything else we can help you with today?',
            es: '¿Hay algo más en lo que le podamos ayudar hoy?',
          },
          {
            en: 'Thank you for being a Clover member. Have a good day.',
            es: 'Gracias por ser miembro de Clover. Que tenga un buen día.',
          },
        ],
      },
    },
  ];
}
