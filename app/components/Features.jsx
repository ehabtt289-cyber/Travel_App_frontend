"use client"
import { motion } from "framer-motion"
import {Map,Compass,CalendarCheck} from "lucide-react"

const feature =[
  {
    title:"Offline Maps",
    description:"Access maps without internet connection",
    icon:Map
  },
  {
    title:"Navigation",
    description:"Navigate to your destination with ease",
    icon:Compass
  },
  {
    title:"Booking",
    description:"Book your trip with ease",
    icon:CalendarCheck
  }
  
]
function  Features(){
   return(
     <section className="relative overflow-hidden min-h-screen py-28" id="Features">
        <div className="max-w-7xl mx-auto px-6">
           <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} viewport={{once:true}}
             className="text-center mb-20"
             >

             <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
                powerful<span className="text-green-600"> Features</span>
               
             </h2>
             <p className="text-gray-600 mt-4 max-w-xl mx-auto"> 
                Explore the world with our curated travel destinations
             </p>
               
             
           </motion.div>

          <div className="grid md:grid-cols-3 gap-10 sm:grid-cols-4">
            {feature.map((feature,index)=>{
              const Icon = <feature.icon size={40} strokeWidth={1.5}/>

              return(
                <motion.div key={index} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} viewport={{once:true}}
                   transition={{duration:0.5,delay:index*0.1}} className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-white shadow-md hover:shadow-xl transition-shadow">
                   {Icon}
                   <h3 className="text-2xl font-bold text-green-600 ">{feature.title}</h3>
                   <p className="text-gray-600 font-xl">{feature.description}</p>
                </motion.div>
              )
     })}
          </div>
        </div>
     </section>
   )
}
export default Features