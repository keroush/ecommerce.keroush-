'use client'
import { Swiper, SwiperSlide} from 'swiper/react';
import { Pagination } from 'swiper/modules';
import SwiperSliderContent from '../swiper/SwiperSliderContent';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export default function HotDeals(props){

    const a = props.data.slice(0,4)

  return (
    <section>
      <div className="w-full h-auto bg-gray-100 py-20">
        <div className="w-[92.5%] mx-auto text-foreground3">
          <div className="mb-15 flex justify-between flex-col gap-y-8 md:flex-row  items-center">
            <h2 className="text-4xl md:text-[42px] font-semibold font-readex-pro inline-block">Hot Deals</h2>
            <div className="w-69 h-12 bg-[rgb(241,226,228)] rounded-[22px] text-[18px] text-[rgb(213,58,61)] font-semibold px-4 py-2.5 flex items-center justify-around">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>99D : 00H : 00M : 30S</span>
            </div>
          </div>
          <div>
            <Swiper modules={[Pagination]} pagination={{clickable:true,}} breakpoints={{340:{slidesPerView: 2,spaceBetween: 5},768:{slidesPerView: 3,spaceBetween: 10},1024:{slidesPerView: 4,spaceBetween: 30}}} className="flex">
              {a.map((x,index)=> {return(
                <SwiperSlide key={index}><SwiperSliderContent key={x} data={x}/></SwiperSlide>
              )})}
              <div className="pagination mt-7 xl:hidden"></div>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  )  
}

