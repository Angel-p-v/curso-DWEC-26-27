function Avatar({ nombre }: { nombre: string }) {
  const palabras = nombre.split(" ");
  const iniciales = palabras.map((p) => p[0]);
  return (
    <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 font-bold text-lg flex items-center justify-center shrink-0">
      {iniciales.join("").toUpperCase()}
    </div>
  );
}

export default Avatar;
