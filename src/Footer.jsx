const Footer = () => {
    const footerLinks = {
        about: [
            "About Us",
            "Our Mission",
            "Careers",
            "Press",
            "Contact"
        ],
        explore: [
            "All Courses",
            "Free Courses",
            "Certifications",
            "Live Classes",
            "Learning Paths",
            "Bootcamps"
        ],
        resources: [
            "Help Center",
            "FAQs",
            "Blog",
            "Community",
            "Student Stories",
            "Affiliate Program"
        ],
        legal: [
            "Privacy Policy",
            "Terms of Service",
            "Refund Policy",
            "Cookie Policy",
            "Accessibility"
        ],
        socialMedia: [
            // "Stay connected with us for latest course launches & offers",
            "Twitter",
            "LinkedIn",
            "YouTube",
            "Facebook",
            "Instagram"
        ]
    };



    return (
        <div className=" w-full mt-[100px]  bg-[#10182F] pt-6 sm:px-20 p-4">
            <p className=' self-start text-[30px] font-[900] text-white rounded-[8px] mb-10'> <span className='text-main'>lead</span>learn</p>
            <div className="flex flex-col gap-[50px]">
                <div className="flex justify-between ">
                    <div className="flex-col gap-4 flex text-white">
                        <p className="font-[700] sm:text-[25px]">ABOUT</p>
                        <ul > {



                            footerLinks.about.map((link, idx) => {
                                return <li className="my-5 sm:text-[16px] text-[12px]  hover:scale-105 hover:text-amber-400 cursor-pointer" >{link}</li>

                            })

                        } </ul>


                    </div>
                    <div className="flex-col gap-4 flex text-white">
                        <p className="font-[700] sm:text-[25px]">EXPLORE</p>
                        <ul>
                            {
                                footerLinks.explore.map((link, idx) => {
                                    return <li className="my-5 sm:text-[16px] text-[12px]  hover:scale-105 hover:text-amber-400 cursor-pointer" >{link}</li>

                                })
                            }
                        </ul>
                    </div>
                    <div className="flex-col gap-4 flex text-white">
                        <p className="font-[700] sm:text-[25px] text-white">RESOURCES</p>
                        <ul>
                            {
                                footerLinks.resources.map((link, idx) => {
                                    return <li className="my-5 sm:text-[16px] text-[12px]  hover:scale-105 hover:text-amber-400 cursor-pointer" >{link}</li>

                                })
                            }
                        </ul>
                    </div>
                </div>
                <div className="flex justify-evenly ">
                    <div className="flex-col gap-4 flex text-white">
                        <p className="font-[700] sm:text-[25px]">LEGAL</p>
                        <ul > {



                            footerLinks.legal.map((link, idx) => {
                                return <li className="my-5 sm:text-[16px] text-[12px]  hover:scale-105 hover:text-amber-400 cursor-pointer" >{link}</li>

                            })

                        } </ul>


                    </div>
                    <div className="flex-col gap-4 flex text-white">
                        <p className="font-[700] sm:text-[25px]">SOCIAL MEDIA</p>
                        <ul>
                            {
                                footerLinks.socialMedia.map((link, idx) => {
                                    return <li className="my-5 sm:text-[16px] text-[12px]  hover:scale-105 hover:text-amber-400 cursor-pointer" >{link}</li>

                                })
                            }
                        </ul>
                    </div>
                   
                </div>


            </div>
            <hr className="text-white/50" />
            <div className="h-[50px] flex justify-between text-white py-2">

                <p>All Rights Reserved</p>
                <div className="flex gap-3 items-center cursor-pointer">
                    <img className="invert h-[20px]" src="language.png" alt="" /> 
                     <p>ENGLISH</p>
                </div>
               
            </div>


        </div>
    );
}

export default Footer;