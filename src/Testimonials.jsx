import { useGSAP } from "@gsap/react";
import Card from "./Card";
import gsap from "gsap";
import {useState, useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const Testimonials = () => {



const containerRef1 = useRef(null)
const containerRef2 = useRef(null);
const [xVal, setXVal] = useState(window.innerWidth>400?900:600 );
    // useEffect(()=>{
        // const handleResize = () =>{
        //      setXVal(window.innerWidth - containerRef1.current.querySelector(".Card").getBoundingClientRect().width*3 - 100);
        // }
        // window.addEventListener('resize',()=>{
        //    handleResize
        // });
        // return () => window.removeEventListener('resize', handleResize);

    // },[])
   useGSAP(() => {
    console.log(window.innerWidth, containerRef1.current.querySelector(".Card").getBoundingClientRect().width*3 )
    
    console.log(xVal);
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".Testimonials",
      start: "top top",
      end: "+=1000",
      scrub: 2,
      pin: true,
    //   markers: true
    }
  },[xVal]);

  timeline.to(containerRef1.current, { x: -xVal }, 0); 
  timeline.to(containerRef2.current, { x: xVal }, 0);  
});
   const testimonials = [[
  {
    img: 'man-1.jpg',
    name: 'James Carter',
    title: 'Full-Stack Developer at TechNova Inc.',
    text: "This platform has been a game changer for my career. The courses from top institutions like Google and Harvard are well-structured and easy to follow. I landed a full-time developer job just three months after completing a backend engineering course. Highly recommended for anyone serious about upskilling in tech!"
  },
  {
    img: 'man-2.jpg',
    name: 'Michael Evans',
    title: 'Data Analyst at FinSight Analytics',
    text: "As someone coming from a non-tech background, I was amazed by how accessible and high-quality the content was. The learning paths guided me step by step, and I particularly appreciated the hands-on projects. The Microsoft-endorsed courses helped me transition into a data analyst role with confidence."
  },
  {
    img: 'woman-1.jpg',
    name: 'Emily Johnson',
    title: 'Machine Learning Engineer at Aether AI Labs',
    text: "The courses here are curated with care and taught by professionals from Stanford, MIT, and top tech companies. I was able to build a solid foundation in machine learning and even received interview prep support. This is more than just a platform — it's a gateway to real career growth."
  }
   ],[
        {
    img: 'woman-2.jpg',
    name: 'Mary Williams',
    title: 'Full-Stack Developer at TechNova Inc.',
    text: "This platform has been a game changer for my career. The courses from top institutions like Google and Harvard are well-structured and easy to follow. I landed a full-time developer job just three months after completing a backend engineering course. Highly recommended for anyone serious about upskilling in tech!"
  },
  {
    img: 'man-4.jpg',
    name: 'Peter Parker',
    title: 'Data Analyst at FinSight Analytics',
    text: "As someone coming from a non-tech background, I was amazed by how accessible and high-quality the content was. The learning paths guided me step by step, and I particularly appreciated the hands-on projects. The Microsoft-endorsed courses helped me transition into a data analyst role with confidence."
  },
  {
    img: 'woman-3.jpg',
    name: 'Alexa Green',
    title: 'Machine Learning Engineer at Aether AI Labs',
    text: "The courses here are curated with care and taught by professionals from Stanford, MIT, and top tech companies. I was able to build a solid foundation in machine learning and even received interview prep support. This is more than just a platform — it's a gateway to real career growth."
  }
   ]];

    return ( 
        <div className="Testimonials relative  flex flex-col gap-4 md:gap-10 min-h-[100vh] justify-center overflow-x-hidden">
            {/* <div className="left-0 z-2 absolute back-arrow blur-[5px] bg-black/90 h-full   w-[40px]  self-center">
                           </div>
            <div className="left-0 absolute back-arrow h-full flex  w-[30px] shrink-0 self-center">
                <img className="invert  h-[30px] my-auto cursor-pointer " src=" arrow.png" alt="" />
            </div> */}
            <h1 className="text-center md:text-[50px] text-[30px]">
                Testimonials
            </h1>
            <div  ref={containerRef1} className="cont translate-x-[]  flex gap-4 pl-4 ">

            {
                testimonials[0].map((el,idx)=>{
                    return <Card key={idx} text={el.text} img={el.img} name={el.name} title = {el.title}></Card>
                })
            }
            </div>


            <div  ref={containerRef2} className="cont2 translate-x-[]  flex justify-end gap-4 pr-4 ">

            {
                testimonials[1].map((el,idx)=>{
                    return <Card key={idx} text={el.text} img={el.img} name={el.name} title = {el.title}></Card>
                })
            }
            </div>
            
            {/* <div className="right-0 absolute back-arrow blur-[5px] bg-black/90 h-full   w-[40px]  self-center">
                           </div>
            <div className=" frwrd-arrow z-2 h-full flex  w-[30px] shrink-0 self-center">
                <img className="invert scale-[-1] h-[30px] my-auto cursor-pointer " src=" arrow.png" alt="" />
            </div> */}
        </div>
     );
}
 
export default Testimonials;