export default function Categories({ onSelect }) {
  const categories = [
    { name: 'Minimarket', icon: '🟩' },
    { name: 'Botillería', icon: '🍺' },
    { name: 'Verdulería', icon: '🥬' },
    { name: 'Panadería', icon: '🍞' },
  ]

  return (
    <div className="min-h-screen bg-white px-6 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Categorías
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {categories.map(cat => (
          <div
            key={cat.name}
            onClick={() => onSelect(cat.name)}
            className="border rounded-2xl p-6 text-center shadow-sm active:scale-95"
          >
            <div className="text-3xl mb-2">{cat.icon}</div>
            <p className="font-medium">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
