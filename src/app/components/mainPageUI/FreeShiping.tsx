'use client'
import { Swiper, SwiperSlide} from 'swiper/react';
import { Pagination } from 'swiper/modules';
import Image from 'next/image';

const shipingData = [
  {name:"Free Shiping",link:"/images/box.svg",des:"You will love at great low prices"},
  {name:"Free Shiping",link:"/images/card.svg",des:"You will love at great low prices"},
  {name:"Free Shiping",link:"/images/box.svg",des:"You will love at great low prices"},
  {name:"Free Shiping",link:"/images/card.svg",des:"You will love at great low prices"},
]

const PartThree = () => {
  return (
    <div className="justify-center text-foreground3 py-8.5 xl:py-10 px-7.5 xl:px-12.5 border-b border-b-midWhite-border">
        <div className="hidden md:grid grid-cols-2 gap-5 xl:flex justify-center">
          {shipingData.map((x,index) => {return(
            <div key={index} className="flex flex-col md:flex-row items-center justify-center">
              <span className="w-18.5 h-18.5 flex justify-center items-center mb-5.5 md:mb-0 md:mr-5 border border-midWhite-border rounded-full">
                <Image src={x.link} alt="box" width={30} height={30}/>
              </span>
              <div className="text-center md:text-left">
                <h3 className="mb-1.5 text-[18px] font-semibold font-readex-pro">{x.name}</h3>
                <span className="text-sm font-normal">{x.des}</span>
              </div>
            </div>
          )})}  
        </div>
        <div className="md:hidden">
          <Swiper modules={[Pagination]} pagination={{clickable:true,}} slidesPerView={1} spaceBetween={10}>
            {shipingData.map((x,index) => {return(
              <SwiperSlide key={index} className="w-352 mr-15">
                <div className="flex flex-col md:flex-row items-center justify-center">
                  <span className="w-18.5 h-18.5 flex justify-center items-center mb-5.5 md:mb-0 md:mr-5 border border-midWhite-border rounded-full">
                    <Image src={x.link} alt="box" width={30} height={30}/>
                  </span>
                  <div className="text-center md:text-left">
                    <h3 className="mb-1.5 text-[18px] font-semibold font-readex-pro">{x.name}</h3>
                    <span className="text-sm font-normal">{x.des}</span>
                  </div>
                </div>
              </SwiperSlide>
            )})}
          <div className="pagination mt-10"></div>
        </Swiper>
        </div>
      </div>
  )
}

export default PartThree