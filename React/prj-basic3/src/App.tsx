import FormBasico from "./components/FormBasico";
import Login from "./components/Login";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-white text-slate-800 antialiased">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-8 lg:py-16">
        <header className="flex flex-col gap-3">
          <span className="inline-flex w-fit items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700 ring-1 ring-inset ring-amber-200">
            React · Formularios
          </span>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Ejemplo de uso de formularios en React
          </h1>
          <p className="max-w-prose text-base leading-relaxed text-slate-500">
            Dos ejemplos de manejo de formularios: uno con el comportamiento
            nativo y otro controlado con el hook <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-700 ring-1 ring-inset ring-slate-200">useActionState</code>.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <FormBasico />
          <Login />
        </div>
      </main>
    </div>
  );
}

export default App;
