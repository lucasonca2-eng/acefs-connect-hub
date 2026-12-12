import { createFileRoute } from "@tanstack/react-router";
import { EmailForm } from "../components/email-form";
import { PageHeader } from "./quem-somos";

export const Route = createFileRoute("/curriculo")({
  head: () => ({
    meta: [
      { title: "Envie seu Currículo — ACEFS" },
      {
        name: "description",
        content:
          "Envie seu currículo no banco de talentos da ACEFS e concorra às vagas das empresas associadas.",
      },
      { property: "og:title", content: "Envie seu Currículo — ACEFS" },
      {
        property: "og:description",
        content: "Banco de currículos da ACEFS para as empresas associadas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Curriculo,
});

const FIELD =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition-all duration-200 focus:border-navy focus:ring-2 focus:ring-navy/10";
const LABEL = "block text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft mb-2";

function Curriculo() {
  return (
    <>
      <PageHeader
        eyebrow="Banco de talentos"
        title="Envie seu currículo"
        subtitle="Preencha o perfil e revise a mensagem. Para incluir um arquivo, anexe o currículo no aplicativo de e-mail."
      />
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[860px] px-6 md:px-10">
          <EmailForm
            subject="Currículo para o banco de talentos"
            className="grid md:grid-cols-2 gap-5"
          >
            <div className="md:col-span-2">
              <label className={LABEL} htmlFor="nome">
                Nome completo
              </label>
              <input id="nome" name="nome" required className={FIELD} />
            </div>
            <div>
              <label className={LABEL} htmlFor="email">
                E-mail
              </label>
              <input id="email" name="email" type="email" required className={FIELD} />
            </div>
            <div>
              <label className={LABEL} htmlFor="telefone">
                Telefone
              </label>
              <input id="telefone" name="telefone" type="tel" className={FIELD} />
            </div>
            <div>
              <label className={LABEL} htmlFor="nascimento">
                Data de nascimento
              </label>
              <input id="nascimento" name="nascimento" type="date" className={FIELD} />
            </div>
            <div>
              <label className={LABEL} htmlFor="sexo">
                Sexo
              </label>
              <select id="sexo" name="sexo" className={FIELD} defaultValue="">
                <option value="" disabled>
                  Selecione
                </option>
                <option>Masculino</option>
                <option>Feminino</option>
              </select>
            </div>
            <div>
              <label className={LABEL} htmlFor="estado-civil">
                Estado civil
              </label>
              <select id="estado-civil" name="estado-civil" className={FIELD} defaultValue="">
                <option value="" disabled>
                  Selecione
                </option>
                <option>Solteiro(a)</option>
                <option>Casado(a)</option>
              </select>
            </div>
            <div>
              <label className={LABEL} htmlFor="escolaridade">
                Escolaridade
              </label>
              <select id="escolaridade" name="escolaridade" className={FIELD} defaultValue="">
                <option value="" disabled>
                  Selecione
                </option>
                <option>Ensino fundamental</option>
                <option>Ensino médio incompleto</option>
                <option>Ensino médio completo</option>
                <option>Superior incompleto</option>
                <option>Superior completo</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className={LABEL} htmlFor="area">
                Área de interesse
              </label>
              <input
                id="area"
                name="area"
                placeholder="Ex.: Comercial, Administrativo, Logística"
                className={FIELD}
              />
            </div>
            <div className="md:col-span-2">
              <label className={LABEL} htmlFor="experiencia">
                Experiência profissional
              </label>
              <textarea id="experiencia" name="experiencia" rows={5} className={FIELD} />
            </div>
          </EmailForm>
        </div>
      </section>
    </>
  );
}
