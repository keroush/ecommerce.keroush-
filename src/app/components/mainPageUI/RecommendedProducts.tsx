'use client'
import { Swiper, SwiperSlide} from 'swiper/react';
import { Pagination } from 'swiper/modules';
import SwiperSliderContent from '../swiper/SwiperSliderContent';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const PartNine = (props) => {

    const a = props.data.slice(0,4)

  return (
    <div className="w-full h-auto bg-background1 py-20">
      <div className="w-[92.5%] mx-auto text-foreground3">
        <div className="mb-15 flex justify-center flex-col gap-y-8 md:flex-row  items-center">
          <h2 className="text-4xl md:text-[42px] font-semibold font-readex-pro inline-block">Recommended Products</h2> 
        </div>
        <div>
          <Swiper modules={[Pagination]} pagination={{clickable:true,}} breakpoints={{340:{slidesPerView: 2,spaceBetween: 5},768:{slidesPerView: 3,spaceBetween: 10},1024:{slidesPerView: 4,spaceBetween: 30}}}>
            {a.map((x,index) => {return(
                <SwiperSlide key={index}><SwiperSliderContent key={index} data={x}/></SwiperSlide>
              )})}
            <div className="pagination mt-7 xl:hidden"></div>
          </Swiper>
        </div>
      </div>
    </div>
  )
}

export default PartNine