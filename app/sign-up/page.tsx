"use client"; 
// 🔹 Indica que este componente se ejecuta del lado del cliente (requerido para usar hooks como useState en Next.js 13+)

import Link from "next/link"; 
// 🔹 Importa el componente Link de Next.js para navegación interna sin recargar la página.

import { useState } from "react"; 
// 🔹 useState: hook de React que permite manejar estados dentro del componente.

import Header from "../../componentes/Header"; 
// 🔹 Importa un componente personalizado llamado Header (tu cabecera del sitio).

// 🔹 Funciones de Firebase para autenticación:
import {
  createUserWithEmailAndPassword, // Para registrar usuario con email y contraseña
  GoogleAuthProvider,             // Proveedor de autenticación de Google
  getAuth,                        // Obtiene la instancia actual de autenticación
  signInWithPopup,                // Inicia sesión con Google usando una ventana emergente
} from "firebase/auth";

import { auth } from "../lib/firebase-client"; 
// 🔹 Importa tu instancia de autenticación de Firebase, inicializada en otro archivo.


// 🔸 Componente principal de la página de registro
export default function SignUpPage() {

  // 🟣 Estados para guardar datos del formulario:
  const [name, setName] = useState("");                // Nombre del usuario
  const [email, setEmail] = useState("");              // Correo
  const [password, setPassword] = useState("");        // Contraseña
  const [confirmPassword, setConfirmPassword] = useState(""); // Confirmación
  const [termsAccepted, setTermsAccepted] = useState(false);   // Checkbox de términos

  // 🟣 Estados de control de interfaz:
  const [loading, setLoading] = useState(false);        // Indica si se está procesando algo
  const [error, setError] = useState<string | null>(null);   // Guarda mensajes de error
  const [success, setSuccess] = useState<string | null>(null); // Mensajes de éxito

  // 🔸 Función que maneja el registro con correo y contraseña
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();       // Evita que el formulario recargue la página
    setError(null);           // Limpia errores previos
    setSuccess(null);         // Limpia mensaje de éxito anterior
    setLoading(true);         // Activa el estado de carga

    try {
      // 🔹 Valida que las contraseñas coincidan
      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden.");
        setLoading(false);    // ❗ Evita que el botón se quede deshabilitado
        return;
      }

      // 🔹 Valida que se hayan aceptado los términos
      if (!termsAccepted) {
        setError("Debes aceptar los términos y condiciones para continuar.");
        setLoading(false);
        return;
      }

      // 🔹 Crea el usuario en Firebase Auth con email y contraseña
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Usuario creado:", cred.user);

      // 🔹 Si se creó correctamente, muestra un mensaje bonito
      setSuccess("Cuenta creada correctamente 🎉");

      // 🔹 Limpia todos los campos del formulario
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setTermsAccepted(false);

      // 🔹 El mensaje de éxito desaparece automáticamente después de 3 segundos
      setTimeout(() => setSuccess(null), 3000);

    } catch (error) {
      // 🔹 Captura errores (por ejemplo: correo ya registrado)
      console.error("Error al crear el usuario:", error);
      setError("No se pudo crear el usuario. Intenta nuevamente.");
    } finally {
      // 🔹 Desactiva el modo carga sin importar el resultado
      setLoading(false);
    }
  }

  // 🔸 Registro o inicio de sesión con Google
  const signupWithGoogle = async () => {
    const authInstance = getAuth();             // Obtiene la instancia de auth actual
    const provider = new GoogleAuthProvider();  // Crea el proveedor de Google

    try {
      setLoading(true);                         // Activa el modo carga
      const result = await signInWithPopup(authInstance, provider); // Abre la ventana emergente de Google

      const credential = GoogleAuthProvider.credentialFromResult(result); 
      // 🔹 Obtiene el token y credenciales de Google

      if (!credential) {
        setError("No se pudo obtener la credencial de Google.");
        setLoading(false);
        return;
      }

      const token = credential.accessToken;   // Token de acceso de Google (opcional)
      const user = result.user;               // Datos del usuario autenticado

      console.log("Usuario con Google:", user);
      console.log("Token de acceso:", token);

      // 🔹 Muestra un mensaje de bienvenida con su nombre
      setSuccess(`Bienvenido ${user.displayName || "usuario"} 🎉`);
      setTimeout(() => setSuccess(null), 3000);

    } catch (error) {
      // 🔹 Maneja errores al iniciar sesión con Google
      console.error("Error en inicio de sesión con Google:", error);
      setError("Error al registrarse con Google. Intenta de nuevo.");
    } finally {
      setLoading(false); // Desactiva el modo carga
    }
  };

  // 🔸 Retorno del componente (la parte visual / UI)
  return (
    <>
      {/* Cabecera del sitio */}
      <Header showLoginButton={true} />

      {/* Sección principal de registro */}
      <section className="relative overflow-hidden min-h-screen bg-linear-to-br from-white via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 py-20 relative">
          <div className="md:grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* 🟣 COLUMNA IZQUIERDA: Texto y enlaces */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-purple-900">
                Crea tu cuenta y comienza a construir
              </h1>
              <p className="mt-5 text-purple-800 text-lg">
                Regístrate para acceder a todas las funcionalidades y llevar tus
                proyectos al siguiente nivel.
              </p>

              {/* Botones de navegación */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#features"
                  className="inline-flex items-center rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-semibold px-5 py-3 shadow-lg shadow-purple-300/40"
                >
                  Ver características
                </Link>
                <Link
                  href="/#pricing"
                  className="inline-flex items-center rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-900 font-semibold px-5 py-3"
                >
                  Planes
                </Link>
              </div>

              {/* Texto pequeño informativo */}
              <div className="mt-6 text-xs text-purple-700">
                Regístrate gratis. No se requiere tarjeta de crédito.
              </div>
            </div>

            {/* 🟣 COLUMNA DERECHA: Formulario de registro */}
            <div className="bg-white border border-purple-100 rounded-2xl p-6 shadow-[0_10px_30px_rgba(149,123,255,0.15)] backdrop-blur">
              {/* Encabezado del formulario */}
              <header className="mb-6 text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-purple-100 mb-3">
                  {/* Icono de usuario */}
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-purple-700"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-5.33 0-8 2.67-8 6v1h16v-1c0-3.33-2.67-6-8-6Z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-purple-900">
                  Crear cuenta
                </h2>
                <p className="mt-1 text-sm text-purple-500">
                  Completa los campos para registrarte.
                </p>
              </header>

              {/* 🟣 FORMULARIO */}
              <form onSubmit={onSubmit} className="space-y-4">

                {/* Campo nombre */}
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-purple-900">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    required
                    className="w-full rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-purple-900 outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Campo email */}
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-purple-900">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="tucorreo@dominio.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-purple-900 outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Campo contraseña */}
                <div>
                  <label htmlFor="password" className="mb-1 block text-sm font-medium text-purple-900">
                    Contraseña
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8} // mínima seguridad básica
                    className="w-full rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-purple-900 outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Confirmar contraseña */}
                <div>
                  <label htmlFor="confirm" className="mb-1 block text-sm font-medium text-purple-900">
                    Confirmar contraseña
                  </label>
                  <input
                    id="confirm"
                    name="confirm"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-purple-900 outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Checkbox de términos y link a login */}
                <div className="flex items-center justify-between text-sm">
                  <label className="inline-flex items-center gap-2 text-purple-900">
                    <input
                      type="checkbox"
                      className="rounded border-purple-400 text-purple-600 focus:ring-purple-400"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                    />
                    Acepto términos y privacidad
                  </label>
                  <a
                    href="/login"
                    className="text-purple-700 hover:text-purple-500 font-medium"
                  >
                    ¿Ya tienes cuenta?
                  </a>
                </div>

                {/* Mensaje de error si ocurre */}
                {error && (
                  <p className="rounded-xl bg-red-50 border border-red-200 p-2 text-sm text-red-700">
                    {error}
                  </p>
                )}

                {/* Mensaje de éxito */}
                {success && (
                  <p className="rounded-xl bg-green-50 border border-green-200 p-2 text-sm text-green-700">
                    {success}
                  </p>
                )}

                {/* Botón de crear cuenta */}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 transition-all shadow-md shadow-purple-300/40"
                >
                  {loading ? "Creando..." : "Crear cuenta"}
                </button>
              </form>

              {/* Separador visual */}
              <div className="my-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-purple-200" />
                <span className="text-xs text-purple-500">o</span>
                <div className="h-px flex-1 bg-purple-200" />
              </div>

              {/* Botón de Google */}
              <button
                className="w-full rounded-xl border border-purple-300 bg-purple-50 hover:bg-purple-100 px-4 py-2 font-medium text-purple-900 inline-flex items-center justify-center gap-2"
                aria-label="Continuar con Google"
                type="button"
                onClick={signupWithGoogle}
                disabled={loading}
              >
                {loading ? (
                  "Conectando..."
                ) : (
                  <>
                    {/* Logo de Google (SVG) */}
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M21.35 11.1h-9.18v2.98h5.27a4.52 4.52 0 0 1-1.95 2.96 6.06 6.06 0 0 1-3.32.96 6.06 6.06 0 0 1-4.28-1.78 6.26 6.26 0 0 1-1.76-4.4 6.25 6.25 0 0 1 1.76-4.4 6.06 6.06 0 0 1 4.28-1.78c1.46 0 2.78.5 3.82 1.33l2.1-2.1A9.3 9.3 0 0 0 12.17 2 9.1 9.1 0 0 0 5.7 4.7 9.25 9.25 0 0 0 3 11.82a9.25 9.25 0 0 0 2.7 7.12A9.1 9.1 0 0 0 12.17 22c2.49 0 4.57-.82 6.08-2.37 1.56-1.56 2.41-3.77 2.41-6.42 0-.68-.05-1.28-.31-2.11Z" />
                    </svg>
                    Continuar con Google
                  </>
                )}
              </button>

              {/* Link a ayuda / FAQ */}
              <p className="mt-6 text-center text-sm text-purple-600">
                ¿Necesitas ayuda?{" "}
                <Link
                  href="/#faq"
                  className="text-purple-800 hover:text-purple-900 font-medium"
                >
                  FAQ
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer vacío (puedes llenarlo después) */}
      <footer className="border-t border-purple-100 py-8 text-center text-sm text-purple-600 bg-white"></footer>
    </>
  );
}
