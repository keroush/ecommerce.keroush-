'use client'
import { Swiper, SwiperSlide} from 'swiper/react';
import { Pagination } from 'swiper/modules';
import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const PartTen = () => {
  return (
    <div className="mb-20">
      <div className="w-[92.5%] mx-auto">
          <Swiper modules={[Pagination]} pagination={{clickable:true}} breakpoints={{340:{slidesPerView: 2,spaceBetween: 0},768:{slidesPerView: 3,spaceBetween: 0},1024:{slidesPerView: 6,spaceBetween: 0}}}>
            <SwiperSlide>
              <div className='flex items-center justify-center p-5 h-31.5 border-t border-l border-b border-r border-gray-400'>
                <Image src={"/images/template1.png"} alt='company' width={100} height={100}/>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='flex items-center justify-center p-5 h-31.5 border-t border-l border-b border-r border-gray-400'>
                <Image src={"/images/template1.png"} alt='company' width={100} height={100}/>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='flex items-center justify-center p-5 h-31.5 border-t border-l border-b border-r border-gray-400'>
                <Image src={"/images/template1.png"} alt='company' width={100} height={100}/>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='flex items-center justify-center p-5 h-31.5 border-t border-l border-b border-r border-gray-400'>
                <Image src={"/images/template1.png"} alt='company' width={100} height={100}/>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='flex items-center justify-center p-5 h-31.5 border-t border-l border-b border-r border-gray-400'>
                <Image src={"/images/template1.png"} alt='company' width={100} height={100}/>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='flex items-center justify-center p-5 h-31.5 border-t border-l border-b border-r border-gray-400'>
                <Image src={"/images/template1.png"} alt='company' width={100} height={100}/>
              </div>
            </SwiperSlide>
            <div className="xl: pagination mt-10"></div>
          </Swiper>
        </div>
    </div>
  )
}

export default PartTen