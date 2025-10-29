"use client"
import Image from "next/image";
import { Swiper, SwiperSlide} from 'swiper/react';
import Link from "next/link";
import SwiperCore from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import React, { useRef } from 'react';


const PartEleven: React.FC = () => {

  const starsNumber = [1,2,3,4,5]
  const review = [
    {name:"Ben",review:"Ergonomic and responsive, this game controller provides precise controls and a comfortable grip, perfect for long gaming sessions.",itemBought:"SONY DualSense Wireless Controller"},
    {name:"Ben",review:"Ergonomic and responsive, this game controller provides precise controls and a comfortable grip, perfect for long gaming sessions.",itemBought:"SONY DualSense Wireless Controller"},
    {name:"Ben",review:"Ergonomic and responsive, this game controller provides precise controls and a comfortable grip, perfect for long gaming sessions.",itemBought:"SONY DualSense Wireless Controller"},
  ]
  const imageReview = [
    {link:"/images/testimonial1.png"},
    {link:"/images/testimonial1.png"},
    {link:"/images/testimonial1.png"},
  ]
    
  const swiperARef = useRef<SwiperCore>();
  const swiperBRef = useRef<SwiperCore>();

  const onSwiperAInit = (swiper: SwiperCore) => {
    swiperARef.current = swiper;
  };

  const onSwiperBInit = (swiper: SwiperCore) => {
    swiperBRef.current = swiper;
  };

  const handleSlideChange = (index: number) => {
    swiperARef.current?.slideTo(index);
    swiperBRef.current?.slideTo(index);
  }

  return (
    <section className="pb-16">
        <div className="relative w-[92.5%] mx-auto  md:h-146.25">
          <Image src={"/images/comments-bg.png"} fill alt="background" className="object-cover -z-1 rounded-[10px] absolute inset-0"/>
          <div className="text-white z-1 flex items-center justify-center h-full">
            <div className="relative z-10 w-full h-full text-white">
              <div className="flex items-center justify-center w-full h-full max-w-screen-xl mx-auto px-3.75 py-7.5 md:py-21.5 md:px-20 xl:px-25">
                <div className="w-full md:w-[65%] md:pr-8 relative">
                  <Swiper onSwiper={onSwiperAInit} onSlideChange={(swiper) => handleSlideChange(swiper.activeIndex)} breakpoints={{340:{slidesPerView: 1,spaceBetween: 5},768:{slidesPerView: 1,spaceBetween: 10},1024:{slidesPerView: 1,spaceBetween: 30}}}>
                    {review.map((x,index) => {return(
                      <SwiperSlide key={index} className="mr-60">
                        <div className="flex flex-col items-start text-left">
                          <div className="mb-4 md:mb-5.5">
                            <svg width="24" height="24">
                              <use href="#double-quote" />
                            </svg>
                          </div>
                          <div className="mb-4 md:mb-5.5">
                            <span>Our Customers&lsquo; Rave Reviews</span>
                          </div>
                          <div className="mb-4 md:mb-6 flex items-center gap-1.75">
                            {starsNumber.map(x => {return(
                              <svg key={x} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <g fill="none">
                                  <path d="M0 0h24v24H0V0z"></path>
                                  <path d="M0 0h24v24H0V0z"></path>
                                </g>
                                <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z"></path>
                              </svg>
                            )})}
                          </div>
                          <div className="max-w-150 mb-4 md:mb-6.5">
                            <p className="text-md md:text-2xl lg:text-md xl:text-[28px] xl:leading-9 font-normal">{x.review}</p>
                          </div>
                          <div className="flex items-center gap-4 mb-4 md:mb-0">
                            <div className="relative min-w-17.5 w-17.5 h-18.5 min-h-18.5 flex md:hidden">
                              <Image src={"/images/testimonial1.png"} fill alt={"reviews_image"} className="object-cover rounded-[10px]"></Image>
                            </div>
                            <div>
                              <div>
                                <span className="text-sm font-semibold">{x.name}</span>
                              </div>
                              <div className="md:mb-10">
                                <Link href="#" className="text-sm">
                                  <span>Purchase item: </span>
                                  <span className="font-semibold">{x.itemBought}</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    )})}
                  </Swiper>
                  <div className="hidden md:flex gap-2">
                    <div className="">
                      <button className="custom-prev home-swiper-btn w-7.5 h-7.5 border border-white rounded-full hover:bg-white hover:text-black text-white text-xl font-light flex items-center justify-center swiper-button-disabled" onClick={() => handleSlideChange(--swiperARef.current.activeIndex)}>
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path fill="none" d="M0 0h24v24H0V0z"></path><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"></path>
                        </svg>
                      </button>
                    </div>
                    <div>
                      <button className="custom-next home-swiper-btn w-7.5 h-7.5 border border-white rounded-full hover:bg-white hover:text-black text-white text-xl font-light flex items-center justify-center" onClick={() => handleSlideChange(++swiperARef.current.activeIndex)}>
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path fill="none" d="M0 0h24v24H0V0z"></path>
                          <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="w-[35%] hidden md:flex items-center justify-center">
                  <Swiper onSwiper={onSwiperBInit} onSlideChange={(swiper) => handleSlideChange(swiper.activeIndex)} breakpoints={{340:{slidesPerView: 1,spaceBetween: 5},768:{slidesPerView: 1,spaceBetween: 10},1024:{slidesPerView: 1,spaceBetween: 30}}} className="relative w-full max-w-[320px] swiper-backface-hidden">
                    {imageReview.map((x,index) => {return(
                      <SwiperSlide key={index}>
                        <div className="relative w-full aspect-[16/17]">
                          <Image src={x.link} alt="review-background" fill className="rounded-md"/>
                        </div>
                      </SwiperSlide>
                    )})}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}


export default PartEleven