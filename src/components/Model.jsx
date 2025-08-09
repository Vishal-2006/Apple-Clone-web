import { useGSAP } from "@gsap/react"
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { yellowImg } from "../utils";
import { models, sizes } from "../constants";

const Model = () => {
  const [size, setSize] = useState('small');
  const [model, setModel] = useState({
    title: '',
    color: [''],
    img: '',
  })

  const videoRef = useRef();

  // Handle video switching based on model or size changes


  useGSAP(() => {
    gsap.to('#heading', { y: 0, opacity: 1 })
  }, []);

  return (
    <section className="common-padding">
      <div className="screen-max-width">
        <h3 id="heading" className="section-heading">
          Take a closer look.
          A new Airpods launch
        </h3>

        <div className="flex flex-col items-center mt-5">
          <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">
            {/* Video Container */}
            <video 
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls={false}
            >
              <source src="./assets/videos/airpods.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          
        </div>
      </div>
    </section>
  )
}

export default Model