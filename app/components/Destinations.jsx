"use client"
import { motion, useAnimation } from "framer-motion"
import { MapPin } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const places = [
  { title: "Mountain Camp", image: "/images/mountain.jpg", tag: "Adventure" },
  { title: "Beach Resort", image: "/images/beach.jpg", tag: "Relaxation" },
  { title: "Forest Camping", image: "/images/camp.jpg", tag: "Nature" },
]

function Destinations() {

  const controls = useAnimation()
  const sliderRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  // Detect Mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Auto Slide
  useEffect(() => {
    if (!isMobile) return

    let x = 0
    const interval = setInterval(() => {
      x -= 320
      if (x <= -((places.length - 1) * 320)) {
        x = 0
      }
      controls.start({
        x,
        transition: { duration: 0.8 }
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isMobile, controls])

  return (
    <section className="relative overflow-hidden py-20" id="Destinations">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
            Popular <span className="text-green-600">Destinations</span>
          </h2>
        </motion.div>

        <div className="overflow-hidden">
          <motion.div
            ref={sliderRef}
            drag={isMobile ? "x" : false}                                                      
            dragConstraints={sliderRef}
            animate={controls}
            onDragStart={() => controls.stop()}
            onDragEnd={() => controls.start({})}
            className="flex gap-6"
          >
            {places.map((place, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="relative w-[280px] h-[380px] rounded-2xl overflow-hidden shrink-0"
              >
                <img
                  src={place.image}
                  alt={place.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-5 left-5 text-white">
                  <h3 className="text-xl font-bold">{place.title}</h3>
                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <MapPin size={16} />
                    <span>{place.tag}</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Destinations                                                                                                                                                      