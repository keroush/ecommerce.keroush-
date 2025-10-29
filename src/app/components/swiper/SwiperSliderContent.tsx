'use client'
import Image from "next/image";
import { Marquee } from "@/components/magicui/marquee";
import Link from 'next/link';

const SwiperSliderContent = (props) => {

  const off = 100-Math.floor(100/props.data.price * (props.data.price - props.data.off))

  return (
    <div key={"s"} className="w-full mr-15 border-[0.1rem] border-gray-100 rounded-sm">
        <div className="group w-full aspcet-3/2 bg-white p-2.5 relative flex flex-col items-center text-foreground3 rounded-[10px]">
          <svg className="hidden">
            <symbol id="thunderbolt" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.75003 5.25H5.28622L5.83097 0.652203C5.83277 0.641074 5.83332 0.595055 5.83332 0.583297C5.83332 0.256129 5.5773 0 5.25002 0C5.06747 0 4.89242 0.0869531 4.77407 0.246723L0.116649 7.23338C0.041172 7.33445 0.000268311 7.45715 0 7.5833C0 7.91057 0.25613 8.1667 0.583299 8.1667H3.46734L2.91841 13.3565C2.91723 13.367 2.91671 13.4061 2.91671 13.4167C2.91671 13.7439 3.17273 14 3.50001 14C3.68256 14 3.85762 13.913 3.97306 13.7573L9.21668 6.18332C9.29223 6.08224 9.33313 5.95949 9.33333 5.8333C9.33333 5.50613 9.07731 5.25 8.75003 5.25Z" fill="currentColor"></path>
            </symbol>
          </svg>
          <div className="group/image w-full aspect-square relative overflow-hidden max-w-67.5 max-h-67.5">
            <Link href={`/products/${props.data.category}.${props.data.name}`} className="w-full h-full relative block focus:outline-none focus:border-none">
              <Image src={props.data.imageSource[0]} fill alt="000000000" className="object-cover transition-all duration-200 opacity-100 group-hover/image:opacity-0"></Image>
              <Image src={props.data.imageSource[1]} fill alt="000000000" className="object-cover opacity-0 transition-all duration-500 ease-in group-hover:scale-110 group-hover/image:opacity-100"></Image>
            </Link>
            <div className="absolute bg-red-500 right-3.75 top-3.75 w-14.75 h-7.25 flex items-center justify-center text-sm font-medium text-white px-2.5 rounded-[15px] bg-red-500 ">
              <span>-{off}%</span>
            </div>
            <div>
              <ul className="absolute left-3.75 right-3.75 bottom-5 flex items-center justify-center gap-1.5 cursor-pointer">
                <li className="relative -bottom-5 group-hover:bottom-0 h-10.5 w-10.5 invisible group-hover:visible flex items-center justify-center group-hover:delay-[250ms] group-hover:transition-all group-hover:duration-400" aria-label="Add to wishlist">
                  <span className="bg-white text-black hover:bg-black hover:text-white w-full h-full flex items-center justify-center shadow-[0_8px_24px_rgba(149,157,165,0.2)] rounded-[3px]">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-4.5 h-4.5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8l0-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5l0 3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20-.1-.1s0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5l0 3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2l0-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path>
                    </svg>
                  </span>
                </li>
                <li className="relative -bottom-5 group-hover:bottom-0 h-10.5 w-10.5 invisible group-hover:visible flex items-center justify-center group-hover:delay-[350ms] group-hover:transition-all group-hover:duration-400" aria-label="Add to Compare">
                  <span className="bg-white text-black hover:bg-black hover:text-white w-full h-full flex items-center justify-center shadow-[0_8px_24px_rgba(149,157,165,0.2)] rounded-[3px]">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-5.25 h-5.25" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M222.2 188.1L97.8 64 64 97.8l124.1 124.1 34.1-33.8zM316 64l49 49L64 414.2 97.8 448 399 147l49 49V64H316zm7.9 225.8l-33.8 33.8 75.1 75.1L316 448h132V316l-49 49-75.1-75.2z">
                      </path>
                    </svg>
                  </span>
                </li>
                <li className="relative -bottom-5 group-hover:bottom-0 h-10.5 w-10.5 flex invisible group-hover:visible items-center justify-center group-hover:delay-[400ms] group-hover:transition-all group-hover:duration-400" aria-label="Quick View">
                  <span className="bg-white text-black hover:bg-black hover:text-white w-full h-full flex items-center justify-center shadow-[0_8px_24px_rgba(149,157,165,0.2)] rounded-[3px]">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="w-8.5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path><path d="M12 6.5a9.77 9.77 0 0 1 8.82 5.5c-1.65 3.37-5.02 5.5-8.82 5.5S4.83 15.37 3.18 12A9.77 9.77 0 0 1 12 6.5m0-2C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5m0-2c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5 4.5-2.02 4.5-4.5-2.02-4.5-4.5-4.5z"></path>
                    </svg>
                  </span>
                </li>
              </ul>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-[#23252E] group-hover:-bottom-10 transition-all duration-400 flex items-center justify-center h-9.25 leading-4.75 text-sm gap-7.5 font-bold text-[rgb(244,245,247)]">
              <Marquee className="[--duration:4s]">
                <div className="flex items-center gap-x-1.75">
                  <div className="ml-1.75">
                    <svg width="10" height="14">
                      <use href="#thunderbolt" className="text-amber-500"></use>
                    </svg>
                  </div>
                  <span className="text-xs">FLASH SALE</span>
                  <div className="w-15.75 h-5.25 flex items-center justify-center text-xs font-medium text-white px-0.5 rounded-[15px] bg-red-500 ">
                    <span>{off}% OFF</span>
                  </div>
                </div>
              </Marquee>
            </div>
          </div>
          <div className="px-3.25 pt-4 pb-6 flex flex-col items-center justify-between gap-3">
            <Link href={`/products/${props.data.category}.${props.data.name}`} className="font-bold text-md hover:text-purple-400 transition-all duration-200 block text-center">{props.data.name}</Link>
            <div className="flex items-center justify-center gap-2.5 text-sm">
              <span className="line-through text-foreground3/55 font-semibold">${props.data.price}</span>
              <span className="text-red-500 font-semibold">${props.data.price - props.data.off}</span>
            </div>
            <div>
              <div className="flex items-center justify-center gap-3">
                <button className="w-5 h-5 rounded-full hover:scale-110 transition-all duration-200 bg-blue-400 focus:border-1 focus:scale-150 transition-all duration-200" aria-label="blue"></button>
                <button className="w-5 h-5 rounded-full hover:scale-110 transition-all duration-200 bg-gray-400 focus:border-1 focus:scale-150 transition-all duration-200" aria-label="silver"></button>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default SwiperSliderContent