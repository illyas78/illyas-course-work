function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-950 to-indigo-950 px-6">
      <div className="w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 text-white shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-8">
          Create Account
        </h2>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-white/10 rounded-xl px-4 py-4 outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-white/10 rounded-xl px-4 py-4 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/10 rounded-xl px-4 py-4 outline-none"
          />

          <select className="w-full bg-white/10 rounded-xl px-4 py-4 outline-none">
            <option value="consumer">Consumer</option>
            <option value="creator">Creator</option>
          </select>

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 transition py-4 rounded-xl font-semibold text-lg">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;