"use client"
import { motion } from "framer-motion"
import { Map, Compass, Mountain, Tent } from "lucide-react"

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="space-y-6"
        >
          <motion.span
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block px-4 py-2 mb-4 bg-green-100 text-green-600 rounded-full text-sm"
          >
            Adventure Starts Here
          </motion.span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Explore the World with
            <span className="text-green-600"> Adventure</span>
          </h1>

          <p className="text-gray-600 text-lg">
            Discover breathtaking destinations, plan your trips, and make unforgettable memories with our travel app.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full transition">
              Start Exploring
            </button>
            <button className="border border-green-600 text-green-600 px-8 py-3 rounded-full hover:bg-green-100 transition">
              How it Works
            </button>
          </div>
        </motion.div>

        {/* Right Image Section */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-md">
            <img
              src="/images/hero.png"
              alt="Hero"
              className="rounded-3xl shadow-2xl w-full relative z-10" 
            />

            {/* Floating Icons */}
            <FloatingIcon icon={<Compass size={22} />} className="top-6 left-6" delay={2} />
            <FloatingIcon icon={<Map size={22} />} className="bottom-10 left-8" delay={3.5} />
            <FloatingIcon icon={<Mountain size={22} />} className="top-8 right-6" delay={4.5} />
            <FloatingIcon icon={<Tent size={22} />} className="bottom-6 right-8" delay={1.5} />
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero

function FloatingIcon({ icon, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y:0 
      }}
      transition={{
        duration: 3,
        delay: delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={`absolute z-20 bg-white shadow-xl rounded-full p-3 text-green-600 ${className}`}
    >
      {icon}
    </motion.div>
  )
}

