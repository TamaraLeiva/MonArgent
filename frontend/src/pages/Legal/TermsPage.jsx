import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from '../../components/legal/LegalLayout';
import { usePreferences } from '../../context/PreferencesContext';

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-base font-semibold text-white mb-2">{title}</h2>
    <div className="space-y-2">{children}</div>
  </section>
);

const Item = ({ label, children }) => (
  <li>
    <strong className="text-slate-200">{label}</strong> {children}
  </li>
);

const TermsPage = () => {
  const { language } = usePreferences();
  const en = language === 'en';

  return (
    <LegalLayout title={en ? 'Terms and Conditions' : 'Términos y Condiciones de Uso'}>
      <p>
        {en
          ? 'These Terms and Conditions govern access to and use of MonArgent. By creating an account or using the app, you declare that you have read and understood these Terms and the Privacy Policy. If you do not agree, you must not use the service.'
          : 'Estos Términos y Condiciones regulan el acceso y uso de MonArgent. Al crear una cuenta o usar la aplicación, declarás que leíste y comprendiste estos Términos y la Política de Privacidad. Si no estás de acuerdo, no debés usar el servicio.'}
      </p>
      <p className="text-slate-400 text-xs sm:text-sm">
        {en
          ? 'Version: 1.0-draft · Last update: 2026-11-29 · Jurisdiction: Argentine Republic. This document is a draft for academic/professional review and does not constitute legal advice.'
          : 'Versión: 1.0-borrador · Última actualización: 2026-11-29 · Jurisdicción: República Argentina. Este documento es un borrador para revisión académica/profesional y no constituye asesoramiento legal.'}
      </p>

      <Section title={en ? '1. Service identification' : '1. Identificación del servicio'}>
        <p>
          {en
            ? 'MonArgent is a progressive web app (PWA) for personal finance management, developed as a Final Integrative Project / thesis for the Programming University Technician degree at UTN (Argentina).'
            : 'MonArgent es una aplicación web progresiva (PWA) de gestión de finanzas personales, desarrollada como Trabajo Final Integrador / tesis de la Tecnicatura Universitaria en Programación de la UTN (Argentina).'}
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <Item label={en ? 'Responsible:' : 'Responsable:'}>[PENDIENTE DE COMPLETAR]</Item>
          <Item label={en ? 'Address:' : 'Domicilio:'}>[PENDIENTE DE COMPLETAR]</Item>
          <Item label={en ? 'Contact email:' : 'Correo de contacto:'}>
            <a href="mailto:monargent2026@gmail.com" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">monargent2026@gmail.com</a>
            {en ? ' (verify official ownership before final publication).' : ' (verificar titularidad oficial antes de la publicación definitiva).'}
          </Item>
        </ul>
      </Section>

      <Section title={en ? '2. Purpose and scope' : '2. Objeto y alcance'}>
        <p>
          {en
            ? 'MonArgent provides tools to organize personal finances, including: account management, income/expense tracking, categories, fixed expenses, spending limits, savings goals, calendar events, reports, receipt/ticket import with OCR and AI-assisted interpretation, guidance recommendations, and group expense management with settlement proofs.'
            : 'MonArgent ofrece herramientas para organizar finanzas personales, incluyendo: gestión de cuenta, registro de ingresos/gastos, categorías, gastos fijos, límites de gasto, objetivos de ahorro, eventos de calendario, reportes, importación de tickets con OCR e interpretación asistida por IA, recomendaciones orientativas y gestión de gastos grupales con comprobantes de liquidación.'}
        </p>
        <p>
          {en
            ? 'MonArgent is a personal organization tool. It is not a bank, financial institution, payment service provider, wallet, investment platform, or professional financial, accounting, legal, tax, or investment advisor. MonArgent does not process payments, does not hold funds, and does not execute transfers.'
            : 'MonArgent es una herramienta de organización personal. No es un banco, entidad financiera, proveedor de servicios de pago, billetera virtual, plataforma de inversión ni asesor financiero, contable, jurídico, tributario o de inversión profesional. MonArgent no procesa pagos, no custodia fondos y no ejecuta transferencias.'}
        </p>
      </Section>

      <Section title={en ? '3. Registration, eligibility and account' : '3. Registro, elegibilidad y cuenta'}>
        <ul className="list-disc pl-5 space-y-1">
          <li>{en ? 'You must provide truthful, complete and updated information.' : 'Debés proporcionar información veraz, completa y actualizada.'}</li>
          <li>{en ? 'You must use a valid and accessible email address.' : 'Debés usar una dirección de correo electrónico válida y accesible.'}</li>
          <li>{en ? 'You are responsible for maintaining credential confidentiality and all activity under your account.' : 'Sos responsable de mantener la confidencialidad de tus credenciales y de toda actividad realizada desde tu cuenta.'}</li>
          <li>{en ? 'You must have sufficient legal capacity under applicable law. [PENDING VERIFICATION: minimum age policy and verification mechanism].' : 'Debés contar con capacidad suficiente conforme la normativa aplicable. [PENDIENTE DE VERIFICACIÓN: política de edad mínima y mecanismo de verificación].'}</li>
        </ul>
      </Section>

      <Section title={en ? '4. Mandatory acceptance' : '4. Aceptación obligatoria'}>
        <p>
          {en
            ? 'To register, you must expressly accept both the Terms and Conditions and the Privacy Policy. Acceptance is required before completing registration. The current registration flow requires both checkboxes and records acceptance version and date/time in the backend registration flow.'
            : 'Para registrarte, debés aceptar expresamente tanto los Términos y Condiciones como la Política de Privacidad. La aceptación es obligatoria antes de completar el registro. El flujo actual de registro exige ambas casillas y registra la versión y fecha/hora de aceptación en el flujo de registro del backend.'}
        </p>
      </Section>

      <Section title={en ? '5. Permitted and prohibited use' : '5. Uso permitido y prohibido'}>
        <p>{en ? 'Permitted use:' : 'Uso permitido:'}</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>{en ? 'Lawful, personal use for financial organization features provided by MonArgent.' : 'Uso lícito y personal para las funciones de organización financiera provistas por MonArgent.'}</li>
          <li>{en ? 'Uploading only your own data or data you are legitimately authorized to provide.' : 'Cargar solo datos propios o datos que estés legítimamente autorizado a cargar.'}</li>
          <li>{en ? 'Reviewing AI/OCR results before confirming them.' : 'Revisar los resultados de IA/OCR antes de confirmarlos.'}</li>
        </ul>
        <p className="mt-2">{en ? 'Prohibited use:' : 'Uso prohibido:'}</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>{en ? 'Accessing or interfering with third-party accounts, data or systems without authorization.' : 'Acceder o interferir con cuentas, datos o sistemas de terceros sin autorización.'}</li>
          <li>{en ? 'Providing false/fraudulent information or uploading unlawful/malicious content.' : 'Proporcionar información falsa/fraudulenta o cargar contenido ilícito/malicioso.'}</li>
          <li>{en ? 'Bypassing security controls, overloading, or unauthorized reverse engineering.' : 'Eludir controles de seguridad, sobrecargar el servicio o realizar ingeniería inversa no permitida.'}</li>
          <li>{en ? 'Using AI/OCR outputs as the sole basis for financial, legal, tax or investment decisions.' : 'Usar salidas de IA/OCR como única base para decisiones financieras, legales, tributarias o de inversión.'}</li>
        </ul>
      </Section>

      <Section title={en ? '6. AI, OCR and recommendations' : '6. IA, OCR y recomendaciones'}>
        <p>
          {en
            ? 'MonArgent may use OCR and AI to extract movements from receipts/files and generate guidance recommendations. Results may contain errors, omissions, incorrect interpretations, duplicates or inaccurate classifications. You must review results before confirming or using them. Recommendations are informational and do not constitute professional advice.'
            : 'MonArgent puede usar OCR e IA para extraer movimientos desde tickets/archivos y generar recomendaciones orientativas. Los resultados pueden contener errores, omisiones, interpretaciones incorrectas, duplicados o clasificaciones inexactas. Debés revisar los resultados antes de confirmarlos o usarlos. Las recomendaciones son informativas y no constituyen asesoramiento profesional.'}
        </p>
        <p>
          {en
            ? 'To provide these features, certain data may be transmitted to external providers as described in the Privacy Policy.'
            : 'Para prestar estas funciones, determinados datos pueden transmitirse a proveedores externos según se detalla en la Política de Privacidad.'}
        </p>
      </Section>

      <Section title={en ? '7. Groups and payments between users' : '7. Grupos y pagos entre usuarios'}>
        <p>
          {en
            ? 'Group features help record shared expenses and settlements. MonArgent may display a Mercado Pago alias or other user-provided data to facilitate external transfers. Payments, transfers, reimbursements and agreements are made outside MonArgent and are the sole responsibility of involved users. MonArgent does not process payments, verify external account ownership, hold funds, or guarantee transfer completion.'
            : 'Las funciones de grupos ayudan a registrar gastos compartidos y liquidaciones. MonArgent puede mostrar un alias de Mercado Pago u otros datos cargados por usuarios para facilitar transferencias externas. Los pagos, transferencias, reembolsos y acuerdos se realizan fuera de MonArgent y son responsabilidad exclusiva de los usuarios involucrados. MonArgent no procesa pagos, no verifica titularidad de cuentas externas, no custodia fondos ni garantiza la concreción de transferencias.'}
        </p>
      </Section>

      <Section title={en ? '8. Availability, changes and intellectual property' : '8. Disponibilidad, cambios y propiedad intelectual'}>
        <p>
          {en
            ? 'MonArgent is an academic project in evolution. Features may be modified, suspended, limited or discontinued for technical, academic, security, maintenance or improvement reasons. The software, design, code, trademarks, logos, texts and interfaces belong to their respective owners, except third-party or user content.'
            : 'MonArgent es un proyecto académico en evolución. Las funcionalidades pueden modificarse, suspenderse, limitarse o discontinuarse por razones técnicas, académicas, de seguridad, mantenimiento o mejora. El software, diseño, código, marcas, logos, textos e interfaces pertenecen a sus respectivos titulares, salvo contenidos de terceros o del usuario.'}
        </p>
      </Section>

      <Section title={en ? '9. Suspension and account closure' : '9. Suspensión y baja de cuenta'}>
        <p>
          {en
            ? 'The responsible party may suspend, restrict or close accounts for breach of these Terms, misuse, security risk, legal requirement, or reasonable technical impossibility. Users may request account closure/data deletion as described in the Privacy Policy. Current status: no automated self-service deletion flow was observed in the audited system; requests must be handled through the contact channel until the technical flow is implemented.'
            : 'El responsable podrá suspender, restringir o dar de baja cuentas ante incumplimiento de estos Términos, uso indebido, riesgo de seguridad, requerimiento legal o imposibilidad técnica razonable. El usuario puede solicitar la baja/eliminación de datos según la Política de Privacidad. Estado actual: no se observó un flujo automatizado de autoeliminación en el sistema auditado; las solicitudes deben canalizarse por el contacto informado hasta implementar el flujo técnico.'}
        </p>
      </Section>

      <Section title={en ? '10. Limitation of liability' : '10. Limitación de responsabilidad'}>
        <p>
          {en
            ? 'To the extent permitted by applicable law, MonArgent is provided on a reasonable-availability and "as-is" basis. No guarantee is made of total absence of errors, interruptions, vulnerabilities, AI/OCR inaccuracies, or compatibility with all devices. The responsible party is not liable, to the extent permitted by law, for indirect damages, loss of profits, user-attributable data loss, decisions based solely on automated recommendations, or third-party acts/omissions. Nothing in these Terms limits non-waivable rights under Argentine law or excludes liability for willful misconduct, gross negligence, or other cases that cannot be lawfully limited.'
            : 'En la medida permitida por la normativa aplicable, MonArgent se provee sobre una base de disponibilidad razonable y "según su estado actual". No se garantiza ausencia total de errores, interrupciones, vulnerabilidades, inexactitudes de IA/OCR ni compatibilidad con todos los dispositivos. El responsable no será responsable, en la medida permitida por la ley, por daños indirectos, lucro cesante, pérdida de datos atribuible al usuario, decisiones basadas exclusivamente en recomendaciones automatizadas, o actos/omisiones de terceros. Nada en estos Términos limita derechos irrenunciables reconocidos por la normativa argentina ni excluye responsabilidad por dolo, culpa grave u otros supuestos que no puedan ser válidamente limitados por ley.'}
        </p>
      </Section>

      <Section title={en ? '11. Changes, applicable law and contact' : '11. Cambios, ley aplicable y contacto'}>
        <p>
          {en
            ? 'Terms may be updated; the current version will be published with its update/effective date. Material changes should be notified by reasonable means. If applicable law requires express acceptance for specific changes, they will apply only after such acceptance. These Terms are governed by the laws of the Argentine Republic, without prejudice to non-waivable user rights. Competent courts: [PENDING COMPLETION - city/province], Argentina.'
            : 'Los Términos pueden actualizarse; la versión vigente se publicará con su fecha de actualización/vigencia. Los cambios sustanciales deberían notificarse por medios razonables. Si la normativa exige aceptación expresa para determinados cambios, regirán solo después de dicha aceptación. Estos Términos se rigen por las leyes de la República Argentina, sin perjuicio de los derechos irrenunciables del usuario. Tribunales competentes: [PENDIENTE DE COMPLETAR - ciudad/provincia], Argentina.'}
        </p>
        <p>
          {en ? 'Contact: ' : 'Contacto: '}
          <a href="mailto:monargent2026@gmail.com" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">monargent2026@gmail.com</a>
          {' · '}
          <Link to="/privacidad" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
            {en ? 'Privacy Policy' : 'Política de Privacidad'}
          </Link>
        </p>
      </Section>
    </LegalLayout>
  );
};

export default TermsPage;
