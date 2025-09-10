
// import { useState } from "react";
// import api from "../services/api";
// import NavBar from "../components/NavBar.jsx";

// export default function News() {
//   const [ticker, setTicker] = useState("RELIANCE");
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(false);

//   async function fetchNews(e) {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const { data } = await api.get(`/news/${ticker}/`);
//       setArticles(data.articles || []);
//     } catch {
//       alert("Could not load news");
//     }
//     setLoading(false);
//   }

//   return (
//     <>
//       <NavBar />
//       <main className="max-w-5xl mx-auto px-4 py-8">
//         <div className="card">
//           <form onSubmit={fetchNews} className="flex flex-col sm:flex-row gap-3 mb-6">
//             <input className="input" value={ticker} onChange={e=>setTicker(e.target.value)} placeholder="Ticker e.g., RELIANCE" />
//             <button className="btn w-full sm:w-40">{loading ? "Loading..." : "Get News"}</button>
//           </form>
//           <ul className="space-y-4">
//             {/* {articles.map((a, i) => (
//               <li key={i} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700">
//                 <div className="text-sm text-slate-400">{a.publisher} • {a.date}</div>
//                 <a href={a.link} target="_blank" className="block text-lg font-semibold mt-1 link" rel="noreferrer">{a.title}</a>
//                 <p className="text-slate-300 mt-1">{a.summary}</p>
//               </li>
//             ))} */}
//             {articles.map((a, idx) => (
//             <div key={idx} className="p-4 border-b">
//               <h3 className="font-bold text-lg">
//                 <a href={a.link} target="_blank" rel="noopener noreferrer">
//                   {a.title}
//                 </a>
//               </h3>
//               {a.publisher && (
//                 <p className="text-sm text-gray-500">Source: {a.publisher}</p>
//               )}
//               {a.summary && (
//                 <p className="text-sm mt-1">{a.summary}</p>
//               )}
//               <p className="text-xs text-gray-400 mt-1">{a.date}</p>
//             </div>
//           ))}

//           </ul>
//           {articles.length === 0 && <p className="text-slate-400">No news yet.</p>}
//         </div>
//       </main>
//     </>
//   );
// }
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import api from "../services/api";

// function Summary({ ticker }) {
//   const [summary, setSummary] = useState("");

//   useEffect(() => {
//     const fetchSummary = async () => {
//       try {
//         const { data } = await api.get(`/summary/${ticker}/`);
//         setSummary(data.summary);
//       } catch (err) {
//         console.error("Error fetching summary", err);
//       }
//     };
//     if (ticker) fetchSummary();
//   }, [ticker]);

//   return (
//     <div className="p-4 border rounded">
//       <h2 className="font-bold text-xl mb-2">AI Stock Summary</h2>
//       <p className="text-gray-700">{summary}</p>
//     </div>
//   );
// }

// export default Summary;
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../services/api";
// function Summary() {
//   const { ticker } = useParams();
//   const navigate = useNavigate();
//   const [inputTicker, setInputTicker] = useState("");
//   const [summary, setSummary] = useState("");

//   useEffect(() => {
//     const fetchSummary = async () => {
//       if (!ticker) return;
//       try {
//         const { data } = await api.get(`/summary/${ticker}/`);
//         setSummary(data.summary);
//       } catch (err) {
//         console.error("Error fetching summary", err);
//         setSummary("Could not fetch summary.");
//       }
//     };
//     fetchSummary();
//   }, [ticker]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (inputTicker.trim()) {
//       navigate(`/summary/${inputTicker.toUpperCase()}`);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">AI Stock Summary</h2>

//       {!ticker && (
//         <form onSubmit={handleSubmit} className="mb-4">
//           <input
//             type="text"
//             placeholder="Enter stock ticker (e.g. RELIANCE)"
//             value={inputTicker}
//             onChange={(e) => setInputTicker(e.target.value)}
//             className="border px-3 py-2 rounded mr-2"
//           />
//           <button
//             type="submit"
//             className="bg-blue-600 text-white px-4 py-2 rounded"
//           >
//             Get Summary
//           </button>
//         </form>

//       )}

//       {ticker && <p className="text-yellow-700 whitespace-pre-line">{summary}</p>}
//     </div>
//   );
// }

// export default Summary;
import React, { useState } from "react";
import api from "../services/api";
import NavBar from "../components/NavBar";

export default function Summary() {
  const [ticker, setTicker] = useState("");
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchSummary(e) {
    e.preventDefault();
    if (!ticker) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/summary/${ticker}/`);
      setSummary(data.summary || []);
    } catch (err) {
      setError("Failed to fetch summary. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <NavBar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">AI Stock Summary</h1>

        {/* Input Form */}
        <form onSubmit={fetchSummary} className="flex gap-2 mb-6">
          <input
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="Enter stock ticker (e.g. RELIANCE)"
            className="input flex-1"
            required
          />
          <button type="submit" className="btn">
            Get Summary
          </button>
        </form>

        {/* Error */}
        {error && <p className="text-red-500 mb-4">{error}</p>}

        {/* Loading */}
        {loading && <p className="text-slate-400">Loading...</p>}

        {/* Summary */}
        {summary.length > 0 && (
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-lg">
                {ticker}
              </span>
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              {summary.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </>
  );
}
