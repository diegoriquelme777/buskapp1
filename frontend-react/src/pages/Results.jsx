export default function Results({ category, onBack }) {
  return (
    <div className="min-h-screen bg-white px-6 py-8">
      <h2 className="text-2xl font-bold mb-4">
        {category}
      </h2>

      <p className="text-gray-600 mb-6">
        Locales cercanos a tu ubicación
      </p>

      <div className="space-y-4">
        <div className="border rounded-xl p-4 shadow-sm">
          <p className="font-medium">Local Ejemplo 1</p>
          <p className="text-sm text-gray-500">A 500 metros</p>
        </div>

        <div className="border rounded-xl p-4 shadow-sm">
          <p className="font-medium">Local Ejemplo 2</p>
          <p className="text-sm text-gray-500">A 1.2 km</p>
        </div>
      </div>

      <button
        onClick={onBack}
        className="mt-6 text-blue-600"
      >
        ⬅ Volver
      </button>
    </div>
  )
}
