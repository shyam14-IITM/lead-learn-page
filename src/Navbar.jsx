import { motion } from 'framer-motion';
import './Navbar.css'
import { useEffect, useRef, useState } from 'react';

const Navbar = () => {
    const navRef = useRef(null);
    const [isOpen, setisOpen] = useState(false);
     useEffect(()=>{
        const handleResize = () =>{
         
           if(window.innerWidth>642){ 
                setisOpen(false);
                navRef.current.style.height = "4rem"

           }


        }
        window.addEventListener('resize',handleResize)
        
        
        
        return () => window.removeEventListener('resize', handleResize);

    })
    const handleOpen = ()=>{
        setisOpen(!isOpen)
        navRef.current.style.height = isOpen?"4rem":"100vh";
    }
    

     
    return ( 
        <motion.div ref={navRef} className='Navbar duration-300  absolute top-0 h-16 w-full  bg-white/70 backdrop-blur-[10px] z-5 p-2  flex justify-between items-start overflow-hidden'
        initial={{opacity:0}}
        animate={{opacity:1}}
        
        >
            <motion.div  className={"brand-name cursor-pointer text-[24px] sm:text-[35px] pb-2 font-[900] " + (!isOpen?"items-center":"")}
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{delay:0.5,duration:0.001}}
            >
                <span className=' text-main '>lead</span><span className='text-black  ' >learn</span>
            </motion.div>

            <div className={'options  sm:static absolute top-[30vh] left-[30vw] text-[24px] self-center sm:block sm:text-[16px]  text-blue-600 font-[600] ' + (isOpen?'flex flex-col ':"")}>
                <ul className={"flex gap-4 sm:flex-row  flex-col " }>
                    <li className='hover:text-blue-800 cursor-pointer'>Register</li>
                    <li className='hover:text-blue-800 cursor-pointer'>All Courses</li>
                    <li className='hover:text-blue-800 cursor-pointer'>Careers</li>
                </ul>
            </div>
            <div className='sm:hidden p-2'>
                <img onClick={handleOpen} className='cursor-pointer  h-[20px]' src={isOpen?"close(1).png":"menu.png"} alt="" />
            </div>
        </motion.div>
     );
}
 
export default Navbar;