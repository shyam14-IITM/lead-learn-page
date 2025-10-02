import { useEffect, useRef, useState } from "react";
import PricingCard from "./PricingCard";

const PricingTab = () => {
    const premPlans =[{price:"300",duration:"1"},{price:"250",duration:"3"},{price:"200",duration:"6"}]
    const goldPlans =[{price:"400",duration:"1"},{price:"350",duration:"3"},{price:"300",duration:"6"}]
    const [plans, setPlans] = useState(goldPlans);

    const goldRef = useRef(null);
    const premRef = useRef(null);
    const coverRef = useRef(null);


    const [tab, setTab] = useState(true)
    
    
    const classname = 'overlay   absolute  w-1/2 h-full  bg-[url(gold-bg.jpg)] bg-cover';
    useEffect(() => {

        const switchTab = () => {
            setPlans(tab?goldPlans:premPlans)
            const styles ={
                tabBorderColor: tab? "var(--color-amber-400)" : "#00f666"
            }

            console.log(tab);
            if (tab) {
                goldRef.current.style.borderColor = "var(--color-amber-400)";
                goldRef.current.style.backgroundColor = "black";

                premRef.current.style.borderColor = "#fff";
                premRef.current.style.color = "#006fff"
                premRef.current.style.backgroundColor = "white";

                coverRef.current.style.backgroundColor="var(--color-amber-400)";
                document.querySelectorAll(".PricingCard").forEach((el)=>{
                    el.style.color = "var(--color-amber-400)";
                    el.style.border="4px solid var(--color-amber-400)"
                })
            }
            else {
                goldRef.current.style.borderColor = "white";
                goldRef.current.style.backgroundColor = "white";
                premRef.current.style.color = "white"
                premRef.current.style.borderColor = "white";
                premRef.current.style.backgroundColor = "#006fff";

                coverRef.current.style.backgroundColor="var(--color-main)"
                document.querySelectorAll(".PricingCard").forEach((el)=>{
                    el.style.color = "#006fff";
                    el.style.border="4px solid #006fff"
                })
            }
        }
        switchTab();
    },[tab])


    return (
        <div className="PricingTab relative w-[100%] flex flex-col gap-10 justify-center items-center ">
            <div ref={coverRef} className="half-cover absolute top-0 z-[-1] bg-amber-400 h-1/2 w-full">

            </div>
            <h1 className="text-center mt-6 md:text-[60px] text-[40px] text:[40px] font-[600] text-white">Choose your plan</h1>
            <div className="tab-options relative cursor-pointer sm:w-[400px] w-[300px] h-[50px] border-2  rounded-[10px] bg-black gap-[1px] flex overflow-hidden">
               
                <div ref={goldRef} onClick={async () => {
                    setTab(true);

                }} className="w-1/2 border-x-4 border-y-3 rounded-tl-[10px] rounded-bl-[10px] border-yellow-400  cursor-pointer flex justify-center items-center hover:bg-blue-200">
                    <p className="bg-[url(gold-bg.jpg)] bg-cover bg-clip-text backdrop-brightness-150  z-2 font-[900] sm:text-[35px]  text-[20px] text-transparent  ">Gold</p>
                </div>
                
                <div ref={premRef} onClick={async () => {
                    setTab(false);

                }} className="w-1/2 cursor-pointer border-4 rounded-tr-[10px] rounded-br-[10px] flex justify-center items-center sm:text-[30px] text-[16px] font-[700] text-main">
                    <p className="">Premium</p>
                </div>
            </div>
            <div  className={"flex md:flex-row flex-wrap flex-col gap-10 justify-center overflow-hidden " }>
                {
                    plans.map((plan)=>{
                        return <PricingCard tab={tab} rate={plan.price} duration={plan.duration}></PricingCard>
                    })
                }
              
            </div>


        </div>
    );
}

export default PricingTab;