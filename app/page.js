import Image from "next/image";
import Hero from "./components/Hero"
import Features from "./components/Features"
import Reviews from "./components/Reviews"
import CTA from "./components/CTA"
import Destinations from "./components/Destinations";

export default function Home() {
  return (
    <>
      <Hero/>
      <Destinations/>
      <Features/>
      <Reviews/>
      
        <CTA/>
      
    </>
  );
}
