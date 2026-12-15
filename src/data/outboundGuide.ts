import { BilingualText, GuidePrefs, OutboundCallContext } from '../types';

export interface OutboundStepMeta {
  number: number;
  id: string;
  title: string;
  shortLabel: string;
  isBranchStep?: boolean;
  isCompactAction?: boolean;
}

export const OUTBOUND_STEPS: OutboundStepMeta[] = [
  { number: 1, id: 'ob-intro', title: '1. Introducción (Outbound)', shortLabel: 'Introducción' },
  { number: 2, id: 'ob-explain', title: '2. Explicar la Clover Care Visit', shortLabel: 'Explicar CCV' },
  { number: 3, id: 'ob-respond', title: '3. Responder al Miembro', shortLabel: 'Respuesta' },
  { number: 4, id: 'ob-concern', title: '4. Comprender la Inquietud', shortLabel: 'Inquietud' },
  { number: 5, id: 'ob-verify', title: '5. Verificación (HIPAA) y LHV App', shortLabel: 'Verificación' },
  {
    number: 6,
    id: 'ob-visit-type',
    title: '6. Recomendar Tipo de Visita',
    shortLabel: 'Tipo de visita',
    isBranchStep: true,
  },
  {
    number: 7,
    id: 'ob-prep',
    title: '7. Prueba, Consentimiento y NP Notes',
    shortLabel: 'Preguntas / Test',
    isBranchStep: true,
  },
  {
    number: 8,
    id: 'ob-schedule',
    title: '8. Programar Cita (Athena)',
    shortLabel: 'Programar cita',
    isBranchStep: true,
  },
  {
    number: 9,
    id: 'ob-confirm',
    title: '9. Confirmar Cita',
    shortLabel: 'Confirmar cita',
    isBranchStep: true,
  },
  {
    number: 10,
    id: 'ob-discussion',
    title: '10. Discussion',
    shortLabel: 'Discussion',
    isCompactAction: true,
  },
  {
    number: 11,
    id: 'ob-encounter',
    title: '11. Encounter',
    shortLabel: 'Encounter',
    isCompactAction: true,
  },
  {
    number: 12,
    id: 'ob-big-kahuna',
    title: '12. Big Kahuna',
    shortLabel: 'Big Kahuna',
    isCompactAction: true,
  },
  {
    number: 13,
    id: 'ob-close',
    title: '13. Recordatorio y Cierre Oficial',
    shortLabel: 'Cierre oficial',
  },
];

export const OUTBOUND_CONCERN_LIST: Array<{
  en: string;
  es: string;
  faqQuery: string;
}> = [
  {
    en: 'The member already sees a doctor.',
    es: 'El miembro ya consulta a un médico.',
    faqQuery: 'doctor',
  },
  {
    en: 'The member feels healthy.',
    es: 'El miembro se siente saludable.',
    faqQuery: 'fine',
  },
  {
    en: 'The member does not want someone in the home.',
    es: 'El miembro no desea recibir a alguien en su hogar.',
    faqQuery: 'home',
  },
  {
    en: 'The member does not like video or does not have a device.',
    es: 'Al miembro no le gustan los videos o no tiene un dispositivo.',
    faqQuery: 'video',
  },
  {
    en: 'The member is too busy.',
    es: 'El miembro está demasiado ocupado.',
    faqQuery: '30',
  },
  {
    en: 'The member does not trust the call.',
    es: 'El miembro no confía en la llamada.',
    faqQuery: 'Social Security',
  },
  {
    en: 'The member does not understand what happens during the visit.',
    es: 'El miembro no entiende lo que sucede durante la visita.',
    faqQuery: 'happens',
  },
];

export const OUTBOUND_AFTER_CALL_WORK: BilingualText[] = [
  { en: 'Verification completed: Yes / No', es: 'Se completó la verificación: Sí/no.' },
  { en: 'Visit scheduled: Yes / No', es: 'Se programó la visita: Sí/no.' },
  { en: 'Visit type', es: 'Tipo de visita.' },
  { en: 'Appointment date and time', es: 'Fecha y hora de la cita.' },
  {
    en: 'Address or virtual contact information confirmed',
    es: 'Se confirmó el domicilio o información de contacto virtual.',
  },
  {
    en: 'Consent obtained, when required',
    es: 'Se obtuvo el consentimiento, cuando era necesario.',
  },
  {
    en: 'Language or accessibility needs',
    es: 'Necesidades lingüísticas o de accesibilidad.',
  },
  {
    en: 'Caregiver involvement requested',
    es: 'Se solicitó participación de los cuidadores.',
  },
  {
    en: "Member's stated concern or goal for the visit",
    es: 'El miembro expresó su inquietud u objetivo para la visita.',
  },
  {
    en: 'Medicines-ready instruction provided',
    es: 'Se brindaron instrucciones para tener los medicamentos listos.',
  },
  { en: 'Reminder process explained', es: 'Se explicó el proceso de recordatorios.' },
  {
    en: 'Callback scheduled, if applicable',
    es: 'Se programó la devolución de la llamada, si corresponde.',
  },
  { en: 'Decline reason', es: 'Motivo del rechazo.' },
  {
    en: 'Do-not-call request, if applicable',
    es: 'Solicitud de exclusión de la lista de llamadas, si corresponde.',
  },
  {
    en: 'Additional member need and disposition',
    es: 'Necesidades adicionales del miembro y resolución.',
  },
];

export interface OutboundScriptsBundle {
  voicemail: BilingualText[];
  step1GeneralTip: BilingualText;
  step1SomeoneElse: {
    askName: BilingualText;
    privacyRule: BilingualText;
    ifNotAvailable: BilingualText;
  };
  step1MemberOnPhone: {
    greeting: BilingualText;
    sinceYear: BilingualText;
    recordingAndTime: BilingualText;
    ifNotGoodTime: BilingualText;
  };
  step2Explain: BilingualText[];
  step3Interested: BilingualText;
  step3Unsure: {
    spoken: BilingualText;
    tip: BilingualText;
  };
  step4Concern: {
    openPrompt: BilingualText;
    tip: BilingualText;
    askTimes: BilingualText;
    ifYes: BilingualText;
    ifNo: BilingualText;
  };
  step5Verify: {
    prompt: BilingualText;
    rule: BilingualText;
    verified: BilingualText;
    trustSinceYear: BilingualText;
    trustPriorCcv: BilingualText;
    worried: BilingualText[];
    willNotVerify: BilingualText;
    willNotVerifyTip: BilingualText;
  };
  step6VisitType: {
    rule: BilingualText;
    virtual: {
      pitch: BilingualText;
      ifYes: BilingualText;
      doesNotWant: BilingualText;
      familyHelpTip: BilingualText;
      njGaNoDevice: BilingualText;
    };
    inhome: {
      pitch: BilingualText[];
      doesNotWant: BilingualText;
      doesNotWantTip: BilingualText;
    };
  };
  step7Prep: {
    inhomeLead: BilingualText;
    virtualLink: BilingualText[];
    virtualLinkTip: BilingualText;
    deviceDeliveryNote: BilingualText;
    consentYes: BilingualText;
    consentNoReask: BilingualText;
    consentStillNo: BilingualText;
  };
  step8Schedule: {
    askTime: BilingualText;
    offerTwoTip: BilingualText;
    offerTwo: BilingualText;
    neitherWorks: BilingualText;
  };
  step9Confirm: {
    header: BilingualText;
    recapBullets: BilingualText[];
    prepLine: BilingualText;
    inhomeReminder: BilingualText;
    virtualReminder: BilingualText;
  };
  step13Close: {
    reminderAndChange: BilingualText;
    teachBack: BilingualText;
    teachBackTip: BilingualText;
    warmThanks: BilingualText;
    transferTip: BilingualText;
    goodbye: BilingualText;
  };
}

export function buildOutboundScripts(
  prefs: GuidePrefs,
  ctx: OutboundCallContext
): OutboundScriptsBundle {
  const agent = prefs.agentName.trim() || 'Michael';
  const memberEn = ctx.preferredName.trim() || '<Preferred Name>';
  const memberEs = ctx.preferredName.trim() || '<Nombre del miembro>';
  const yearEn = ctx.memberSinceYear.trim() || '<Year>';
  const yearEs = ctx.memberSinceYear.trim() || '<Año>';
  const priorEn = ctx.priorCcvDate.trim() || '<Month/Year>';
  const priorEs = ctx.priorCcvDate.trim() || '<Mes/Año>';
  const cbNum = prefs.outboundCallbackNumber.trim() || '201-620-9983 (TTY 711)';
  const remNum = prefs.outboundReminderNumber.trim() || '1-888-254-7488';

  return {
    voicemail: [
      {
        en: `Hello. This message is for ${memberEn}.`,
        es: `Hola. Este mensaje es para ${memberEs}.`,
      },
      {
        en: `My name is ${agent}, and I'm calling from Clover Health about a no-cost benefit available to Clover members. These services may make you eligible to receive up to $150 reward dollars.`,
        es: `Mi nombre es ${agent} y llamo de Clover Health sobre un beneficio gratuito disponible para los miembros de Clover. A través de estos servicios, puede ser elegible para recibir hasta $150 en recompensas.`,
      },
      {
        en: `Please call us back at your earliest convenience at ${cbNum}. We are available Monday through Friday from 8:00 am to 6 pm Eastern Time. You may also call the number on the back of your Clover member ID card and ask about a Clover Care Visit. Have a wonderful day!`,
        es: `Devuélvanos la llamada a la mayor brevedad posible al ${cbNum}. Nuestro horario de atención es de lunes a viernes, de 8 a. m. a 6 p. m., hora del Este. También puede llamar al número que figura en el reverso de su tarjeta de id. de miembro de Clover y preguntar por una Clover Care Visit. ¡Que tenga un día maravilloso!`,
      },
    ],

    step1GeneralTip: {
      en: 'Speak slowly. Use short sentences. Listen before responding. Do not say you are a nurse unless you are a nurse and are authorized to identify yourself that way.',
      es: 'Hable despacio. Use oraciones cortas. Escuche antes de responder. No diga que es enfermero a menos que sea enfermero y esté autorizado a identificarse de esa manera.',
    },

    step1SomeoneElse: {
      askName: {
        en: `Hello. Is this ${memberEn}?`,
        es: `Hola. ¿Hablo con ${memberEs}?`,
      },
      privacyRule: {
        en: 'Do not explain the reason for the call to another person.',
        es: 'No explique el motivo de la llamada a otra persona.',
      },
      ifNotAvailable: {
        en: `Is ${memberEn} available?`,
        es: `¿${memberEs} está disponible?`,
      },
    },

    step1MemberOnPhone: {
      greeting: {
        en: `Hello, ${memberEn}. My name is ${agent}, and I'm calling from Dr. Mark Spektor's office, the medical director of Clover Health, your Medicare Advantage health plan.`,
        es: `Hola, ${memberEs}. Mi nombre es ${agent} y llamo del consultorio del Dr. Mark Spektor, el director médico de Clover Health, su plan de salud de Medicare Advantage.`,
      },
      sinceYear: {
        en: `Thank you for being a Clover Member since ${yearEn}.`,
        es: `Gracias por ser miembro de Clover desde ${yearEs}.`,
      },
      recordingAndTime: {
        en: 'This call may be recorded for quality and training purposes. Is this a good time to talk?',
        es: 'Esta llamada puede ser grabada con fines de calidad y capacitación. ¿Ahora es un buen momento para hablar?',
      },
      ifNotGoodTime: {
        en: 'When would be a good time to call back?',
        es: '¿Cuándo sería un buen momento para volver a llamar?',
      },
    },

    step2Explain: [
      {
        en: "I'm reaching out to see if you would like to schedule your no-charge wellness visit that is part of your Clover benefits.",
        es: 'Me estoy comunicando para ver si desea programar su visita de bienestar sin cargo que forma parte de sus beneficios de Clover.',
      },
      {
        en: 'A Clover care provider will spend about 30 minutes with you in the comfort of your own home, so you do not need to travel. They can review your medicines, answer your questions, and help with any care or support you may need.',
        es: 'Un proveedor de atención de Clover pasará unos 30 minutos con usted en la comodidad de su propio hogar, para que no tenga que viajar. Puede revisar sus medicamentos, responder sus preguntas y ayudarlo con cualquier atención o apoyo que usted pueda necesitar.',
      },
      {
        en: 'The visit is a great opportunity to check in on your overall health and allow our providers to help you in any way you may need.',
        es: 'La visita es una gran oportunidad para controlar su salud general y permitir que nuestros proveedores lo ayuden con cualquier necesidad que pueda tener.',
      },
      {
        en: 'There is no cost to you, and members who complete an eligible visit can earn a $150 reward. Would you like me to help you find a time that works?',
        es: 'No tiene costo para usted y los miembros que realicen una visita elegible pueden obtener una recompensa de $150. ¿Le gustaría que lo ayudara a buscar un horario que le convenga?',
      },
    ],

    step3Interested: {
      en: "Great. I can help you look at the available visit times. Before I open your information and schedule the visit, I need to make sure I'm speaking with the right person.",
      es: 'Genial. Puedo ayudarlo a ver los horarios de visitas disponibles. Antes de abrir su información y programar la visita, debo asegurarme de que estoy hablando con la persona correcta.',
    },

    step3Unsure: {
      spoken: {
        en: "That's okay. Can I ask what does not sound helpful, or what might make the visit hard for you?",
        es: 'Está bien. ¿Puedo preguntar qué no le parece útil o qué podría dificultar la visita?',
      },
      tip: {
        en: 'Listen for the real concern. Do not immediately repeat the original pitch.',
        es: 'Escuche la inquietud real. No repita el discurso original de inmediato.',
      },
    },

    step4Concern: {
      openPrompt: {
        en: 'Can you tell me a little more about what is giving you pause?',
        es: '¿Puede decirme un poco más sobre lo que lo hace dudar?',
      },
      tip: {
        en: 'Acknowledge the concern, ask one helpful question, offer one relevant solution, and ask once whether that solution would work. Use the FAQs tab for approved answers.',
        es: 'Reconozca la inquietud, formule una pregunta útil, ofrezca una solución relevante y pregunte una vez si esa solución funcionaría. Consulte la pestaña FAQs para respuestas aprobadas.',
      },
      askTimes: {
        en: 'Would you like me to look at the available times?',
        es: '¿Le gustaría que consultara los horarios disponibles?',
      },
      ifYes: {
        en: "Great. Before I schedule it, I need to verify that I'm speaking with the right person.",
        es: 'Genial. Antes de programar la visita, necesito verificar que estoy hablando con la persona correcta.',
      },
      ifNo: {
        en: `I understand. Thank you for taking the time to speak with me. If you change your mind, you can call ${cbNum} or the number on the back of your Clover member ID card, Monday to Friday from 8 am to 6 pm Eastern time.`,
        es: `Comprendo. Gracias por tomarse el tiempo de hablar conmigo. Si cambia de opinión, puede llamar al ${cbNum} o al número que figura en el reverso de su tarjeta de id. de miembro de Clover, de lunes a viernes, de 8 a. m. a 6 p. m., hora del Este.`,
      },
    },

    step5Verify: {
      prompt: {
        en: 'To get you scheduled and protect your privacy, can you please verify your address and date of birth, OR the last 4 digits of your Clover Health member ID number, from your Clover ID card?',
        es: 'Para programar la visita y proteger su privacidad, ¿puede verificar su domicilio y fecha de nacimiento, O los últimos 4 dígitos de su número de id. del miembro de Clover Health de su tarjeta de id. de Clover?',
      },
      rule: {
        en: 'Require 3 points of member identification: CPID, Address, Full name, DOB, Phone number. Do not mention prior visits, doctors, health conditions, or other personal information until verification is complete. Do not tell the member the answers and ask them to agree.',
        es: 'Solicite 3 puntos de identificación del miembro: CPID, domicilio, nombre completo, fecha de nacimiento y número de teléfono. No mencione visitas previas, médicos, afecciones ni otra información personal hasta completar la verificación. No diga las respuestas al miembro.',
      },
      verified: {
        en: 'Thank you.',
        es: 'Gracias.',
      },
      trustSinceYear: {
        en: `Thank you. And thank you for being a Clover member since ${yearEn}.`,
        es: `Gracias. Y gracias por ser miembro de Clover desde ${yearEs}.`,
      },
      trustPriorCcv: {
        en: `I see that you had a Clover Care Visit in ${priorEn}. This visit will be similar.`,
        es: `Veo que tuvo una Clover Care Visit en ${priorEs}. Esta visita será similar.`,
      },
      worried: [
        {
          en: 'I understand. It is always smart to be careful.',
          es: 'Comprendo. Siempre es conveniente tener cuidado.',
        },
        {
          en: 'I will never ask for your Social Security number, bank information, or credit card number. We use these questions to protect your information and make sure we schedule the right person.',
          es: 'Nunca pediré su número de Seguro Social, información bancaria o número de tarjeta de crédito. Usamos estas preguntas para proteger su información y asegurarnos de programar a la persona correcta.',
        },
        {
          en: 'If you would rather call Clover yourself, you can call the number on the back of your Clover member ID card and ask about a Clover Care Visit. Would you like to continue now, or would you rather call us back?',
          es: 'Si prefiere llamar a Clover usted mismo, puede llamar al número que figura en el reverso de su tarjeta de id. de miembro de Clover y preguntar por una Clover Care Visit. ¿Le gustaría continuar ahora o prefiere llamarnos?',
        },
      ],
      willNotVerify: {
        en: "That's okay. We cannot discuss your information or schedule the visit without verifying who you are. You can call the number on the back of your Clover member ID card and ask about a Clover Care Visit. Thank you for your time.",
        es: 'Está bien. No podemos discutir su información ni programar la visita sin verificar quién es usted. Puede llamar al número que figura en el reverso de su tarjeta de id. de miembro de Clover y preguntar por una Clover Care Visit. Gracias por su tiempo.',
      },
      willNotVerifyTip: {
        en: 'End the call.',
        es: 'Finalice la llamada.',
      },
    },

    step6VisitType: {
      rule: {
        en: 'Begin with the visit type Clover recommends for the member or campaign. Do not start by asking the member to choose among every available type. Do not promise an option until eligibility and availability are confirmed.',
        es: 'Comience con el tipo de visita que Clover recomienda para el miembro o la campaña. No comience pidiendo al miembro que elija entre todos los tipos disponibles. No prometa una opción hasta confirmar elegibilidad y disponibilidad.',
      },
      virtual: {
        pitch: {
          en: "The visit option we recommend for you is a video visit. You can complete the whole visit from home using a smartphone, tablet, or computer. You do not need to travel anywhere. Do you, or does anyone in the household, have a device you can use? You can use a device belonging to a relative, caretaker, or friend, if you don't have your own.",
          es: 'La opción de visita que le recomendamos es una visita por video. Puede realizar toda la visita desde su hogar con un teléfono inteligente, una tableta o una computadora. No necesita viajar a ningún lugar. ¿Usted o alguien de la familia tiene un dispositivo que pueda usar?',
        },
        ifYes: {
          en: 'I can check the next available times for you. Is a morning or afternoon usually better?',
          es: 'Puedo consultar los próximos horarios disponibles para usted. ¿Por lo general, es mejor por la mañana o por la tarde?',
        },
        doesNotWant: {
          en: 'I understand. Can I ask what about a video visit would not work for you? Is it using the technology, not having a device, or wanting someone there with you?',
          es: 'Comprendo. ¿Puedo preguntarle qué es lo que no le convence de una visita por video? ¿Es el uso de la tecnología, el hecho de no tener un dispositivo o que desea que haya alguien con usted?',
        },
        familyHelpTip: {
          en: 'Tip: Mention that a friend or family member (son, daughter, grandson, granddaughter, neighbor) can help with technology.',
          es: 'Sugerencia: Puede mencionar que un familiar o amigo (hijo/a, nieto/a, vecino/a) puede ayudarle con la tecnología.',
        },
        njGaNoDevice: {
          en: 'No problem. We also offer a service where someone can deliver an iPad that has been disinfected and connect you with the nurse practitioner. They will pick up the device after the visit. Does this sound OK to you?',
          es: 'No hay problema. También ofrecemos un servicio en el que alguien le entrega un iPad que ha sido desinfectado y lo conecta con el enfermero profesional. Recogerán el dispositivo después de la visita. ¿Esto le parece bien?',
        },
      },
      inhome: {
        pitch: [
          {
            en: 'The visit option we recommend for you is an in-home visit. A member of the care team will come to your home. You can complete the visit in a place that is comfortable for you, and you do not need to travel.',
            es: 'La opción de visita que le recomendamos es una visita domiciliaria. Un miembro del equipo de atención irá a su hogar. Puede realizar la visita en un lugar que le resulte cómodo y no necesita viajar.',
          },
          {
            en: 'I can check the next available times for you. Is a morning or afternoon usually better?',
            es: 'Puedo consultar los próximos horarios disponibles para usted. ¿Por lo general, es mejor por la mañana o por la tarde?',
          },
        ],
        doesNotWant: {
          en: 'I understand. Can I ask what makes an in-home visit difficult for you?',
          es: 'Comprendo. ¿Puedo preguntarle qué es lo que le resulta difícil de una visita domiciliaria?',
        },
        doesNotWantTip: {
          en: 'See whether the concern can be managed. If not, offer a virtual visit. If the concern is timing, offer another date or time. Do not pressure the member to explain.',
          es: 'Compruebe si la inquietud se puede gestionar. Si no es así, ofrezca una visita virtual. Si es por el horario, ofrezca otra fecha u hora. No presione al miembro para que le explique.',
        },
      },
    },

    step7Prep: {
      inhomeLead: {
        en: 'Let me ask you a couple of questions.',
        es: 'Permítame hacerle un par de preguntas.',
      },
      virtualLink: [
        {
          en: 'We will send you a link by text or email. Which would you prefer?',
          es: 'Le enviaremos un enlace por mensaje de texto o correo electrónico. ¿Cuál preferiría?',
        },
        {
          en: 'What phone number or email address should we use?',
          es: '¿Qué número de teléfono o dirección de correo electrónico debemos utilizar?',
        },
      ],
      virtualLinkTip: {
        en: 'Let the member know the care team can help with connection problems.',
        es: 'Informe al miembro que el equipo de atención puede ayudarlo con los problemas de conexión.',
      },
      deviceDeliveryNote: {
        en: 'A member of our team will bring a tablet and help you connect. The care provider will join the visit by video.',
        es: 'Un miembro de nuestro equipo le llevará una tableta y le ayudará a conectarse. El proveedor de atención se unirá a la visita por video.',
      },
      consentYes: {
        en: 'Thank you.',
        es: 'Gracias.',
      },
      consentNoReask: {
        en: 'I understand. We do need your permission to schedule this type of visit. Do you authorize Clover Health to share your medical information with your doctors, as appropriate, to coordinate your care?',
        es: 'Comprendo. Necesitamos su permiso para programar este tipo de visita. ¿Autoriza a Clover Health a compartir su información médica con sus médicos, según corresponda, para coordinar su atención?',
      },
      consentStillNo: {
        en: `I understand. Unfortunately, we cannot schedule this type of visit without this permission. If you change your mind, please call us back at ${cbNum} or the number on the back of your Clover member ID card, on Monday to Friday from 8 am to 6 pm Eastern time. Thank you for choosing Clover Health.`,
        es: `Comprendo. Desafortunadamente, no podemos programar este tipo de visita sin este permiso. Si cambia de opinión, llámenos al ${cbNum} o al número que figura en el reverso de su tarjeta de id. de miembro de Clover, de lunes a viernes, de 8 a. m. a 6 p. m., hora del Este. Gracias por elegir a Clover Health.`,
      },
    },

    step8Schedule: {
      askTime: {
        en: 'Which is usually easier for you: morning or afternoon?',
        es: '¿Cuándo suele ser más fácil para usted: por la mañana o por la tarde?',
      },
      offerTwoTip: {
        en: 'Offer two specific appointments after the member answers.',
        es: 'Ofrezca dos citas específicas después de que el miembro responda.',
      },
      offerTwo: {
        en: 'I have <Day, Date, Time Window> or <Day, Date, Time Window>. Which works better for you?',
        es: 'Tengo <Día, Fecha, Horario> o <Día, Fecha, Horario>. ¿Cuál funciona mejor para usted?',
      },
      neitherWorks: {
        en: 'No problem. What day of the week usually works best?',
        es: 'Ningún problema. ¿Qué día de la semana suele funcionar mejor?',
      },
    },

    step9Confirm: {
      header: {
        en: 'Great. Your Clover Care Visit is scheduled.',
        es: 'Genial. Su Clover Care Visit está programada.',
      },
      recapBullets: [
        { en: 'Date: <Day of week, Date>', es: 'Fecha: <Día de la semana, Fecha>' },
        { en: 'Time: <Time or Time Window>', es: 'Hora: <Hora o rango de horario>' },
        {
          en: 'Visit type: <In-home / Virtual (Video)>',
          es: 'Tipo de visita: <Domiciliaria / Virtual (Video)>',
        },
        {
          en: 'Location or contact method: <Confirmed Address / Phone / Email>',
          es: 'Ubicación o método de contacto: <Dirección / Teléfono / Correo>',
        },
      ],
      prepLine: {
        en: 'The visit will take about 30 minutes. Please have your medicine bottles or an up-to-date medicine list ready. Please also write down any questions you want to ask.',
        es: 'La visita durará unos 30 minutos. Tenga a mano los frascos de medicamentos o una lista actualizada de medicamentos. También anote cualquier pregunta que desee hacer.',
      },
      inhomeReminder: {
        en: 'A medical professional from our care team will call before arriving. If you have pets, please keep them in another room or a secure area during the visit.',
        es: 'Un profesional médico de nuestro equipo de atención llamará antes de llegar. Si tiene mascotas, manténgalas en otra habitación o en un área segura durante la visita.',
      },
      virtualReminder: {
        en: 'Please charge your phone or tablet before the visit. Our nurse will call you about 15 minutes before to tell you when to join the video visit.',
        es: 'Cargue su teléfono o tableta antes de la visita. Nuestro enfermero lo llamará unos 15 minutos antes para informarle cuándo unirse a la visita por video.',
      },
    },

    step13Close: {
      reminderAndChange: {
        en: `You will receive a reminder call the day before from ${remNum}. You may want to save that number in your phone. If you need to change the appointment, call ${cbNum} or the number on the back of your Clover ID card.`,
        es: `Recibirá una llamada recordatoria un día antes desde el número ${remNum}. Puede guardar ese número en su teléfono. Si necesita cambiar la cita, llame al ${cbNum} o al número que figura en el reverso de su tarjeta de id. de Clover.`,
      },
      teachBack: {
        en: 'Just to make sure I explained everything clearly, can you tell me the day and type of visit we scheduled?',
        es: 'Solo para asegurarme de que lo expliqué todo con claridad, ¿puede decirme el día y el tipo de visita que programamos?',
      },
      teachBackTip: {
        en: 'Correct any misunderstanding and confirm again.',
        es: 'Corrija cualquier malentendido y confirme nuevamente.',
      },
      warmThanks: {
        en: `Thank you for taking the time to schedule your visit, ${memberEn}. We look forward to speaking with you. Before we finish, is there anything else you need help with from Clover?`,
        es: `Gracias por tomarse el tiempo de programar su visita, ${memberEs}. Esperamos hablar con usted. Antes de que terminemos, ¿hay algo más con lo que necesite ayuda de Clover?`,
      },
      transferTip: {
        en: 'Answer the question or offer an approved warm transfer.',
        es: 'Responda la pregunta u ofrezca una transferencia amable aprobada.',
      },
      goodbye: {
        en: 'Thank you for being a Clover member. Have a good day.',
        es: 'Gracias por ser miembro de Clover. Que tenga un buen día.',
      },
    },
  };
}
