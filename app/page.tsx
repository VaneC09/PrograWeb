"use client";
import Hero from "../componentes/Hero";

import Header from "../componentes/Header";


//. carpeta donde estoy parado

// Esta es la función principal de la página de inicio. Next.js muestra esto en la ruta "/"
export default function Home() {
  return (
    <>
    {console.log("NODE_ENV", process.env.NODE_ENV)}
    <Header showLoginButton={true} />


      {/* Contenido principal del sitio */}
      <main className="container">
        {/* Sección de bienvenida o "hero section" */}
        <section className="section center" aria-labelledby="hero-title">
          <h1 id="hero-title">Construye una web moderna con HTML + CSS</h1>
          <p>Next.js nos da el andamiaje: HTML y CSS dan estructura y estilo</p>
          <p>
            <a className="btn">Comienza</a>
          </p>
        </section>
        <Hero />

        {/* Sección de características clave */}
        <section className="section" aria-labelledby="feat-title">
          <div className="container">
            <h2 id="feat-title">Características clave</h2>
            <div className="grid" role="list">
              {" "}
              {/* El grid lo dividimos en 12 */}
              <article
                className="card col-4 col-md-6 col-sm-12"
                role="listitem"
              >
                {" "}
                {/* col-4 le decimos que tome 4 columnas */}
                <h3>Semántica</h3>
                <p>Etiquetas con significado mejoran accesibilidad y SEO.</p>
              </article>
              <article
                className="card col-4 col-md-6 col-sm-12"
                role="listitem"
              >
                <h3>Responsivo</h3>
                <p>
                  Diseño que se adapta usando unidades relativas y media
                  queries.
                </p>
              </article>
              <article
                className="card col-4 col-md-6 col-sm-12"
                role="listitem"
              >
                <h3>Componentes</h3>
                <p>Divide en piezas reutilizables con CSS Modules.</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página del sitio */}
      <footer>Footer</footer>
    </>
  );
}
