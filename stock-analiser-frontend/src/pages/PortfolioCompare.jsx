// import React, { useState, useEffect } from "react";
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from "recharts";

// const COLORS = ["#8884d8", "#82ca9d", "#ff7300", "#ff0000", "#00c49f", "#0088fe"];

// const PortfolioCompare = ({ tickers = ["RELIANCE", "TCS", "INFY"] }) => {
//   const [data, setData] = useState(null);
//   const [range, setRange] = useState("1Y");

//   useEffect(() => {
//   Promise.all(
//     tickers.map(ticker =>
//       fetch(`/api/historical/${ticker}/?range=6M`)
//         .then(res => res.json())
//         .then(data => {
//           console.log("Response for", ticker, data);
//           return data;
//         })
//     )
//   ).then(responses => {
//     const merged = {};
//     responses.forEach((stock, idx) => {
//       if (!stock.history) return; // safeguard
//       stock.history.forEach(point => {
//         if (!merged[point.date]) merged[point.date] = { date: point.date };
//         merged[point.date][tickers[idx]] = point.close;
//       });
//     });
//     setData(Object.values(merged));
//   });
// }, [tickers]);


//   if (!data) return <p>Loading portfolio comparison...</p>;

//   // Transform data for recharts
//   const merged = {};
//   Object.keys(data).forEach((ticker) => {
//     data[ticker].forEach((point) => {
//       if (!merged[point.date]) merged[point.date] = { date: point.date };
//       merged[point.date][ticker] = point.normalized; // use normalized for comparison
//     });
//   });

//   const chartData = Object.values(merged);

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">Portfolio Comparison</h2>

//       {/* Dropdown */}
//       <div className="mb-4">
//         <label className="mr-2">Range:</label>
//         <select value={range} onChange={(e) => setRange(e.target.value)}>
//           <option value="1M">1M</option>
//           <option value="3M">3M</option>
//           <option value="6M">6M</option>
//           <option value="1Y">1Y</option>
//           <option value="5Y">5Y</option>
//           <option value="MAX">MAX</option>
//         </select>
//       </div>

//       {/* Chart */}
//       <ResponsiveContainer width="100%" height={400}>
//         <LineChart data={chartData}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="date" />
//           <YAxis />
//           <Tooltip />
//           <Legend />

//           {Object.keys(data).map((ticker, index) => (
//             <Line
//               key={ticker}
//               type="monotone"
//               dataKey={ticker}
//               stroke={COLORS[index % COLORS.length]}
//               name={ticker}
//               dot={false}
//             />
//           ))}
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default PortfolioCompare;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar.jsx";
import api from "../services/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";

export default function PortfolioCompare() {
  const [tickers, setTickers] = useState("INFY,TCS,RELIANCE");
  const [range, setRange] = useState("6M");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function handleCompare() {
    const token = localStorage.getItem("access"); // ✅ your login stores "access"
    if (!token) {
      alert("Please login again. No access token found.");
      nav("/login");
      return;
    }

    const payload = {
      tickers: tickers
        .split(",")
        .map((t) => t.trim().toUpperCase())
        .filter(Boolean),
      range,
    };

    setLoading(true);
    try {
      // api already has baseURL http://localhost:8000/api and sends Authorization: Bearer <access>
      const res = await api.post("/portfolio-compare/", payload);
      // Backend returns: { portfolio: { TICKER: [{date, close}, ...], ... } }
      setData(res.data.portfolio);
    } catch (err) {
      // Nice error popup with backend details if available
      const status = err?.response?.status;
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        err?.message ||
        "Unknown error";
      alert(`❌ Compare failed (HTTP ${status ?? "?"}): ${msg}`);
      if (status === 401) {
        // token expired or invalid
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        nav("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4">
      <NavBar />
      <h2 className="text-xl font-bold mb-4">Portfolio Comparison</h2>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          value={tickers}
          onChange={(e) => setTickers(e.target.value)}
          placeholder="Enter tickers (comma separated)"
          className="input"
          style={{ minWidth: 280 }}
        />

        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="input"
          style={{ width: 120 }}
        >
          <option value="1M">1M</option>
          <option value="3M">3M</option>
          <option value="6M">6M</option>
          <option value="1Y">1Y</option>
          <option value="5Y">5Y</option>
          <option value="MAX">MAX</option>
        </select>

        <button
          onClick={handleCompare}
          className="btn"
          disabled={loading}
          style={{ width: 140 }}
        >
          {loading ? "Comparing..." : "Compare"}
        </button>
      </div>

      {!data && <p>Enter tickers and click Compare.</p>}

      {data && (
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} minTickGap={32} />
              <YAxis />
              <Tooltip contentStyle={{color:"black"}} />
              <Legend />
              {Object.keys(data).map((sym, i) => (
                <Line
                  key={sym}
                  type="monotone"
                  dataKey="close"
                  data={data[sym]}
                  stroke={["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"][i % 6]}
                  name={sym}
                  dot={false}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
