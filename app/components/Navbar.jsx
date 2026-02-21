"use client"
import {motion} from "framer-motion"

function  Navbar(){
   return(
     <motion.div initial={{y:-60, opacity:0}} animate={{y:0, opacity:1}}
       className="fixed w-full z-50 bg-white/80 backdrop-blur border-b"
       >
        <div className="max-w-7xl max-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">Adventure</h1>
          <div className="hidden md:flex gap-6 text-sm">
             <a href="#" className="hover:text-green-600 text-[20px]">Home</a>
             <a href="#Destinations" className="hover:text-green-600 text-[20px]">Destinations</a>
             <a href="#Features" className="hover:text-green-600 text-[20px]">Features</a>
             <a href="#" className="hover:text-green-600 text-[20px]">Contact</a>
          </div>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700">Download App</button>
        </div>
     
     </motion.div>
   )
}
export default Navbar