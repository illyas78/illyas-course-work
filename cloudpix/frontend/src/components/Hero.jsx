import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-indigo-950 text-white">
      <div className="text-center max-w-4xl px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl font-bold leading-tight"
        >
          Share Moments
          <span className="text-blue-500"> Beautifully</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-xl text-slate-300"
        >
          A scalable cloud-native media sharing platform powered by Azure.
        </motion.p>

        <div className="mt-10 flex justify-center gap-5">
          <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-2xl text-lg font-semibold">
            Explore Photos
          </button>

          <button className="border border-white/20 hover:bg-white/10 transition px-8 py-4 rounded-2xl text-lg font-semibold">
            Become Creator
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;