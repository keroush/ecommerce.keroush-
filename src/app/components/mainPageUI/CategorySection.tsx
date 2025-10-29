'use client'
import Image from "next/image";
import { Swiper, SwiperSlide} from 'swiper/react';
import { Pagination } from 'swiper/modules';
import Link from "next/link";
import SwiperCore from 'swiper';
import { useRef } from "react";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const categoryItemsData = [
  {name:"headphone",link:"/headphone",images:["/images/best-seller.png"]},
  {name:"galexy",link:"/galexy",images:["/images/best-seller.png"]},
  {name:"laptop",link:"/laptop",images:["/images/best-seller.png"]},
  {name:"controllers",link:"/controllers",images:["/images/best-seller.png"]},
  {name:"gaming",link:"/gaming",images:["/images/best-seller.png"]},
  {name:"tablet",link:"/tablet",images:["/images/best-seller.png"]},
  {name:"headphone",link:"/headphone",images:["/images/best-seller.png"]},
]

const PartFour = () => {

  const swiperCatRef = useRef<SwiperCore>();

  const onSwiperInit = (swiper: SwiperCore) => {
    swiperCatRef.current = swiper;
  };

  const handleSlideChange = (index: number) => {
    swiperCatRef.current?.slideTo(index);
  }

  return (
    <section className="pb-12">
      <div className="text-foreground3">
        <div className="xl:pt-16.5 xl:pb-13.5 lg:pt-14 lg:pb-11.25 pt-12.25 pb-10 flex justify-center text-2xl">
          <h2 className="sm:text-[22px] md:text-[32px] lg:text-[42px] font-semibold font-readex-pro">Shop by category</h2>
        </div>
        <div className="w-[92.5%] mx-auto">
          <div className="py-7 md:py-11.75 xl:py-14 px-3.75 md:px-7.5 xl:px-23.75 bg-[#23252E] rounded-[10px] bg-[#23252E]">
            <div className="group slider-container relative catCarousel text-white text-[18px] font-medium font-readex-pro">
              <div className="relative">
                <div className="pointer-events-none absolute left-0 right-0 top-9 hidden xl:flex w-full justify-between items-center z-10">
                  <button className="pointer-events-auto custom-prev-category-carousel relative opacity-0 group-hover:opacity-100 -left-0 group-hover:-left-12.5 w-11.5 h-11.5 bg-white/25 rounded-full hover:bg-white hover:text-black text-white text-xl font-light hidden lg:flex items-center justify-center transition-all duration-400" onClick={() => handleSlideChange(--swiperCatRef.current.activeIndex)}>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"></path>
                    </svg>
                  </button>
                  <button className="pointer-events-auto custom-next-category-carousel relative opacity-0 group-hover:opacity-100 left-0 group-hover:left-12.5 w-11.5 h-11.5 bg-white/25 rounded-full hover:bg-white hover:text-black text-white text-xl font-light hidden lg:flex items-center justify-center transition-all duration-400" onClick={() => handleSlideChange(++swiperCatRef.current.activeIndex)}>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"></path>
                    </svg>
                  </button>
                </div>
                <div className="xl:hidden">
                  <Swiper onSwiper={onSwiperInit} modules={[Pagination]} pagination={{clickable:true,}} breakpoints={{340:{slidesPerView: 2,spaceBetween: 5},768:{slidesPerView: 3,spaceBetween: 10},1024:{slidesPerView: 6,spaceBetween: 30}}}>
                    {categoryItemsData.map((x,index) => {return(
                      <SwiperSlide key={index} className="w-275; mr-30">
                      <Link className="flex flex-col items-center justify-center" href={x.link}>
                        <span className="w-full max-w-76.5 xl:w-29.5 aspect-square">
                          <Image src={x.images[0]} alt="categorry-items" height={160} width={160} decoding="async" className="rounded-md hover:scale-105 transition-all duration-300 min-w-[100%]"></Image>
                        </span>
                        <span className="mt-5 mb-1.25 w-29.5 text-center whitespace-nowrap text-ellipsis overflow-hidden hover:text-purple-600">
                          {x.name}
                        </span>
                      </Link>
                    </SwiperSlide>
                    )})}
                    <div className="pagination mt-7"></div>
                  </Swiper>
                </div>
                <div className="hidden xl:block">
                  <Swiper onSwiper={onSwiperInit} breakpoints={{340:{slidesPerView: 2,spaceBetween: 5},768:{slidesPerView: 3,spaceBetween: 10},1024:{slidesPerView: 6,spaceBetween: 30}}}>
                    {categoryItemsData.map((x,index) => {return(
                      <SwiperSlide key={index} className="w-275; mr-30">
                      <Link className="flex flex-col items-center justify-center" href={x.link}>
                        <span className="w-full max-w-76.5 xl:w-29.5 aspect-square">
                          <Image src={x.images[0]} alt="categorry-items" height={160} width={160} decoding="async" className="rounded-md hover:scale-105 transition-all duration-300 min-w-[100%]"></Image>
                        </span>
                        <span className="mt-5 mb-1.25 w-29.5 text-center whitespace-nowrap text-ellipsis overflow-hidden hover:text-purple-600">
                          {x.name}
                        </span>
                      </Link>
                    </SwiperSlide>
                    )})}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartFour