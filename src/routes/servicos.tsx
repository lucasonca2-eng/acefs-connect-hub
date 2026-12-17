import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Search } from "lucide-react";
import { useServicos } from "@/hooks/use-cms";
import type { Servico } from "@/lib/cms";
import { PageHeader } from "./quem-somos";

const description =
  "Conheça os serviços da ACEFS e de seus parceiros em Feira de Santana, de consultas de crédito a planos de saúde. Baixe o portfólio em PDF.";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços | ACEFS" },
      { name: "description", content: description },
      { property: "og:title", content: "Serviços | ACEFS" },
      { property: "og:description", content: description },
    ],
  }),
  component: Servicos,
});

function contato(servico?: string) {
  const mensagem = servico
    ? `Olá! Vi o portfólio da ACEFS e gostaria de saber mais sobre o serviço “${servico}”.`
    : "Olá! Gostaria de saber mais sobre os serviços da ACEFS.";
  return `https://wa.me/557532117446?text=${encodeURIComponent(mensagem)}`;
}

function Servicos() {
  return (
    <>
      <PageHeader
        eyebrow="Portfólio de serviços"
        title="Serviços para sua empresa"
        subtitle="Conheça os serviços que a ACEFS oferece com empresas associadas e instituições parceiras em Feira de Santana e região."
      />
      <ServicosCms />
      <section className="bg-cream py-14 border-y border-line">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-semibold text-[24px] md:text-[30px] text-navy leading-tight">
              Precisa de orientação personalizada?
            </h2>
            <p className="mt-2 text-[15px] text-ink-soft">
              Nossa equipe atende associados e não associados em horário comercial.
            </p>
          </div>
          <a
            href={contato()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-navy text-white px-6 py-3.5 rounded-md font-semibold text-[14px] hover:bg-navy-deep transition-colors shrink-0"
          >
            Fale pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

function normalizar(texto: string) {
  return texto.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function ServicosCms() {
  const { data: servicos = [], isLoading } = useServicos(true);
  const [busca, setBusca] = useState("");
  const termo = normalizar(busca.trim());
  const resultados = servicos.filter((s) =>
    normalizar(`${s.titulo} ${s.descricao_curta ?? ""} ${s.slug}`).includes(termo),
  );

  return (
    <section aria-label="Catálogo de serviços" className="bg-white pt-8 pb-16 md:pt-10 md:pb-20">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-3 rounded-md border border-ink-soft/60 px-4 sm:w-full sm:max-w-md focus-within:ring-2 focus-within:ring-navy">
            <Search size={18} aria-hidden="true" className="shrink-0 text-ink-soft" />
            <span className="sr-only">Buscar serviços</span>
            <input
              type="search"
              placeholder="Buscar serviços"
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              className="min-w-0 flex-1 py-3 text-base outline-none placeholder:text-ink-soft"
            />
          </label>
          <a
            href="/portfolio-servicos-acefs.pdf"
            download
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-navy px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep focus-visible:outline-offset-4"
          >
            <Download size={18} aria-hidden="true" />
            Baixar portfólio (PDF, 3,1 MB)
          </a>
        </div>
        {isLoading ? (
          <div role="status" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <span className="sr-only">Carregando serviços…</span>
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-xl bg-cream motion-safe:animate-pulse" />
            ))}
          </div>
        ) : servicos.length === 0 ? (
          <p role="status" className="py-10 text-center text-ink-soft">
            A lista está indisponível no momento. Baixe o portfólio ou fale com a equipe pelo
            WhatsApp.
          </p>
        ) : resultados.length === 0 ? (
          <div className="py-10 text-center">
            <p role="status">Nenhum serviço encontrado. Tente outro termo.</p>
            <button
              type="button"
              className="mt-3 cursor-pointer font-semibold text-navy underline underline-offset-4"
              onClick={() => setBusca("")}
            >
              Limpar busca
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <span role="status" className="sr-only">
              {resultados.length === 1
                ? "1 serviço encontrado"
                : `${resultados.length} serviços encontrados`}
            </span>
            {resultados.map((s) => (
              <ServicoCard key={s.id} servico={s} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ServicoCard({ servico }: { servico: Servico }) {
  const { titulo, imagem_url, descricao_curta, conteudo_detalhado, link_externo } = servico;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      {imagem_url && (
        <img src={imagem_url} alt="" loading="lazy" className="h-44 w-full bg-cream object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="mb-3 text-xl leading-tight text-navy">{titulo}</h2>
        {descricao_curta && (
          <p className="text-[15px] leading-relaxed text-ink/80">{descricao_curta}</p>
        )}
        {conteudo_detalhado && (
          <div
            className="cms-content mt-3 text-sm leading-relaxed text-ink-soft"
            dangerouslySetInnerHTML={{ __html: conteudo_detalhado }}
          />
        )}
        <a
          href={link_externo || contato(titulo)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-sm font-semibold text-navy underline-offset-4 hover:underline"
        >
          {link_externo ? "Saiba mais" : "Consultar pelo WhatsApp"}
          <span className="sr-only"> sobre {titulo} (abre em nova aba)</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}
