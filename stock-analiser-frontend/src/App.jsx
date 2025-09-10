
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Historical from "./pages/Historical.jsx";
import Predict from "./pages/Predict.jsx";
import Summary from "./pages/Summary.jsx";
import Filter from "./pages/Filter.jsx";
import PortfolioCompare from "./pages/PortfolioCompare.jsx"; // correct path


export default function App() {
  return (
    <Routes>
      <Route path="/" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path="/historical" element={
        <ProtectedRoute><Historical /></ProtectedRoute>
      } />
      <Route path="/predict" element={
        <ProtectedRoute><Predict /></ProtectedRoute>
      } />
      <Route path="/summary" element={
        <ProtectedRoute><Summary /></ProtectedRoute>
      } />
      <Route path="/summary/:ticker" element={<Summary />} />
      <Route path="/filter" element={
        <ProtectedRoute><Filter /></ProtectedRoute>
      } />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<Navigate to="/" />} />
      <Route path="/portfoliocompare" element={
        <ProtectedRoute><PortfolioCompare /></ProtectedRoute>
      } />

    </Routes>
  );
}
