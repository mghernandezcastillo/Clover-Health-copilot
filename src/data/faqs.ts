import { ClinicalExampleGroup, FaqEntry } from '../types';

export const VISIT_EXAM_EXAMPLES: ClinicalExampleGroup[] = [
  {
    id: 'vitals',
    titleEn: 'Vital Signs Examples',
    titleEs: 'Ejemplos de signos vitales',
    itemsEn: [
      'Blood pressure',
      'Heart rate',
      'Pulse',
      'Body temperature',
      'Respiratory rate',
      'Oxygen level',
    ],
    itemsEs: [
      'Presión arterial (Blood pressure)',
      'Frecuencia cardíaca (Heart rate)',
      'Pulso (Pulse)',
      'Temperatura corporal',
      'Frecuencia respiratoria',
      'Nivel de oxígeno',
    ],
  },
  {
    id: 'physical',
    titleEn: 'Physical Exam Checks (if applicable)',
    titleEs: 'Revisión física (si aplica)',
    itemsEn: ['Listening to heart & lungs', 'Checking throat & ears', 'Reflexes', 'Circulation'],
    itemsEs: ['Escuchar corazón y pulmones', 'Revisar garganta y oídos', 'Reflejos', 'Circulación'],
  },
  {
    id: 'inhome',
    titleEn: 'In-Home Testing Examples',
    titleEs: 'Pruebas en casa (In-Home)',
    itemsEn: ['Blood work', 'Lab tests', 'Diabetic foot check'],
    itemsEs: ['Análisis de sangre (Blood work)', 'Pruebas de laboratorio', 'Revisión de pie diabético'],
  },
];

export const QUICK_FAQ_CHIPS = [
  { id: 'faq-what-happens', labelEn: 'Vitals & Checks', labelEs: 'Qué revisan / Vitales' },
  { id: 'faq-already-doctor', labelEn: 'Sees a doctor', labelEs: 'Ya ve doctor' },
  { id: 'faq-feel-fine', labelEn: 'Feels fine', labelEs: 'Se siente bien' },
  { id: 'faq-no-one-in-home', labelEn: 'No one in home', labelEs: 'Nadie en casa' },
  { id: 'faq-no-device', labelEn: 'No device / Video', labelEs: 'Sin dispositivo' },
  { id: 'faq-pets', labelEn: 'Pets', labelEs: 'Mascotas' },
  { id: 'faq-reward-receive', labelEn: '$150 Reward', labelEs: 'Bono $150' },
  { id: 'faq-really-clover', labelEn: 'Verify trust', labelEs: 'Desconfianza' },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-what-is-ccv',
    category: 'general',
    questionEn: 'What is a Clover Care Visit?',
    questionEs: '¿Qué es una Clover Care Visit?',
    answerEn:
      'It is an extra health check-in offered by Clover. You can ask questions, review your medicines, and talk about any care or support you may need.',
    answerEs:
      'Es un control de salud adicional ofrecido por Clover. Puede hacer preguntas, revisar sus medicamentos y hablar sobre cualquier atención o apoyo que pueda necesitar.',
    tipEn: 'Frame it as an "extra health check-in", never as a replacement for their doctor.',
    tipEs: 'Descríbelo como un chequeo adicional, nunca como reemplazo de su médico.',
  },
  {
    id: 'faq-what-happens',
    category: 'general',
    questionEn: 'What happens during the visit?',
    questionEs: '¿Qué sucede durante la visita?',
    answerEn:
      'The care provider will ask how you are doing, review your health history and medicines, and answer questions. Depending on the visit type, the team may also check things such as your blood pressure.',
    answerEs:
      'El proveedor de atención le preguntará cómo está, revisará sus antecedentes de salud y sus medicamentos, y responderá sus preguntas. Según el tipo de visita, el equipo también puede controlar cosas como la presión arterial.',
    tipEn: 'Only mention physical checks like blood pressure when included in the scheduled visit type.',
    tipEs: 'No prometas exámenes físicos (como presión arterial) si la visita agendada es solo por video.',
  },
  {
    id: 'faq-is-cost',
    category: 'general',
    questionEn: 'Is there a cost?',
    questionEs: '¿Tiene algún costo?',
    answerEn: 'No. There is no cost to you.',
    answerEs: 'No. No hay ningún costo para usted.',
  },
  {
    id: 'faq-how-long',
    category: 'general',
    questionEn: 'How long does the visit take?',
    questionEs: '¿Cuánto dura la visita?',
    answerEn: 'The visit usually takes about 30 minutes.',
    answerEs: 'Por lo general, la visita dura unos 30 minutos.',
  },
  {
    id: 'faq-replace-doctor',
    category: 'general',
    questionEn: 'Does the visit replace my regular doctor?',
    questionEs: '¿La visita reemplaza a mi médico habitual?',
    answerEn:
      'No. You should keep seeing your regular doctor. The Clover Care Visit is an extra check-in that supports the care you already receive.',
    answerEs:
      'No. Debe seguir viendo a su médico habitual. La Clover Care Visit es un control adicional que apoya la atención que ya recibe.',
  },
  {
    id: 'faq-already-doctor',
    category: 'general',
    questionEn: 'I already see my doctor regularly. Why should I do this?',
    questionEs: 'Ya veo a mi médico con regularidad. ¿Por qué debería realizar esta visita?',
    answerEn:
      'That is good, and you should continue seeing your doctor. This visit gives you extra time to review your health and medicines. Helpful information from the visit can also be shared with your doctor when appropriate.',
    answerEs:
      'Eso es bueno y debe continuar consultando a su médico. Esta visita le da tiempo adicional para revisar su salud y sus medicamentos. La información útil de la visita también se puede compartir con su médico cuando corresponda.',
  },
  {
    id: 'faq-feel-fine',
    category: 'general',
    questionEn: 'I feel fine. Why do I need it?',
    questionEs: 'Me siento bien. ¿Por qué la necesito?',
    answerEn:
      'I’m glad you are feeling well. The visit is still a good time to review your medicines, ask questions, and make sure you are using the Clover benefits available to you.',
    answerEs:
      'Me alegra que se sienta bien. La visita sigue siendo un buen momento para revisar sus medicamentos, hacer preguntas y asegurarse de aprovechar los beneficios de Clover disponibles para usted.',
  },
  {
    id: 'faq-how-know-provider',
    category: 'general',
    questionEn: 'How will I know that the person coming out is a Clover provider?',
    questionEs: '¿Cómo sabré que la persona que viene es un proveedor de Clover?',
    answerEn: 'The healthcare provider will be wearing Clover clothing and will have a Clover ID with them.',
    answerEs: 'El proveedor de atención médica llevará ropa de Clover y portará su credencial oficial de identificación de Clover.',
  },
  {
    id: 'faq-prepare',
    category: 'general',
    questionEn: 'Do I need to prepare anything?',
    questionEs: '¿Tengo que preparar algo?',
    answerEn:
      'Please have your medicine bottles or an up-to-date medicine list ready. You can also write down any health questions or concerns you want to discuss.',
    answerEs:
      'Tenga a mano los frascos de medicamentos o una lista actualizada de medicamentos. También puede anotar cualquier pregunta o inquietud de salud que desee comentar.',
  },
  {
    id: 'faq-keep-benefits-active',
    category: 'general',
    questionEn: 'Do I need to schedule a visit to keep my Clover benefits active?',
    questionEs: '¿Necesito programar esta visita para mantener activos mis beneficios de Clover?',
    answerEn:
      'No. The Clover Care Visit is completely voluntary, and your Clover Health benefits remain active whether or not you schedule a visit.',
    answerEs:
      'No. La Clover Care Visit es completamente voluntaria y sus beneficios de Clover Health permanecen activos tanto si decide programarla como si no.',
  },
  {
    id: 'faq-who-meet',
    category: 'visit-types',
    questionEn: 'Who will I meet with?',
    questionEs: '¿Con quién me reuniré?',
    answerEn:
      'Virtual: You will meet with a nurse practitioner on our care team. In-home: A nurse practitioner and medical assistant from our care team come to you.',
    answerEs:
      'Virtual: se reunirá con un enfermero profesional (NP) de nuestro equipo. Domiciliaria (In-Home): un enfermero profesional (NP) y un asistente médico (MA) irán a su hogar.',
  },
  {
    id: 'faq-how-video-work',
    category: 'visit-types',
    questionEn: 'How does a video visit work?',
    questionEs: '¿Cómo funciona una visita por video?',
    answerEn:
      'We send you a link by text or email. At the appointment time, you open the link on your smartphone, tablet, or computer. The care provider will join you by video.',
    answerEs:
      'Le enviamos un enlace por mensaje de texto o correo electrónico. A la hora de la cita, abre el enlace en su teléfono inteligente, tableta o computadora y el proveedor se une por video.',
  },
  {
    id: 'faq-not-know-video',
    category: 'visit-types',
    questionEn: 'What if I do not know how to use video?',
    questionEs: '¿Qué sucede si no sé cómo unirme por video?',
    answerEn:
      'That is okay. We can explain what to do. We may also be able to send someone with a tablet to help you connect. You can also have a friend or family member assist you.',
    answerEs:
      'Está bien. Podemos explicarle qué hacer. También podríamos enviar a alguien con una tableta para ayudarle a conectarse, o un amigo o familiar puede ayudarle.',
  },
  {
    id: 'faq-no-device',
    category: 'visit-types',
    questionEn: 'What if I do not have a smartphone, tablet, or computer?',
    questionEs: '¿Qué sucede si no tengo teléfono inteligente, tableta o computadora?',
    answerEn:
      'We may be able to deliver a tablet to you for the visit, or check if an in-home visit is available. Let me check what is available to you.',
    answerEs:
      'Es posible que podamos entregarle una tableta para la visita o revisar si hay una visita domiciliaria disponible. Permítame verificar qué opciones hay para usted.',
    tipEn: 'Disinfected iPad delivery applies in NJ & GA; never promise before checking.',
    tipEs: 'Entrega de iPad desinfectado aplica en NJ y GA; verifica antes de prometer.',
  },
  {
    id: 'faq-no-one-in-home',
    category: 'visit-types',
    questionEn: 'I do not want someone in my home.',
    questionEs: 'No deseo que nadie entre a mi casa.',
    answerEn:
      'I understand. A video visit may be a better option. You can meet with the care provider using your own phone, tablet, or computer — or we can check tablet delivery if needed.',
    answerEs:
      'Comprendo. Una visita por video puede ser una mejor opción. Puede reunirse con el proveedor usando su propio teléfono, tableta o computadora.',
  },
  {
    id: 'faq-pets',
    category: 'visit-types',
    questionEn: 'I have a dog or another pet.',
    questionEs: 'Tengo un perro u otra mascota.',
    answerEn:
      'Thank you for letting us know. For everyone’s safety, pets must be kept in another room or a secure area during an in-person visit. If that is not possible, we can look at a video visit instead.',
    answerEs:
      'Gracias por avisarnos. Por la seguridad de todos, las mascotas deben estar en otra habitación o área segura durante una visita presencial. Si no es posible, podemos ver la opción de una visita por video.',
  },
  {
    id: 'faq-caregiver',
    category: 'visit-types',
    questionEn: 'Can my caregiver or family member join?',
    questionEs: '¿Mi cuidador o familiar puede estar presente?',
    answerEn:
      'Yes, if you would like them to join and Clover’s privacy requirements are followed. Please tell us who you would like to include.',
    answerEs:
      'Sí, si usted desea que participe y se cumplen los requisitos de privacidad de Clover. Indíquenos a quién desea incluir.',
  },
  {
    id: 'faq-accessibility',
    category: 'visit-types',
    questionEn: 'Can I receive language or accessibility help?',
    questionEs: '¿Puedo recibir ayuda de idioma o accesibilidad?',
    answerEn:
      'Yes. We can help arrange language or accessibility support. Please tell me what would make the visit easier for you.',
    answerEs:
      'Sí. Podemos ayudar a coordinar apoyo de idioma o accesibilidad. Dígame qué haría la visita más cómoda para usted.',
  },
  {
    id: 'faq-really-clover',
    category: 'visit-types',
    questionEn: 'How do I know this call is really from Clover?',
    questionEs: '¿Cómo sé que esta llamada es realmente de Clover?',
    answerEn:
      'It is always smart to be careful. We will never ask for your Social Security number, bank information, or credit card number. You can call the number on the back of your Clover member ID card and ask about a Clover Care Visit.',
    answerEs:
      'Siempre es bueno tener cuidado. Nunca le pediremos su número de Seguro Social, información bancaria ni número de tarjeta de crédito. Puede llamar al número detrás de su tarjeta de Clover y preguntar por una Clover Care Visit.',
  },
  {
    id: 'faq-share-doctor',
    category: 'visit-types',
    questionEn: 'Will information be shared with my doctor?',
    questionEs: '¿Se compartirá información con mi médico?',
    answerEn:
      'Helpful information may be shared with your doctor when appropriate to support your care. For some visit types we ask for your permission first, and we share an after-visit summary with your PCP.',
    answerEs:
      'Se puede compartir información útil con su médico cuando corresponda para apoyar su atención. Para algunos tipos de visita pedimos su permiso primero y compartimos un resumen posterior con su médico de cabecera (PCP).',
  },
  {
    id: 'faq-benefits-inperson',
    category: 'visit-types',
    questionEn: 'What are the benefits of an in-person visit (e.g., diabetes)?',
    questionEs: '¿Cuáles son los beneficios de una visita presencial (ej. diabetes)?',
    answerEn:
      'During an in-home visit, a Clover provider comes directly to your home. Besides reviewing health history and medicines, they can check vital signs like blood pressure and pulse, do a physical exam, and when appropriate complete in-home lab work or a diabetic foot check.',
    answerEs:
      'En una visita domiciliaria, un proveedor de Clover va directo a su casa. Además de revisar historial y medicamentos, puede tomar signos vitales, hacer examen físico y, cuando aplique, pruebas de laboratorio o revisión de pie diabético.',
  },
  {
    id: 'faq-reward-receive',
    category: 'rewards',
    questionEn: 'Do I receive a reward?',
    questionEs: '¿Recibo una recompensa?',
    answerEn:
      'Members who complete an eligible Clover Care Visit can earn a $150 reward once a year on their LiveHealthy card (flex / OTC card).',
    answerEs:
      'Los miembros que completen una Clover Care Visit elegible pueden obtener una recompensa de $150 una vez al año en su tarjeta LiveHealthy (tarjeta flex / OTC).',
    tipEn: 'NEVER describe the reward as cash.',
    tipEs: 'NUNCA describas la recompensa como dinero en efectivo ("cash").',
  },
  {
    id: 'faq-reward-when',
    category: 'rewards',
    questionEn: 'When will I receive the reward?',
    questionEs: '¿Cuándo recibiré la recompensa?',
    answerEn:
      'After the visit is completed, Clover must receive and verify the visit information. Providers have up to 90 days after the visit to submit the claim.',
    answerEs:
      'Una vez completada la visita, Clover debe recibir y verificar la información. Los proveedores tienen hasta 90 días después de la visita para enviar el reclamo.',
  },
  {
    id: 'faq-reward-where',
    category: 'rewards',
    questionEn: 'Where can I use the reward?',
    questionEs: '¿Dónde puedo usar la recompensa?',
    answerEn:
      'The reward can be used for approved items and services. Most items are eligible, such as groceries. Some restrictions apply, such as alcohol, tobacco, and firearms.',
    answerEs:
      'La recompensa se puede usar en artículos y servicios aprobados, como comestibles (groceries). Aplican restricciones como alcohol, tabaco y armas de fuego.',
  },
  {
    id: 'faq-reward-missing',
    category: 'rewards',
    questionEn: 'Why haven’t I received my reward? (or > 90 days)',
    questionEs: '¿Por qué no he recibido mi recompensa? (o > 90 días)',
    answerEn:
      'Providers have up to 90 days to submit the claim. If more than 90 days have passed, I can help check the status or connect you with Member Services / Rewards.',
    answerEs:
      'Los proveedores tienen hasta 90 días para presentar el reclamo. Si ya pasaron más de 90 días, puedo revisar el estado o transferirlo con Member Services / Rewards.',
  },
  {
    id: 'faq-pcp-livehealthy-reward',
    category: 'rewards',
    questionEn: 'Does an annual physical with my own doctor count for the $150 reward?',
    questionEs: '¿Mi examen físico con mi propio doctor cuenta para la recompensa de $150?',
    answerEn:
      'You do not have to change doctors. For a physical with your PCP to count, your doctor must be aligned with Clover Assistant, which I can check. Otherwise, completing a no-charge Clover Care Visit with us is another eligible way to earn the $150 reward.',
    answerEs:
      'No tiene que cambiar de médico. Para que cuente con su doctor, debe estar alineado con Clover Assistant (puedo verificarlo). De lo contrario, hacer una Clover Care Visit sin costo con nosotros es otra forma elegible de ganar los $150.',
  },
  {
    id: 'faq-spouse-both-reward',
    category: 'rewards',
    questionEn: 'Can my spouse and I book back-to-back, and do we both get $150?',
    questionEs: '¿Podemos agendar juntos (back-to-back) mi cónyuge y yo, y ambos recibir $150?',
    answerEn:
      'Yes, subject to availability we can schedule back-to-back individual visits on the same day. Each eligible Clover member who completes their own visit can earn $150 once per year.',
    answerEs:
      'Sí, según disponibilidad podemos agendar dos citas individuales consecutivas el mismo día. Cada miembro elegible que complete su visita puede recibir $150 una vez al año.',
  },
  {
    id: 'faq-change-cancel',
    category: 'scheduling',
    questionEn: 'What if I need to change, cancel, or miss the visit?',
    questionEs: '¿Qué hago si necesito cambiar, cancelar o falto a la visita?',
    answerEn:
      'There is no fee or penalty to cancel or reschedule, and you stay eligible for the $150 reward once you complete a visit this year. Just call 1-888-778-1478 (TTY 711) or the number on the back of your Clover ID card.',
    answerEs:
      'No hay ningún cargo ni penalización por cancelar o reprogramar, y sigue elegible para los $150 al completar su visita este año. Solo llame al 1-888-778-1478 (TTY 711) o al número detrás de su tarjeta Clover.',
  },
  {
    id: 'faq-nurse-name-exact-time',
    category: 'scheduling',
    questionEn: 'What is the nurse’s name or exact arrival time?',
    questionEs: '¿Cuál es el nombre de la enfermera o la hora exacta de llegada?',
    answerEn:
      'Because routes are finalized on the day of the visit, we cannot share the nurse’s name or an exact arrival time in advance. The NP will call you before arriving and will wear Clover clothing and an official Clover ID badge.',
    answerEs:
      'Como las rutas se asignan el mismo día, no tenemos el nombre ni una hora exacta por adelantado. El NP le llamará antes de llegar y llevará ropa e identificación oficial de Clover.',
  },
  {
    id: 'faq-one-time-address',
    category: 'scheduling',
    questionEn: 'Can you visit me at a temporary address without changing my mailing address?',
    questionEs: '¿Pueden visitarme en una dirección temporal sin cambiar mi dirección postal?',
    answerEn:
      'Yes, we can note a temporary address for this one visit only as long as it is safe, private, and in our service area. It will not change your official Clover mailing address.',
    answerEs:
      'Sí, podemos anotar una dirección temporal solo para esta visita si está en nuestra área de cobertura. Eso no cambiará su dirección postal oficial de Clover.',
  },
  {
    id: 'faq-not-home-health-aide',
    category: 'general',
    questionEn: 'I need ongoing home health care, meals, housekeeping, rides, or dental info.',
    questionEs: 'Necesito cuidador continuo, comidas, transporte o info de cobertura dental.',
    answerEn:
      'The Clover Care Visit is an annual ~30-minute wellness check-in, not ongoing home aide care or dental coverage. I can warm-transfer you to Member Services so they can review your exact plan benefits and support programs.',
    answerEs:
      'La Clover Care Visit es un chequeo anual de ~30 minutos, no un servicio continuo de cuidador ni cobertura dental. Puedo transferirlo con Member Services para revisar sus beneficios y programas de apoyo.',
    tipEn: 'Use MS Transfer EN (19495491045) or MS Transfer ES (19495491051).',
    tipEs: 'Usa MS Transfer EN (19495491045) o MS Transfer ES (19495491051).',
  },
];
