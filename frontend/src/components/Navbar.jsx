export default function Navbar() {
  return (
    <div className="h-16 bg-slate-800 flex items-center justify-between px-6">

      <input
        type="text"
        placeholder="Search IOC..."
        className="bg-slate-700 text-white px-4 py-2 rounded-lg w-96 outline-none"
      />

      <div className="text-white">
        Admin
      </div>

    </div>
  );
}