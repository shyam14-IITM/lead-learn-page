import { useGSAP } from '@gsap/react';
import {motion} from 'framer-motion';
import gsap from 'gsap';

const Hero = () => {
    const heroH1 = ["Grand","Summer", "Sale"]


    return ( 
    <motion.div className="Hero min-h-screen bg-gray-700 mt-16 w-full  p-6 flex justify-center items-center "
    initial={{opacity:0}}
    animate={{opacity:1}}
    >
        <div className="content relative   w-98/100 flex flex-col md:flex-row  justify-center ">
            <div className='hero-text relative lg:w-[50%]  flex flex-col justify-center items-center gap-[0px] px-4  h-1/1'>
                <p className=' self-start text-[40px] font-[900] text-white rounded-[8px]'> <span className='text-main '>lead</span>learn</p>
               <h1 className='w-full mb-5  mx-0  lg:text-left font-[700] md:text-[64px] sm:text-[54px] text-[40px] text-white/0 bg-linear-to-r from-gray-200 to-gray-400 bg-clip-text'>
                
                
                     <span>Grand</span> <span>Summer</span> <span>Sale</span>
                    
                    <span className='text-black'> is</span> <div  className='text-red-600 inline-block' > Live&nbsp;  
                        
                        <motion.span className='bg-red-600 inline-block sm:h-[30px] sm:w-[30px] h-[20px] w-[20px] rounded-[50%] '
                        initial={{opacity:0}}
                        animate={{opacity:1}}
                        transition={{duration:0.8, repeat:Infinity, repeatType:"reverse"}}
                    
                    ></motion.span> </div> 
                </h1>
                <p className='w-full mb-4 mx-0  text-left  font-[600] sm:text-[40px] text-[20px] text-white/0 bg-linear-to-r from-blue-100 to-blue-300 bg-clip-text' >
                    Build the highest paying skills at the best prices
                </p>
                <div className='text-white self-start  free-trial '>
                    <p className='text-xl '>Now free trial period extended to 14-days</p>
                    
                     <div className=' flex my-4  justify-center rounded-[10px]  border-2 p-2 px-4 cursor-pointer hover:text-white hover:border-blue-400 hover:bg-main hover:scale-102 transition-transform duration-300 hover:shadow-[0px_0_2px_1px_skyblue] inline-block sm:text-[25px]'>
                    
                       <p>START YOUR FREE TRIAL &gt;</p> 
                </div>
                </div>
               
            </div>
            <div className="hero-img  md:w-[800px]  overflow-hidden ">
                <img className="relative bottom-[-60px] w-[100%]" src="hero-img3.png" alt="" />
            </div>


        </div>
    </motion.div> );
}
 
export default Hero;