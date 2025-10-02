import './Feature.css';
import ScrollReveal from './Components/ScrollReveal';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react'
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);
const Feature = ({ text, img }) => {

  const imgRef = useRef(null);
  const patchRef = useRef(null);

    useGSAP(() => {
        if (imgRef.current) {
            gsap.from(imgRef.current, {
                y: 20,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: imgRef.current,
                    start: "top 90%",
                    end: "bottom 90%",
                    // toggleActions: "play none none reverse",
                    scrub:2

                }
            });
        }
        if(patchRef.current){
            gsap.from(patchRef.current,{
                opacity:0,
                x:200,
                y:100,
                scrollTrigger:{
                    trigger:patchRef.current,
                    start: "top 90%",
                    end: "bottom 90%",
                    scrub:2
                }
            })
        }

    }, []);
    return (
        <div className="Feature relative h-[300px] flex items-center justify-around p-8  overflow-hidden">
            <div ref={patchRef} className='patch w-1/3 max-w-[250px] h-[900px] absolute left-0  bg-white/20 rotate-45'></div>
            <div className="feature-text md:text-[28px]  relative w-[500px] "  >
                <ScrollReveal
                    baseOpacity={0}
                    enableBlur={true}
                    baseRotation={5}
                    blurStrength={10}
                    textClassName=''
                >
                {text}
                </ScrollReveal>
               
            </div>
            <div className="w-[300px] flex justify-center  items-center" >
                <img ref={imgRef} className=" opacity-100 " src={img} alt="" />
            </div>
        </div>
    );
}

export default Feature;// no animations seen, in the inspect window the properties are permanently what we wrote in the from object