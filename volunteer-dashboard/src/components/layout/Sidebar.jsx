export default function Sidebar() {
  return (
    <aside className="fixed top-16 left-0 bottom-0 w-56 bg-gray-900 text-gray-100 pt-4 overflow-y-auto z-10">
      <nav className="space-y-2">
        <a href="#" className="block px-4 py-2 hover:bg-gray-800">Home</a>
        <a href="#" className="block px-4 py-2 hover:bg-gray-800">Tasks</a>
        <a href="#" className="block px-4 py-2 hover:bg-gray-800">Profile</a>
      </nav>
    </aside>
  );
}
