
import { useState } from "react";
import api from "../services/api";
import NavBar from "../components/NavBar.jsx";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

export default function Predict() {
  const [ticker, setTicker] = useState("RELIANCE");
  const [days, setDays] = useState(22);
  const [chart, setChart] = useState([]);
  const [loading, setLoading] = useState(false);

  function mergeSeries(history, forecast) {
    const map = {};
    history.forEach(r => map[r.date] = { date: r.date, close: r.close });
    forecast.forEach(r => {
      if (!map[r.date]) map[r.date] = { date: r.date };
      map[r.date].predicted = r.predicted;
    });
    return Object.values(map).sort((a,b)=>a.date.localeCompare(b.date));
  }

  async function onFetch(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.get(`/predict/${ticker}/?days=${days}`);
      setChart(mergeSeries(data.history, data.forecast));
    } catch {
      alert("Prediction failed");
    }
    setLoading(false);
  }

  return (
    <>
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="card">
          <form onSubmit={onFetch} className="grid sm:grid-cols-3 gap-3 mb-6">
            <input className="input" value={ticker} onChange={e=>setTicker(e.target.value)} placeholder="Ticker e.g., RELIANCE" />
            <input className="input" type="number" min="5" max="60" value={days} onChange={e=>setDays(e.target.value)} />
            <button className="btn">{loading ? "Predicting..." : "Predict"}</button>
          </form>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" minTickGap={32} />
                <YAxis />
                <Tooltip //itemStyle={{ color: "#00ff00" }} // cyan text for price
                  labelStyle={{ color: "#000" }} />
                <Legend />
                <Line type="monotone" stroke="#00ff00" dataKey="close" dot={false} strokeWidth={2} name="Historical" />
                <Line type="monotone" stroke="#ff0000"  dataKey="predicted" dot={false} strokeWidth={2} name="Predicted" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </>
  );
}


// import { useState } from "react";
// import api from "../services/api";
// import NavBar from "../components/NavBar.jsx";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// export default function Predict() {
//   const [ticker, setTicker] = useState("RELIANCE");
//   const [days, setDays] = useState(30);
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   async function fetchPrediction(e) {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const { data } = await api.get(`/predict/${ticker}/?days=${days}`);
//       console.log("Prediction API response:", data);

//       // ✅ Merge history + predictions
//       const merged = [
//         ...data.history.map((d) => ({ date: d.date, actual: d.actual })), // past
//         ...data.predictions.map((d) => ({ date: d.date, predicted: d.predicted })) // future
//       ];

//       setData(merged);
//     } catch (e) {
//       alert("Could not fetch prediction");
//     }
//     setLoading(false);
//   }

//   return (
//     <>
//       <NavBar />
//       <main className="max-w-6xl mx-auto px-4 py-8">
//         <div className="card">
//           <form onSubmit={fetchPrediction} className="flex flex-col sm:flex-row gap-3 mb-6">
//             <input
//               className="input"
//               value={ticker}
//               onChange={(e) => setTicker(e.target.value)}
//               placeholder="Ticker e.g., RELIANCE"
//             />
//             <input
//               type="number"
//               className="input"
//               value={days}
//               onChange={(e) => setDays(e.target.value)}
//               placeholder="Days to predict"
//             />
//             <button className="btn w-full sm:w-40">{loading ? "Loading..." : "Predict"}</button>
//           </form>

//           <div className="h-96">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={data}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="date" tick={{ fontSize: 12 }} minTickGap={32} />
//                 <YAxis tick={{ fontSize: 12 }} />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b", // dark tooltip
//                     borderRadius: "8px",
//                     border: "1px solid #475569",
//                     color: "white",
//                   }}
//                 />
//                 {/* ✅ Actual past prices */}
//                 <Line
//                   type="monotone"
//                   dataKey="actual"
//                   stroke="blue"
//                   strokeWidth={2}
//                   dot={false}
//                 />
//                 {/* ✅ Predicted future prices */}
//                 <Line
//                   type="monotone"
//                   dataKey="predicted"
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
