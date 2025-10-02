import { useEffect, useState } from 'react'

import Intro from './Intro'
import Navbar from './Navbar';
import { motion } from 'framer-motion';
import Hero from './Hero';
import Sources from './Sources';
import Features from './Features';
import Testimonials from './Testimonials';
import PricingTab from './PricingTab';
import Footer from './Footer';



function App() {
  const [count, setCount] = useState(0);
  const [isIntro, setIsIntro] = useState(true);
  const [isNav, setIsNav] = useState(false);
  useEffect(()=>{
    setTimeout(()=>{
      setIsNav(true)
    },10000)
    setTimeout(()=>{
      setIsIntro(false);
    },10000)
  },[])

  return (
    <>
    {
      isNav &&   <Navbar>

    </Navbar>
    }
   
    {
       <Intro></Intro>
    }
    {
      
    }
      {
        !isIntro && <Hero></Hero>
        
      }
      {
        !isIntro && <Sources></Sources>
      }
      {
        !isIntro && <Features></Features>
      }
      {
        !isIntro && <Testimonials></Testimonials>
      }
      {
        // !isIntro && <div className='h-screen w-full' ></div>
      }
      {
        !isIntro && <PricingTab></PricingTab>
      }
      {
        !isIntro && <Footer/>
      }
    </>
  )
}

export default App
