import { useActionState } from "react";

function Login() {
  // react llama a esta funcion cuando enviar el formulario
  // cuando se le pone _ a 1 varaible esq esa variable no la necesitamos o no la vamos a utilizar
  function comprobarLogin(_mensajeAnterio: string, datos: FormData): string {
    const usuario = datos.get("usuario");
    const password = datos.get("password");

    if (usuario === "angel" && password === "1234") {
      return `Bienvenido ${usuario}`;
    }

    return "Usuario o contraseña incorrecta";
  }

  //function Login() {
  // function enviarViejo(datos: FormData): void {
  //   const usuario = datos.get("usuario");
  //   const password = datos.get("password");
  // }

  // useActionState es un hoojs que permite obtener los elementos del formulario y guardarlos en variables
  // - mensaje --> contiene el txto que devolvio la function_a_ejecutar
  // - enviar --> es la funcion q conectamos al formulario
  // - valor_inicial --> es el mensaje inicial antes del primer intento
  // const [mensaje, enviar] = useActionState(function_a_ejecutar, valor_inicial);

  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  return (
    <section className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-lg" aria-hidden="true">🔐</span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Login</h2>
          <p className="text-sm text-slate-500">Con el hook useActionState</p>
        </div>
      </div>

      <form action={enviar} className="flex flex-1 flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700">Usuario</span>
          <input
            type="text"
            name="usuario"
            required
            autoComplete="username"
            placeholder="angel"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </label>

        <button
          type="submit"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:bg-indigo-700"
        >
          Entrar
        </button>

        {mensaje && (
          <p
            role={mensaje.startsWith("Bienvenido") ? "status" : "alert"}
            className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
              mensaje.startsWith("Bienvenido")
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
                : "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200"
            }`}
          >
            {mensaje}
          </p>
        )}
      </form>
    </section>
  );
}

export default Login;
