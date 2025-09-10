
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Signup() {
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      username: form.get("username"),
      email: form.get("email"),
      password: form.get("password"),
    };
    try {
      await api.post("/auth/register/", payload);
      const { data } = await api.post("/auth/login/", { username: payload.username, password: payload.password });
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      nav("/");
    } catch (err) {
      alert("Sign up failed. Try a different username.");
    }
  }

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2">Create account</h1>
        <form onSubmit={onSubmit} className="space-y-4 mt-4">
          <input name="username" placeholder="Username" className="input" required />
          <input name="email" placeholder="Email (optional)" className="input" />
          <input name="password" type="password" placeholder="Password" className="input" required />
          <button className="btn w-full">Sign up</button>
        </form>
        <p className="text-sm text-slate-400 mt-4">
          Already have an account? <Link to="/login" className="link">Log in</Link>
        </p>
      </div>
    </div>
  );
}
