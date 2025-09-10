
// import { useState } from "react";
// import api from "../services/api";
// import NavBar from "../components/NavBar.jsx";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// export default function Historical() {
//   const [ticker, setTicker] = useState("RELIANCE");
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   async function fetchData(e) {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const { data } = await api.get(`/historical/${ticker}/?period=1y&interval=1d`);
//       setData(data.data);
//     } catch (e) { alert("Could not fetch data"); }
//     setLoading(false);
//   }

//   return (
//     <>
//       <NavBar />
//       <main className="max-w-6xl mx-auto px-4 py-8">
//         <div className="card">
//           <form onSubmit={fetchData} className="flex flex-col sm:flex-row gap-3 mb-6">
//             <input className="input" value={ticker} onChange={e=>setTicker(e.target.value)} placeholder="Ticker e.g., RELIANCE or RELIANCE.NS" />
//             <button className="btn w-full sm:w-40">{loading ? "Loading..." : "Get Graph"}</button>
//           </form>
//           <div className="h-96">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={data}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="date" tick={{fontSize: 12}} minTickGap={32} />
//                 <YAxis tick={{fontSize: 12}} />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#ffff", // dark slate bg
//                     borderRadius: "8px",
//                     border: "none",
//                     color: "#000",
//                     padding: "10px",
//                   }}
//                   itemStyle={{ color: "#00ff00" }} // cyan text for price
//                   labelStyle={{ color: "#000" }} // yellow text for date
//                 />
//                 <Line type="monotone" stroke="#00ff00" dataKey="close" dot={false} strokeWidth={2} />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }
// import { useState, useEffect } from "react";
// import api from "../services/api";
// import NavBar from "../components/NavBar.jsx";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// export default function Historical() {
//   const [ticker, setTicker] = useState("RELIANCE");
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   async function fetchHistory(e) {
//     if (e) e.preventDefault();
//     setLoading(true);
//     try {
//       const { data } = await api.get(`/historical/${ticker}/`);
//       console.log("Historical API response:", data);
//       setData(data.history);
//     } catch (e) {
//       alert("Could not fetch history");
//     }
//     setLoading(false);
//   }

//   useEffect(() => {
//     fetchHistory(); // fetch on load
//   }, []);

//   return (
//     <>
//       <NavBar />
//       <main className="max-w-6xl mx-auto px-4 py-8">
//         <div className="card">
//           <form onSubmit={fetchHistory} className="flex flex-col sm:flex-row gap-3 mb-6">
//             <input
//               className="input"
//               value={ticker}
//               onChange={(e) => setTicker(e.target.value)}
//               placeholder="Ticker e.g., RELIANCE"
//             />
//             <button className="btn w-full sm:w-40">{loading ? "Loading..." : "Load History"}</button>
//           </form>

//           <div className="h-96">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={data}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="date" tick={{ fontSize: 12 }} minTickGap={32} />
//                 <YAxis tick={{ fontSize: 12 }} />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderRadius: "8px",
//                     border: "1px solid #475569",
//                     color: "white",
//                   }}
//                 />
//                 <Line
//                   type="monotone"
//                   dataKey="close"
//                   stroke="green"
//                   strokeWidth={2}
//                   dot={false}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }

import { useState } from "react";
import api from "../services/api";
import NavBar from "../components/NavBar.jsx";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function Historical() {
  const [ticker, setTicker] = useState("RELIANCE");
  const [range, setRange] = useState("1Y"); // default range
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchHistory(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.get(`/historical/${ticker}/?range=${range}`);
      console.log("History API response:", data);
      setData(data.history);
    } catch (e) {
      alert("Could not fetch historical data");
    }
    setLoading(false);
  }

  return (
    <>
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="card">
          <form onSubmit={fetchHistory} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              className="input"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              placeholder="Ticker e.g., RELIANCE"
            />

            <select
              className="input"
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option value="1M">1 Month</option>
              <option value="3M">3 Months</option>
              <option value="6M">6 Months</option>
              <option value="1Y">1 Year</option>
              <option value="5Y">5 Years</option>
              <option value="MAX">Max</option>
            </select>

            <button className="btn w-full sm:w-40">{loading ? "Loading..." : "Get History"}</button>
          </form>

          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} minTickGap={32} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderRadius: "8px",
                    border: "1px solid #475569",
                    color: "white",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="close"
                  stroke="#00ff00"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </>
  );
}
