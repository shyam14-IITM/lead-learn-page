

const Sources = () => {
    return ( 
        <div className="Sources w-full  p-8 ">
            <h2 className="text-[20px] font-[500] mb-6">Certificate courses from top institutions and companies</h2>
            <div className="w-full flex lg:flex-nowrap  flex-wrap gap-4 justify-center ">
                <div className="lg:w-1/2 w-full  sm:flex-nowrap flex-wrap flex gap-10 justify-evenly">
                     <img  className="max-h-[80px] "   src="Stanford.png" alt="Stanford University" /><img className="max-h-[80px]"   src="google.png" alt="Google" /><img className="h-[60px] self-center" src="meta.png" alt="Meta" /><img className="max-h-[80px] "   src="Harvard.png" alt="" />

                </div>
                  <div className="flex  sm:flex-nowrap flex-wrap lg:w-1/2 w-full gap-2 justify-evenly">
                     <img className="sm:h-[60px] h-[30px] self-center" src="Microsoft.png" alt="" /> <img className="sm:h-[60px] h-[30px] self-center" src="Illinois.png" alt="" /> <img className="sm:h-[60px] h-[30px] self-center" src="IBM.png" alt="" />

                </div>
               
            </div>
            
        </div>
     );
}
 
export default Sources;