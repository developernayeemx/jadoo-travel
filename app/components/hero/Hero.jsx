"use client";

import Image from "next/image";
import heroImage from "../../images/hero-image.png";

const Hero = () => {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="relative flex justify-between ">
                <div className="py-32.5">
                    <p className="text-[#DF6951] font-bold text-[20px] leading-[100%] tracking-[0%] uppercase">
                        Best Destinations around the world
                    </p>
                    <div className="mt-6">
                        <p className="text-[#181E4B] font-bold text-[84px] leading-22.25 tracking-[-4%]">
                            <span>
                                Travel, enjoy <br />
                            </span>
                            <span>
                                and live a new <br />
                            </span>
                            <span>
                                and full life <br />
                            </span>
                        </p>
                    </div>
                    <p className="text-[#5E6282] font-medium text-[16px] leading-7.5 tracking-[0%] mt-7.5">
                        Built Wicket longer admire do barton vanity itself do in it. <br />
                        Preferred to sportsmen it engrossed listening. Park gate <br />
                        sell they west hard for the.
                    </p>
                    <div className="flex gap-9 mt-8.5">
                        <button className="py-4.5 px-6.75 opacity-100 rounded-[10px] bg-[#F1A501] shadow-[0px_20px_35px_0px_#F1A50126] text-[#FFFFFF] font-medium text-[18px] leading-[100%] tracking-[0%] text-center">
                            Find out more
                        </button>
                        <button className="flex items-center gap-5 text-[#686D77] font-medium text-[17px] leading-[100%] tracking-[0%]">
                            <span className="flex items-center justify-center w-13 h-13 top-174 left-90.5 opacity-100 bg-[#DF6951] rounded-full shadow-[0px_15px_30px_0px_#DF69514D]">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.25 6.49518L-6.11749e-07 12.9904L-4.39216e-08 -1.28895e-05L11.25 6.49518Z" fill="white" />
                                </svg>
                            </span>
                            Play Demo
                        </button>
                    </div>
                </div>

                <div className="absolute top-0 right-0 z-0 pointer-events-none">
                    <Image
                        src={heroImage}
                        alt="Hero Image"
                        width={765}
                        height={764}
                    />
                </div>
            </div>
        </div>
    )
}

export default Hero;
