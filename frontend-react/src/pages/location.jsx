export default function Location({ onNext }) {
  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Selecciona tu ubicación
      </h2>

      <div className="space-y-4">
        <select className="w-full border rounded-xl p-3">
          <option>Selecciona comuna</option>
          <option>Santiago</option>
          <option>Providencia</option>
          <option>Maipú</option>
        </select>

        <select className="w-full border rounded-xl p-3">
          <option>Radio de búsqueda</option>
          <option>1 km</option>
          <option>3 km</option>
          <option>5 km</option>
        </select>

        <button
          onClick={onNext}
          className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
