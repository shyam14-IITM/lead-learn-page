import { useEffect, useState } from 'react';
import RotatingText from './Components/RotatingText'
import './Intro.css'
import { delay, easeIn, motion } from 'framer-motion';



const Intro = () => {
    const [rotateText, setRotateText] = useState(true);
    useEffect(()=>{
        setTimeout(()=>{
            setRotateText(false);

        },8200)
        setTimeout(()=>{
            document.querySelector(".Intro .text").style.fontSize = "35px";
            document.querySelector(".Intro ").style.width = "300px";
            document.querySelector(".Intro").style.position = "absolute";
            document.querySelector(".Intro").style.display = "none";

        }, 10500)
    }, [])
    return (
        <motion.div className="Intro z-5"
            initial={{y:0,x:0}}
            transition={{delay:10, ease:'linear'}}
            animate={{y:"-49vh"}}


        >
            <motion.div className="text "
            initial={{}}
            animate={{left:"20px",fontSize:"35px"}}
            transition={{delay:10, ease:'linear'}}
            
            >
                {
                    
                    !rotateText &&
                
                <motion.div 
                initial={{opacity:0}}
                animate={{opacity:1}}
                transition={{duration:0.5}}
                className='text-[24px] sm:text-[40px]'
                
                >
                    lead
                </motion.div>}

                <motion.div 
                
                id='learn'
                initial={
                    {
                        x:0
                    }

                }
                animate={{x:"80%"}}
                transition={{delay:8.1, duration:0.3}}
                className=' text-[24px] sm:text-[40px]'
                >
                  learn
                </motion.div>

                <div className='rot-text' >
                    {
                        rotateText &&
                    
                    <RotatingText
                        texts={['Business', 'Software', 'Data Science', 'AI', "And what not"]}
                        mainClassName="px-5 sm:px-2  md:px-3 bg-gray-700 text-white text-[24px] sm:text-[40px] overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg m-0"
                        staggerFrom={"last"}
                        loop= {false}
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-120%" }}
                        staggerDuration={0.025}
                        splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                        transition={{ type: "spring", damping: 30, stiffness: 400 }}
                        rotationInterval={1500}
                    />}
                </div>

            </motion.div>

        </motion.div>
    );
}

export default Intro;