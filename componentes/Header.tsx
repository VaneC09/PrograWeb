"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

//type es un tipo de dato en TypeScript que define las propiedades que un componente puede recibir.
type Props = {
    showLoginButton: boolean;
};

export default function Header({showLoginButton = true}: Props) {
  const router = useRouter();
  return (
    <div>
      {/* Encabezado principal del sitio */}
      <header className="site-header">
        {/* Barra de navegación dentro del encabezado */}
        <nav className="container nav flex justify-between items-center">
          {/* Aquí va el logo o nombre de la marca */}
          <a className="brand font-bold text-lg">LOGO</a>

          {/* Lista del menú de navegación */}
          <ul className="menu flex gap-4 items-center">
            <li>
              <a>CARACTERISTICAS</a>
            </li>
            <li>
              <a>PRECIOS</a>
            </li>
            <li>
              <a>FAQ</a>
            </li>
            <li>
              <a>COMENZAR</a>
            </li>

            {showLoginButton &&(
                <Link
                href="/log-in"
                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-4 py-2 rounded-xl transition"
              >
                Iniciar sesión
              </Link>
            )}
            
            {/* 🔹 Botón de inicio de sesión agregado con Link */}
            <li>
              
              <Link
                href="/sign-up"
                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-4 py-2 rounded-xl transition"
              >
                Registrate
              </Link>

              <button onClick={() => router.push("/log-in")}></button>
            </li>
          </ul>
        </nav>
              
      </header>
    </div>
  );
}
