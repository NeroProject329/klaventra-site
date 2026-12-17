import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { company } from "@/data/company";

type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

type LegalPageProps = {
  title: string;
  sections: LegalSection[];
};

function currentDateBR() {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date());
}

export function LegalPage({ title, sections }: LegalPageProps) {
  return (
    <section className="policy-page">
      <div className="container">
        <Link href="/" className="btn-back">
          <ArrowLeft aria-hidden="true" /> Voltar
        </Link>

        <div className="policy-header">
          <span className="policy-eyebrow">Informações legais</span>
          <h1>{title}</h1>
          <p className="policy-date">Última atualização: {currentDateBR()}</p>
        </div>

        <aside className="legal-company-card" aria-label="Identificação da empresa">
          <div>
            <strong>Nome fantasia</strong>
            <span>{company.fantasyName}</span>
          </div>
          <div>
            <strong>Razão Social</strong>
            <span>{company.legalName}</span>
          </div>
          <div>
            <strong>CNPJ</strong>
            <span>{company.cnpj}</span>
          </div>
          <div>
            <strong>{company.registrationLabel}</strong>
            <span>{company.registration}</span>
          </div>
        </aside>

        <div className="policy-content">
          {sections.map((section) => (
            <div className="policy-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="policy-footer">
          <Link href="/" className="btn-primary">
            Voltar para o Início
          </Link>
        </div>
      </div>
    </section>
  );
}
