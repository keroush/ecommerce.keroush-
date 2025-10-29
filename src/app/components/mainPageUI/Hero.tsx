'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from "next/image";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const PartOne = () => {
    return(
        <section className="relative h-auto w-full flex">
          <Image src="/images/intro-bg.png" alt="backgeround" fill className="absolute"/>
          <div className="relative z-9 pt-19 pb-22 h-auto w-[100%]">
            <div className="px-7 xl:px-12 w-full overflow-hidden">
              <Swiper breakpoints={{0:{slidesPerView: 1.5,spaceBetween: 10},440:{slidesPerView: 2,spaceBetween: 10},639:{slidesPerView: 1.5,spaceBetween: 10},768:{slidesPerView: 2,spaceBetween: 30},1024:{slidesPerView: 2,spaceBetween: 30}}} className="w-full flex">
                <div>
                  <SwiperSlide className="mr-15 flex justify-center" key={0}>
                    <div className="group relative rounded-xl overflow-hidden flex min-h-20 max-h-85 aspect-7/10 sm:min-h-50 sm:max-h-70 sm:aspect-18/10 md:min-h-60 md:max-h-130 md:aspect-15/13 xl:min-h-160 xl:max-h-170 xl:aspect-17/16">
                      <Image src={"/images/best-seller.png"} alt="best seller" width={800} height={747} className="object-cover group-hover:scale-[106%] transition-all duration-800 ease-in-out z-0" decoding="async"/>
                      <div className="absolute inset-0 flex flex-col justify-center md:justify-end items-start p-5.5 sm:p-11 pointer-events-none">
                        <span className="text-gray-200 font-bold text-sm mb-1">NO.1 Gear</span>
                        <h3 className="text-gray-200 text-[22px] xl:text-[42px] font-semibold mb-2.25">Popular</h3>
                        <span className="text-gray-200 z-10 text-xl mb-3.5 lg:mb-7">Every piece is made to last beyond the season</span>
                        <span className="flex justify-center items-center text-black px-6 bg-white h-10.5 text-sm rounded-[3px]">Shop now</span>
                      </div>
                    </div>
                  </SwiperSlide>
                </div>
                <div>
                  <SwiperSlide className='mr-15' key={1}>
                    <div className="group relative rounded-xl overflow-hidden flex min-h-20 max-h-85 aspect-7/10 sm:min-h-50 sm:max-h-70 sm:aspect-18/10 md:min-h-60 md:max-h-130 md:aspect-15/13 xl:min-h-160 xl:max-h-170 xl:aspect-17/16">
                      <Image src={"/images/popular.png"} alt="best seller" width={800} height={747} className="object-cover group-hover:scale-[106%] transition-all duration-800 ease-in-out z-0" decoding="async"/>
                      <div className="absolute inset-0 flex flex-col justify-center md:justify-end items-start p-5.5 sm:p-11 pointer-events-none">
                        <span className="text-gray-200 font-bold text-sm mb-1">NO.1 Gear</span>
                        <h3 className="text-gray-200 text-[22px] xl:text-[42px] font-semibold mb-2.25">Popular</h3>
                        <span className="text-gray-200 z-10 text-xl mb-3.5 lg:mb-7">Every piece is made to last beyond the season</span>
                        <span className="flex justify-center items-center text-black px-6 bg-white h-10.5 text-sm rounded-[3px]">Shop now</span>
                      </div>
                    </div>
                  </SwiperSlide>
                </div>
              </Swiper>
            </div>
          </div>
      </section>
    )
}

export default PartOne