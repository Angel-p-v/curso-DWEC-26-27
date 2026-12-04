function FormBasico() {
  function mostrarTexto(datos: FormData): void {
    //1. una variable por cada elemento que quiero extraer del formulario
    const texto = datos.get("texto");
    //2. validamos los datos pq todo lo q pongamos es texto
    if (typeof texto === "string") {
      console.log(texto);
    }
  }

  return (
    <section className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-lg" aria-hidden="true">📝</span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Formulario básico</h2>
          <p className="text-sm text-slate-500">Envío nativo con FormData</p>
        </div>
      </div>

      <form action={mostrarTexto} className="flex flex-1 flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700">Texto</span>
          <input
            type="text"
            name="texto"
            aria-label="texto"
            placeholder="Escribe algo…"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </label>

        <button
          type="submit"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:bg-indigo-700"
        >
          Enviar información
        </button>

        <p aria-live="polite"></p>
      </form>
    </section>
  );
}

export default FormBasico;
