
import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function NavBar() {
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    nav("/login");
  };
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-slate-900/70 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">Stock Analiser</Link>
        <nav className="flex items-center gap-4">
          <Link to="/" className="link">Dashboard</Link>
          <button onClick={logout} className="btn !bg-slate-700 hover:!bg-slate-600">
            <LogOut className="w-4 h-4 mr-2"/> Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
