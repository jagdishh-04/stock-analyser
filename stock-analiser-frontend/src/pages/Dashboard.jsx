
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar.jsx";

const Card = ({ title, desc, to }) => (
  <Link to={to} className="card hover:scale-[1.01] transition">
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-slate-400">{desc}</p>
  </Link>
);

export default function Dashboard() {
  return (
    <>
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">What would you like to do?</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title="Historical Graph" desc="Plot past performance of any stock" to="/historical" />
          <Card title="1-Month Prediction" desc="Forecast next month using ML" to="/predict" />
          {/* <Card title="Recent News (AI-summary)" desc="Latest headlines for your stock" to="/news" /> */}
          <Card title="Info of any stock" desc="some corlines based on ai" to="/summary" />
          <Card title="Indian Stocks by Price" desc="Filter NIFTY50 within your price range" to="/filter" />
          <Card title="Comparison" desc="Compare the multiple tickers" to="/portfoliocompare" />
        </div>
      </main>
    </>
  );
}
