import { useGSAP } from "@gsap/react";
import ScrollReveal from "./Components/ScrollReveal";
import Feature from "./Feature";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from "react";
import gsap from "gsap";




gsap.registerPlugin(ScrollTrigger);

const Features = () => {
    const features =[
      "explore from over 5000+ courses in software, AI, business, and more",
      "Learn from the industry experts and 1-1 mentor with AI based doubt solving",
      "Finish courses get certificates and boost your profile"
  ]
  const blueRef = useRef(null);
  useGSAP(()=>{
    gsap.to(blueRef.current,{
        width:"100%",
        scrollTrigger:{
            trigger:blueRef.current,
            start:"top 80%",
            end:"top 30%",
            scrub:2
        }
    })
  })

    return ( 
        <div className="Features">
           {
            features.map((el,idx)=>{
                return <Feature text={el} key={idx} img={`feature-${idx+1}.png`}></Feature>
            })
           }
           <div className="more-benefits p-6">
                <div className="h-[70vh] w-full flex sm:flex-nowrap flex-wrap  justify-between items-start">
                    <div className="text sm:max-w-1/2 " >
                        <div className="font-[500] sm:text-[35px] text-white mix-blend-difference relative  px-4 rounded-[10px] ">
                            <div ref={blueRef} className="w-0 h-full absolute left-0 bg-main rounded-[10px]">

                            </div>
                             <ScrollReveal
                    baseOpacity={0}
                    enableBlur={true}
                    baseRotation={10}
                    blurStrength={10}
                    textClassName="font-[500]  "
                >
                Over 80% of learners report tangible career growth — from landing tech roles to earning promotions and mastering in-demand skills.
                </ScrollReveal>
                            
                        </div>
                    </div>
                    <div className="max-h-full p-6" >
                        <img className="max-h-[100%]" src="3-people.png" alt="" />
                    </div>

                </div>

           </div>
        </div>
     );
}
 
export default Features;