
import { useState } from "react";
import api from "../services/api";
import NavBar from "../components/NavBar.jsx";

export default function Filter() {
  const [minP, setMinP] = useState(100);
  const [maxP, setMaxP] = useState(1000);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  async function onFetch(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.get(`/filter-indian/?min=${minP}&max=${maxP}`);
      setRows(data.results || []);
    } catch {
      alert("Failed to fetch");
    }
    setLoading(false);
  }

  return (
    <>
      <NavBar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="card">
          <form onSubmit={onFetch} className="grid sm:grid-cols-4 gap-3 mb-6">
            <input className="input" type="number" value={minP} onChange={e=>setMinP(e.target.value)} placeholder="Min price" />
            <input className="input" type="number" value={maxP} onChange={e=>setMaxP(e.target.value)} placeholder="Max price" />
            <button className="btn sm:col-span-1 col-span-2">{loading ? "Loading..." : "Filter"}</button>
          </form>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-400">
                  <th className="py-2 pr-4">Ticker</th>
                  <th className="py-2 pr-4">Price (INR)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-slate-700">
                    <td className="py-2 pr-4">{r.ticker}</td>
                    <td className="py-2 pr-4">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className="text-slate-400 mt-4">No matches in that range.</p>}
          </div>
        </div>
      </main>
    </>
  );
}
