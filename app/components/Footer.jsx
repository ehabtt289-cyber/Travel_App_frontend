"use client"
import { motion } from "framer-motion"  
import Link from "next/link"
import { Facebook, Instagram, X, Github } from "lucide-react"

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid gap-12 sm:grid-cols-2 md:grid-cols-4">

        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white">
            Next <span className="text-green-500">Travel</span>
          </h2>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            Explore the world with our curated travel destinations and unforgettable experiences.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/" className="hover:text-green-500 transition">Home</Link></li>
            <li><Link href="#Destinations" className="hover:text-green-500 transition">Destinations</Link></li>
            <li><Link href="#Features" className="hover:text-green-500 transition">Features</Link></li>
            <li><Link href="#Contact" className="hover:text-green-500 transition">Contact</Link></li>
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="#" className="flex items-center gap-2 hover:text-green-500 transition">
                <Facebook size={18}/> Facebook
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center gap-2 hover:text-green-500 transition">
                <Instagram size={18}/> Instagram
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center gap-2 hover:text-green-500 transition">
                <X size={18}/> X
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center gap-2 hover:text-green-500 transition">
                <Github size={18}/> Github
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-white">
            Join Our Newsletter
          </h3>
          <p className="mt-4 text-sm text-gray-400">
            Subscribe to get travel updates and special offers.
          </p>

          <form className="mt-4 flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 text-sm rounded-l-md bg-gray-800 text-white focus:outline-none"
            />
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 transition px-4 py-2 text-sm rounded-r-md text-white"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Next Travel. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer