import { useState, type ReactNode } from "react";

const address = "acefs@acefs.com.br";

export function EmailForm({
  subject,
  children,
  className,
}: {
  subject: string;
  children: ReactNode;
  className: string;
}) {
  const [draft, setDraft] = useState("");
  return (
    <form
      method="post"
      className={className}
      onChange={() => setDraft("")}
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const lines: string[] = [];
        for (const [key, value] of new FormData(form)) {
          const field = form.elements.namedItem(key);
          if (!(
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
          ))
            continue;
          const text = String(value).trim();
          if (field.required && !text) {
            field.setCustomValidity("Preencha este campo.");
            field.reportValidity();
            field.setCustomValidity("");
            return;
          }
          const label = field.labels?.[0]?.textContent?.replace("*", "").trim() || key;
          if (text) lines.push(label + ": " + text);
        }
        setDraft(lines.join("\r\n"));
      }}
    >
      {children}
      <div className="col-span-full space-y-3 text-sm text-navy">
        <p>
          Revise os dados antes de enviar para {address}. O envio será feito pelo seu aplicativo de
          e-mail.
        </p>
        <button
          type="submit"
          className="bg-navy text-white px-6 py-3 rounded-md font-semibold hover:bg-navy-deep"
        >
          Revisar mensagem
        </button>
        <div aria-live="polite">
          {draft && (
            <div className="space-y-3">
              <textarea
                aria-label="Mensagem para copiar"
                readOnly
                rows={7}
                value={draft}
                onFocus={(event) => event.currentTarget.select()}
                className="w-full rounded-md border border-line p-3 bg-white"
              />
              <p>
                Ainda não enviado. Se o aplicativo não abrir ou cortar o texto, copie a mensagem
                acima e envie para {address}.
              </p>
              <a
                className="inline-block font-semibold underline"
                href={`mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`}
              >
                Abrir aplicativo de e-mail
              </a>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
