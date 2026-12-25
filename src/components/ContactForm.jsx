import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { otherProject, services } from "../data/services";
import { buildWhatsappUrl } from "../config/site";
import { privacy } from "../data/privacy";
import { buildLeadMessage, hasLeadsEndpoint, submitLead, trimLead } from "../services/leads";

const emptyValues = { name: "", company: "", email: "", phone: "", message: "", consent: false };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Escribe tu nombre.";
  if (!values.email.trim()) errors.email = "Escribe tu correo electrónico.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Revisa el correo. Ejemplo: nombre@empresa.com";
  const digits = values.phone.replace(/\D/g, "").length;
  if (!values.phone.trim()) errors.phone = "Escribe tu teléfono para poder llamarte.";
  else if (!/^\+?[\d\s()-]{7,20}$/.test(values.phone.trim()) || digits < 7 || digits > 15)
    errors.phone = "Revisa el teléfono. Usa solo números.";
  if (values.message.trim().length < 3) errors.message = "Cuéntanos brevemente qué necesitas.";
  if (hasLeadsEndpoint && !values.consent) errors.consent = "Marca la casilla para que podamos guardar tu solicitud.";
  return errors;
}

const fieldClass =
  "w-full rounded-lg bg-brand-bg border px-4 py-3 text-brand-light placeholder:text-gray-500 focus:border-brand-secondary transition-colors duration-300";

function Field({ as: Control = "input", name, label, optional, error, children, ...props }) {
  const id = `contact-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-200 mb-2">
        {label}
        {optional && <span className="text-gray-400 font-normal"> (opcional)</span>}
      </label>
      <Control
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldClass} ${error ? "border-red-400" : "border-white/20"}`}
        {...props}
      >
        {children}
      </Control>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ service, onServiceChange }) {
  const formRef = useRef(null);
  const requestId = useRef(null);
  const statusRef = useRef(null);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  // status: idle | sending | whatsapp | sent | failed
  const [result, setResult] = useState({ status: "idle" });

  // The outcome can land outside the screen, above all on phones: bring it into view
  useEffect(() => {
    if (!["sent", "failed", "whatsapp"].includes(result.status)) return;
    statusRef.current.focus({ preventScroll: true });
    statusRef.current.scrollIntoView({ block: "center" });
  }, [result]);

  const handleChange = ({ target: { name, type, checked, value: text } }) => {
    const value = type === "checkbox" ? checked : text;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    requestId.current = null; // different content is a different request
  };

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const [firstInvalid] = Object.keys(nextErrors);
    if (firstInvalid) {
      setResult({ status: "idle" });
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    const { consent: _consent, ...fields } = values;
    const lead = trimLead({ ...fields, service });
    requestId.current ??= crypto.randomUUID();
    setResult({ status: "sending" });
    try {
      const { channel, whatsappUrl } = await submitLead(lead, {
        id: requestId.current,
        trap: formRef.current.elements.website.value,
      });
      if (channel === "whatsapp") {
        setResult({ status: "whatsapp", whatsappUrl });
      } else {
        requestId.current = null;
        setResult({ status: "sent", whatsappUrl });
        setValues(emptyValues);
        onServiceChange("");
      }
    } catch {
      setResult({ status: "failed", whatsappUrl: buildWhatsappUrl(buildLeadMessage(lead)) });
    }
  };

  const sending = result.status === "sending";

  if (result.status === "sent")
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-labelledby="contact-sent-title"
        role="group"
        className="rounded-2xl bg-brand-surface border border-emerald-400/50 px-5 py-12 sm:px-8 md:py-16 text-center focus:outline-none"
      >
        <CheckCircle2 size={64} className="mx-auto text-emerald-400" aria-hidden="true" />
        <h3 id="contact-sent-title" className="mt-6 text-2xl sm:text-3xl font-semibold text-brand-light">
          ¡Solicitud enviada!
        </h3>
        <p className="mt-4 text-lg text-gray-200 leading-relaxed">
          Ya recibimos tus datos. Te llamaremos al teléfono que nos dejaste.
        </p>
        <a
          href={result.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 w-full inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors duration-300"
        >
          Adelantar por WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setResult({ status: "idle" })}
          className="mt-4 min-h-11 px-4 text-brand-secondary underline"
        >
          Enviar otra solicitud
        </button>
      </div>
    );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="rounded-2xl bg-brand-surface border border-white/10 p-5 sm:p-6 md:p-8 space-y-5"
    >
      <h3 id="contact-form-title" className="text-xl sm:text-2xl font-semibold text-brand-light">
        Cuéntanos sobre tu proyecto
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Nombre" autoComplete="name" required maxLength={150} {...bind("name")} />
        <Field label="Empresa" optional autoComplete="organization" maxLength={200} {...bind("company")} />
        <Field label="Correo electrónico" type="email" autoComplete="email" required maxLength={200} {...bind("email")} />
        <Field label="Teléfono" type="tel" autoComplete="tel" required maxLength={20} {...bind("phone")} />
      </div>

      <Field
        as="select"
        name="service"
        label="Servicio de interés"
        optional
        value={service}
        onChange={(event) => onServiceChange(event.target.value)}
        style={{ colorScheme: "dark" }}
      >
        <option value="">Aún no lo tengo claro</option>
        {services.map(({ id, title }) => (
          <option key={id} value={title}>
            {title}
          </option>
        ))}
        <option value={otherProject}>{otherProject}</option>
      </Field>

      <Field as="textarea" label="¿Qué necesitas resolver?" rows={4} required maxLength={2900} {...bind("message")} />

      {/* Storing the request needs express permission; without the CRM nothing is stored */}
      {hasLeadsEndpoint ? (
        <div>
          <label htmlFor="contact-consent" className="flex gap-3 text-sm text-gray-300 leading-relaxed">
            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={handleChange}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              className="mt-0.5 w-5 h-5 shrink-0 accent-brand-primary"
            />
            <span>
              Autorizo el uso de mis datos para responder mi solicitud, según la{" "}
              <a href={privacy.path} target="_blank" rel="noopener" className="text-brand-secondary underline">
                política de tratamiento de datos
              </a>
              .
            </span>
          </label>
          {errors.consent && (
            <p id="contact-consent-error" className="mt-2 text-sm text-red-300">
              {errors.consent}
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm text-gray-400">
          Al continuar, autorizas el uso de tus datos para responder tu solicitud, según nuestra{" "}
          <a href={privacy.path} className="text-brand-secondary underline">
            política de tratamiento de datos
          </a>
          .
        </p>
      )}

      {/* Trap for bots: people never see it or reach it with the keyboard */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">No llenes este campo</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="w-full inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-purple-700 disabled:opacity-60 text-white font-semibold px-4 sm:px-6 py-4 rounded-xl transition-colors duration-300"
      >
        {sending ? "Enviando..." : "Solicitar diagnóstico gratuito"}
        <ArrowRight size={20} aria-hidden="true" />
      </button>

      {!hasLeadsEndpoint && (
        <p className="text-sm text-gray-400">
          Al continuar se abrirá WhatsApp con tu mensaje listo para enviar.
        </p>
      )}

      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={
          { failed: "rounded-xl border border-red-400 bg-red-400/10 p-4 text-gray-100", whatsapp: "rounded-xl border border-white/30 p-4 text-gray-100" }[
            result.status
          ] ?? "!mt-0"
        }
      >
        {result.status === "whatsapp" && (
          <>
            Tu mensaje está listo en WhatsApp. Envíalo desde allí para que lo recibamos.{" "}
            <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand-secondary underline">
              Abrir WhatsApp de nuevo
            </a>
          </>
        )}
        {result.status === "failed" && (
          <>
            No pudimos enviar tu solicitud.{" "}
            <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand-secondary underline">
              Envíala por WhatsApp
            </a>
          </>
        )}
      </div>
    </form>
  );
}
