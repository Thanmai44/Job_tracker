import { useState } from "react";
import { useDispatch } from "react-redux";
import API from "../services/api";
import { setToken } from "../store/authSlice";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSignup, setIsSignup] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isSignup ? "/auth/signup" : "/auth/login";
      const res = await API.post(endpoint, form);
      dispatch(setToken(res.data.token));
    } catch (err) {
      alert(err.response?.data?.message || "Error signing in");
    }
  };

  return (
    <div className="min-h-screen bg-[#02060f] flex items-center justify-center px-6 py-10 text-white">
      <div className="mx-auto grid w-full max-w-5xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-center gap-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">
            {isSignup ? "Welcome aboard" : "Welcome back"}
          </p>
          <h1 className="text-4xl font-semibold leading-tight">
            {isSignup ? "Create your account" : "Sign in to your account"}
          </h1>
          <p className="max-w-xl text-slate-400">
            {isSignup
              ? "Sign up now to start tracking your applications and staying on top of every interview."
              : "Access your application tracker, manage job statuses, and keep your job search organized."}
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[#08101d]/90 p-8 shadow-[0_30px_80px_-40px_rgba(14,116,144,0.7)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block text-sm text-slate-400">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="mt-3 w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="block text-sm text-slate-400">
              Password
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                className="mt-3 w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-3xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              {isSignup ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="font-semibold text-cyan-300 hover:text-cyan-200"
            >
              {isSignup ? "Sign in" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;