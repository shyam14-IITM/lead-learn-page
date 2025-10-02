const PricingCard = ({rate, duration, tab}) => {
    return ( 
    <div className={"PricingCard relative min-h-[70vh] w-[350px] p-4 rounded-[15px] bg-radial from-gray-600 to-gray-950 backdrop-blur-[2px] "  + (tab?"gold":"premium")}>
        {/* <div className="absolute h-32/100  bg-amber-400 inset-1 rounded-[10px]   z-[-1]">

        </div> */}
        <h1 className="text-center text-white text-[25px] font-extrabold"> {duration} month{duration>1 && "s"}  </h1>
        <div className={"Price  rounded-[10px] "}>
            <p className= "  text-white text-[35px] my-10 font-[800] text-center  ">${rate}/month</p>
            
        </div>
        <div className="benefits p-6">
            <ul className="flex flex-col gap-2 list-disc font-bold">
                <li> Nore ipsum dolor sit amet constetur  </li>
                <li> werl ipsum dolor sit amet adipisicing eli </li>
                <li> Lorem ipsum dolor ssectetur adipisicing eli </li>
                <li> Ipsum dolor sit  consectetur adipisicing eli </li>
                <li> royi ipsum dolor sit amet consectetur adipisicing eli </li>
            </ul>
            <div className="flex my-6 justify-center items-center">
                <button className="px-6 font-[600] text-[20px] cursor-pointer py-4 border-2 border-amber-400/60 hover:bg-amber-400/60 hover:text-white duration-200 rounded-[15px]" >
                    Buy Now
                </button>
            </div>
        </div>
    </div> );
}
 
export default PricingCard;