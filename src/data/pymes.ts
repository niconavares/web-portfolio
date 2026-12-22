import { contact, services } from './site';

// Página comercial para pymes (/pymes). Precios y textos se cambian solo aquí.
// Los campos vacíos no se pintan en /pymes; en /legal salen marcados como pendientes.

export const business = {
  whatsapp: '', // Número de TRABAJO en formato internacional sin «+», p. ej. '34600000000'
  nif: '',
  address: '', // Domicilio profesional a efectos de notificaciones
};

export const legalReady = Boolean(business.nif && business.address);

export type Plan = {
  name: string;
  price: string;
  unit: string;
  summary: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: 'Diagnóstico',
    price: '290 €',
    unit: 'pago único',
    summary: 'Para saber cómo estás antes de gastar en nada más.',
    features: [
      'Revisión de red, web y correo',
      'Entrevista sobre copias, cuentas y equipos',
      'Informe en PDF con los riesgos por prioridad',
      'Plan de corrección paso a paso, sin tecnicismos',
    ],
    cta: 'Pedir diagnóstico',
  },
  {
    name: 'Cuidado',
    price: '99 €',
    unit: 'al mes',
    summary: 'Para olvidarte del mantenimiento de la web: me encargo yo.',
    features: [
      'Todo lo del plan Vigilancia',
      'Copias de seguridad de la web, con prueba de recuperación',
      'Actualizaciones de la web y sus complementos',
      'Hasta 1 hora de cambios o soporte al mes',
    ],
    cta: 'Empezar con Cuidado',
    featured: true,
  },
  {
    name: 'Vigilancia',
    price: '39 €',
    unit: 'al mes',
    summary: 'Para enterarte de los problemas antes que tus clientes.',
    features: [
      'Análisis periódico de web, certificado y dominio',
      'Control de la suplantación de tu correo (SPF, DKIM y DMARC)',
      'Aviso cuando aparece algo que corregir',
      'Informe mensual de una página',
    ],
    cta: 'Empezar con Vigilancia',
  },
];

export const steps = [
  {
    title: 'Prueba gratis',
    desc: 'Escribe tu dominio y verás tu nota en menos de un minuto. Solo se mira lo que es público.',
  },
  {
    title: 'Hablamos y diagnostico',
    desc: 'Acordamos por escrito qué se revisa. Con tu autorización firmada, hago el análisis y te explico el informe.',
  },
  {
    title: 'Se corrige y se vigila',
    desc: 'Puedes aplicar tú el plan o contratar una cuota para que las cosas sigan en su sitio.',
  },
];

export const faq = [
  {
    q: '¿Hay permanencia?',
    a: 'No. Las cuotas son mensuales y puedes darte de baja antes de la siguiente.',
  },
  {
    q: '¿Vas a tocar algo de mi empresa sin avisar?',
    a: 'No. La prueba gratuita solo consulta información pública. Todo lo demás se hace con contrato, alcance por escrito y autorización firmada.',
  },
  {
    q: '¿Esto me garantiza que no me van a atacar?',
    a: 'No, y desconfía de quien te lo prometa. Reduce los fallos más habituales y te ayuda a detectarlos y a recuperarte antes.',
  },
  {
    q: '¿Y si ya tengo informático?',
    a: 'Mejor. El informe lleva los pasos concretos para que los aplique, y puedo comprobar después que han quedado bien.',
  },
];

export const freeCheckUrl = services.freeCheck.url;

export const mailLink = (subject: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

export const whatsappLink = business.whatsapp
  ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Hola, Nicolás. Quería preguntarte por la seguridad de mi empresa.')}`
  : '';
