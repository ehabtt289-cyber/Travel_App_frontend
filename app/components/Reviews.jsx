"use client"
import { motion } from "framer-motion"
import { Star} from "lucide-react"

const reviews = [
  {
    name:"John Doe",
    role:"Traveler",
    comment:"This app made my trip so much easier. I was able to navigate to my destination with ease.",
    avatar:"/images/avater1.jpg"
  },
  {
    name:"Jane Smith",
    role:"Adventurer",
    comment:"I love the offline maps feature. It's so convenient to have access to maps without internet connection.",
    avatar:"/images/avater2.jpg"
  },
  {
    name:"Bob Johnson",
    role:"Explorer",
    comment:"The booking feature is amazing. I was able to book my trip with ease.",
    avatar:"/images/avater3.jpg"
  }
]

function  Reviews(){
   return(
     <section className="relative overflow-hidden min-h-screen py-28 flex items-center">
        <div className="max-w-7xl mx-auto px-6">
           <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} viewport={{once:true}}
             className="text-center mb-20"
             >
             <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
                What Our<span className="text-green-600"> Users Say</span>
              </h2>
              <p className="text-gray-600 mt-4 max-w-xl mx-auto">
                Hear from our satisfied users about their experience with our app
              </p>
             
           </motion.div>
           <div className="grid md:grid-cols-3 gap-10">
             {reviews.map((review,index)=>(
               <motion.div key={index} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} viewport={{once:true}}
                 transition={{duration:0.5,delay:index*0.1}} className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-white shadow-md hover:shadow-xl transition-shadow">
                 <div className="flex gap-2 text-yellow-500">
                   {Array(5).fill(0).map((_,i)=>(
                     <Star key={i} size={20} fill="currentColor"/>
                   ))}
                 </div>
                 <p className="text-gray-600">{review.comment}</p>
                 <div className="flex flex-col items-center">
                   <img src={review.avatar} alt={review.name} className="w-16 h-16 rounded-full object-cover"/>
                   <h3 className="text-xl font-bold text-green-600">{review.name}</h3>
                   <p className="text-gray-600">{review.role}</p>
                 </div>
                 
               </motion.div>
             ))}
           </div>
        </div> 
     </section>
   )
}
export default Reviews