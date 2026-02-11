export default function Navbar({ go }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3">
      <button onClick={() => go('home')}>🏠</button>
      <button onClick={() => go('categories')}>🔍</button>
      <button onClick={() => go('profile')}>👤</button>
    </nav>
  )
}
