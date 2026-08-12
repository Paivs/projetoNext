import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <header >
        <div className="container">
        <img src="/imagens/logo.png" alt="" className="imagem-logo" />
        <div className="header-conteudo">
          <ul className="links">
            <li>What we do</li>
            <li>Blog</li>
            <li>Podcast</li>
            <li>Careers</li>
          </ul>
          <a href="#" className="CTA">Work wih us</a>
        </div>

        </div>
      </header>

      <section className="container-hero">
        <div className="container-conteudo">
          <h2 className="cta-titulo">Unlock Your Bussiness Potencial With Facebook & Instagram Advertising</h2>
          <p className="cta-paragrafo">Facebook Premier Level Agency</p>
          <a href="#" className="cta-button">Work with Us</a>
        </div>
        <img src="/imagens/foguete.png" alt="" className="foguete" />
      </section>
    </>
  );
}
