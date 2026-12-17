import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <Link href="/" className="footer-logo" aria-label={`Página inicial da ${company.fantasyName}`}>
            Consultoria<span>Azul</span>
          </Link>

          <p>Transformando desafios em oportunidades de crescimento para o seu negócio.</p>

          <div className="footer-company">
            <h3>Informações da empresa</h3>

            <div className="footer-company-grid">
              <div>
                <strong>CNPJ</strong>
                <span>{company.cnpj}</span>
              </div>

              <div>
                <strong>{company.registrationLabel}</strong>
                <span>{company.registration}</span>
              </div>

              <div>
                <strong>Razão Social</strong>
                <span>{company.legalName}</span>
              </div>

              <div>
                <strong>Endereço</strong>
                <address>
                  {company.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>

              <div>
                <strong>E-mail</strong>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
          </div>

          <div className="footer-seals">
            <Image src="/img/100.png" alt="Selo de Qualidade" width={340} height={148} />
            <Image src="/img/sgr.png" alt="Selo SGR" width={384} height={150} />
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 {company.legalName}. Todos os direitos reservados.
          </p>

          <div className="footer-links">
            <Link href="/politica-privacidade" className="footer-link">
              Política de Privacidade
            </Link>
            <span>|</span>
            <Link href="/termos-uso" className="footer-link">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
