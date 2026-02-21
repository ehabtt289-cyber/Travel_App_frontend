"use client"
import { motion } from "framer-motion"    
function  CTA(){
   return(
     <section className="relative overflow-hidden min-h-screen flex items-center">
        <motion.div className="absolute -top-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"
           animate={{y:[0,-40,0],x:[0,-20,0]}} transition={{duration:10,repeat:Infinity}}
          />

       <motion.div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        animate={{y:[0,-40,0],x:[0,-20,0]}} transition={{duration:12,repeat:Infinity}}
       />

       <div className="relative max-w-4xl mx-auto px-6 text-center">
         <motion.h2 initial={{opacity:0,y:30}}  whileInView={{y:0,opacity:1}} transition={{duration:0.6}}
            className="text-4xl md:text-6xl font-bold text-gray-800"
           >
           Ready to <span className="text-green-600">Your </span>Next  
           <span className="text-green-600"> Adventure?</span>
         </motion.h2>

         <motion.p initial={{opacity:0,y:30}} whileInView={{y:0,opacity:1}} transition={{duration:0.4}} 
           className="mt-6 text-lg text-gray-600"
           >
            Join us today and start your journey with us. We'll help you find the perfect destination for your next adventure.
         </motion.p>

         <motion.div initial={{opacity:0,scale:0.9}} whileInView={{scale:1,opacity:1}} transition={{duration:0.4}}
           className="mt-10"
           >
           <button className="bg-white text-green-700 font-semibold px-11 py-4 rounded-full shadow-xl hover:scale-105 transition">
              Get Started
            </button>
         
         </motion.div>
       </div>
       
     </section>
   )
}
export default CTA