
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      username: form.get("username"),
      password: form.get("password"),
    };
    try {
      const { data } = await api.post("/auth/login/", payload);
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      nav("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  }

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
        <p className="text-sm text-slate-400 mb-6">Sign in to your account</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <input name="username" placeholder="Username" className="input" required />
          <input name="password" type="password" placeholder="Password" className="input" required />
          <button className="btn w-full">Login</button>
        </form>
        <p className="text-sm text-slate-400 mt-4">
          New here? <Link to="/signup" className="link">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
