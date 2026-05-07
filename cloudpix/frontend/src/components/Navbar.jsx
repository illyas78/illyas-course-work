import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <nav className="bg-black/70 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white"
        >
          CloudPix
        </motion.h1>

        <div className="flex gap-4">
          <Link to="/login">
            <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-xl text-white font-medium">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="bg-emerald-500 hover:bg-emerald-600 transition px-5 py-2 rounded-xl text-white font-medium">
              Register
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;