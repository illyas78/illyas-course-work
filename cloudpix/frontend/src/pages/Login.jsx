import { useState } from "react";

function Login() {
  const [role, setRole] = useState("consumer");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-black to-indigo-950 px-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-8">
          Welcome Back
        </h2>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setRole("consumer")}
            className={`flex-1 py-3 rounded-xl ${
              role === "consumer"
                ? "bg-blue-600"
                : "bg-white/10"
            }`}
          >
            Consumer
          </button>

          <button
            onClick={() => setRole("creator")}
            className={`flex-1 py-3 rounded-xl ${
              role === "creator"
                ? "bg-emerald-500"
                : "bg-white/10"
            }`}
          >
            Creator
          </button>
        </div>

        <form className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-4 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-4 outline-none"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-xl font-semibold text-lg">
            Login as {role}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;