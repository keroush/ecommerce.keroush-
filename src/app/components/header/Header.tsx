'use client'
import Link from "next/link";
import { useRef } from 'react'
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion"
const XLheader = () => {

    const sideBar = useRef<HTMLDivElement>(null)
  
    function changeSideBarShow(){
      if(sideBar.current){
        sideBar.current.style.display = sideBar.current.style.display === "none" ? "block" : "none"
      }
    }
  
  
  const shopItems = [
   {name:"Home Fashion 01",link:"/"},
   {name:"Home Fashion 02",link:"/"},
   {name:"Home Fashion 03",link:"/"},
   {name:"Home Fashion 04",link:"/"},
  ]

  const allCategorys = [
    {name:"01",imageLink:"/images/popular.png",link:"#"},
    {name:"02",imageLink:"/images/popular.png",link:"#"},
    {name:"03",imageLink:"/images/popular.png",link:"#"},
    {name:"04",imageLink:"/images/popular.png",link:"#"},
    {name:"05",imageLink:"/images/popular.png",link:"#"},
    {name:"06",imageLink:"/images/popular.png",link:"#"},
    {name:"07",imageLink:"/images/popular.png",link:"#"},
  ]

  const fashion = [
    {name:"Home Fashion 01",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 02",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 03",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 04",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 05",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 06",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 07",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 08",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 09",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 10",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 11",link:"/",imageLink:"/images/demo.png"},
    {name:"Home Fashion 12",link:"/",imageLink:"/images/demo.png"},
  ]

  return (
    <div>
      <div className="w-[93.5%] h-[45px] mx-auto grid items-center justify-center xl:justify-between xl:grid-cols-2">
        <div>
          <ul className="flex items-center gap-x-4.5">
            <li>
              <Link href="#">Contact</Link>
            </li>
            <li>
              <Link href="#">Blog</Link>
            </li>
            <li>
              <Link href="#">Order Tracking</Link>
            </li>
          </ul>
        </div>
        <div className="hidden xl:flex items-center justify-end gap-x-4.5">
          <span>
            Need help? Call Us: 
              <span className="border-b font-bold">+18001090</span>
          </span>
          <div className="relative inline-block text-left">
            <button className="flex items-center gap-1.25 px-3 py-1 bg-white">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="ml-1 w-3 h-3" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path>
              </svg>
            </button>
          </div>
          <span>English</span>
        </div>
      </div>
      <div className="bg-[#23252E] px-7.5 h-15 w-full flex justify-between items-center z-10 xl:hidden">
        <div>
          <span className="text-white text-[28px] cursor-pointer" onClick={() => changeSideBarShow()}>
            <svg stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 24 24" className="scale-x-[-1]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 18.0048C22 18.5544 21.5544 19 21.0048 19H12.9952C12.4456 19 12 18.5544 12 18.0048C12 17.4552 12.4456 17.0096 12.9952 17.0096H21.0048C21.5544 17.0096 22 17.4552 22 18.0048Z" fill="currentColor"></path>
              <path d="M22 12.0002C22 12.5499 21.5544 12.9954 21.0048 12.9954H2.99519C2.44556 12.9954 2 12.5499 2 12.0002C2 11.4506 2.44556 11.0051 2.99519 11.0051H21.0048C21.5544 11.0051 22 11.4506 22 12.0002Z" fill="currentColor"></path>
              <path d="M21.0048 6.99039C21.5544 6.99039 22 6.54482 22 5.99519C22 5.44556 21.5544 5 21.0048 5H8.99519C8.44556 5 8 5.44556 8 5.99519C8 6.54482 8.44556 6.99039 8.99519 6.99039H21.0048Z" fill="currentColor"></path>
            </svg>
          </span>
        </div>
        <div ref={sideBar} style={{display: "none"}}>
          <div className="overlay fixed inset-0 z-10 h-full w-full bg-black/40" onClick={() => changeSideBarShow()}></div>
          <div className="fixed z-20 bg-white top-0 left-0 w-[80%] h-screen">
            <div>
              <span className="z-3 absolute left-3.75 top-5 text-3xl cursor-pointer" onClick={() => changeSideBarShow()}>
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"></path>
                </svg>
              </span>
            </div>
            <div className="pt-15 pl-5 md:min-w-91.75 h-screen overflow-y-auto">
              <div className="pt-5 pr-5">
                <ul className="child:py-0.5 child:flex child:flex-col child:justify-center child:cursor-pointer child:min-h-10 child:text-sm child:font-medium divide-y-1 divide-midWhite-border">
                  <li className="min-h-10"><span>Home</span></li>
                  <li>
                    <Accordion type="single" collapsible className="min-h-8">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Shop</AccordionTrigger>
                        <AccordionContent>
                          {shopItems.map(x => {return(
                            <div key={x.name} className="border-t p-2">{x.name}</div>
                          )})}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </li>
                  <li className="min-h-10">
                    <span>Products</span>
                  </li>
                  <li className="min-h-10">
                    <span>Pages</span>
                  </li>
                  <li className="min-h-10">
                    <span>Blog</span>
                  </li>
                  <li className="min-h-10">
                    <span>Buy now</span>
                  </li>
                </ul>
              </div>
              <div className="flex gap-2.25 mb-7">
                <Link href="#">
                  <span className="inline-flex justify-between gap-2.25 items-center h-10.5 bg-black text-white hover:bg-white hover:text-black  px-4.75 rounded-[3px]">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8l0-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5l0 3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20-.1-.1s0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5l0 3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2l0-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path>
                    </svg>
                    <span className="text-sm">Wishlist</span>
                  </span>
                </Link>
                <Link href="#">
                  <span className="inline-flex justify-between gap-2.25 items-center h-10.5 bg-black text-white hover:bg-white hover:text-black  px-4.75 rounded-[3px]">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M456.69 421.39 362.6 327.3a173.81 173.81 0 0 0 34.84-104.58C397.44 126.38 319.06 48 222.72 48S48 126.38 48 222.72s78.38 174.72 174.72 174.72A173.81 173.81 0 0 0 327.3 362.6l94.09 94.09a25 25 0 0 0 35.3-35.3zM97.92 222.72a124.8 124.8 0 1 1 124.8 124.8 124.95 124.95 0 0 1-124.8-124.8z"></path>
                    </svg>
                    <span className="text-sm">Search</span>
                  </span>
                </Link>
              </div>
              <div className="mb-7 mr-5">
                <span className="inline-block border-b mb-2.75 text-sm">
                  <Link href="#">Need help ?</Link>
                </span>
                <div className="flex flex-col text-sm leading-6 font-normal text-base-text">
                  <span>Address: 1234 Fashion Street, Suite 567,New York, NY 10001</span>
                  <span>Email:<span className="font-bold">info@fashionshop.com</span></span>
                  <span>Phone: <span className="font-bold">(212) 555-1234</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*sssssssssssssssssssssss*/}
        <div className="flex justify-center mt-4">
          <Link className="flex items-start justify-start" href="/">
            <Image src="/images/logo_white.svg" alt="logo" width={130} height={32}/>
          </Link>
        </div>
        <div className="flex text-white text-[23px] gap-2">
          <div>
            <Link href="#">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M456.69 421.39 362.6 327.3a173.81 173.81 0 0 0 34.84-104.58C397.44 126.38 319.06 48 222.72 48S48 126.38 48 222.72s78.38 174.72 174.72 174.72A173.81 173.81 0 0 0 327.3 362.6l94.09 94.09a25 25 0 0 0 35.3-35.3zM97.92 222.72a124.8 124.8 0 1 1 124.8 124.8 124.95 124.95 0 0 1-124.8-124.8z"></path>
              </svg>
            </Link>
          </div>
          <div>
            <Link href="#">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.0049 22H4.00488C3.4526 22 3.00488 21.5523 3.00488 21V3C3.00488 2.44772 3.4526 2 4.00488 2H20.0049C20.5572 2 21.0049 2.44772 21.0049 3V21C21.0049 21.5523 20.5572 22 20.0049 22ZM19.0049 20V4H5.00488V20H19.0049ZM9.00488 6V8C9.00488 9.65685 10.348 11 12.0049 11C13.6617 11 15.0049 9.65685 15.0049 8V6H17.0049V8C17.0049 10.7614 14.7663 13 12.0049 13C9.24346 13 7.00488 10.7614 7.00488 8V6H9.00488Z"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-[#23252E] hidden w-full h-44.75 xl:flex flex-col relative z-10">
        <div className="w-[92.5%] h-full mx-auto flex flex-col">
          <div className="h-25 flex items-center justify-between after:max-w-screen after:absolute after:content-[''] after:bg-line-border after:h-px after:left-0 after:right-0 after:top-25 ">
            <div className="flex xl:w-[28%]">
              <div>
                <Link href={"/"}>
                  <Image src="/images/logo_white.svg" alt="logo" width={130} height={32}/>
                </Link>
              </div>
            </div>
            <div className="flex">
              <div className="bg-white w-104 h-12 rounded-[40px] flex items-center p-1.5">
                <form className="w-full">
                  <div className="flex w-full">
                    <input className="outline-0 text-sm font-normal flex-1 w-full px-3.5" type="text" placeholder="Search product"/>
                    <button type="submit" className="bg-black text-white w-18.25 hover:bg-purple-400 text-[22px] h-9 flex items-center justify-center rounded-[40px]">
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M456.69 421.39 362.6 327.3a173.81 173.81 0 0 0 34.84-104.58C397.44 126.38 319.06 48 222.72 48S48 126.38 48 222.72s78.38 174.72 174.72 174.72A173.81 173.81 0 0 0 327.3 362.6l94.09 94.09a25 25 0 0 0 35.3-35.3zM97.92 222.72a124.8 124.8 0 1 1 124.8 124.8 124.95 124.95 0 0 1-124.8-124.8z"></path>
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="flex">
              <ul className="flex gap-x-3 items-center text-white text-md font-medium justify-end">
                <li>
                  <Link href="#" className="flex hover:text-purple-400">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span className="ml-2.5">Login</span>
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex hover:text-purple-400">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M222.2 188.1L97.8 64 64 97.8l124.1 124.1 34.1-33.8zM316 64l49 49L64 414.2 97.8 448 399 147l49 49V64H316zm7.9 225.8l-33.8 33.8 75.1 75.1L316 448h132V316l-49 49-75.1-75.2z"></path>
                    </svg>
                    <span className="ml-2.5">Compare</span>
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex hover:text-purple-400">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8l0-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5l0 3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20-.1-.1s0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5l0 3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2l0-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path>
                    </svg>
                    <span className="ml-2.5">Wishlist</span>
                  </Link>
                </li>
                <li className="relative before:content-[''] before:absolute before:left-0 before:top-[4px] before:h-full before:max-h-[29px] before:w-px before:bg-line-border pl-2">
                  <Link href="#" className="flex hover:text-purple-400">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="w-[34px] h-[37px]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.0049 22H4.00488C3.4526 22 3.00488 21.5523 3.00488 21V3C3.00488 2.44772 3.4526 2 4.00488 2H20.0049C20.5572 2 21.0049 2.44772 21.0049 3V21C21.0049 21.5523 20.5572 22 20.0049 22ZM19.0049 20V4H5.00488V20H19.0049ZM9.00488 6V8C9.00488 9.65685 10.348 11 12.0049 11C13.6617 11 15.0049 9.65685 15.0049 8V6H17.0049V8C17.0049 10.7614 14.7663 13 12.0049 13C9.24346 13 7.00488 10.7614 7.00488 8V6H9.00488Z"></path>
                    </svg>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-1 items-center text-white">
            <div className="group relative">
              <div className="w-56.5 h-10 bg-purple-600 flex items-center justify-center rounded-[5px] lg:mr-4 xl:mr-8.75">
                <a href="#" className="flex items-center font-bold text-md">
                  <svg stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 15 15" className="w-4 h-4 mr-2.5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M2.8 1L2.74967 0.99997C2.52122 0.999752 2.32429 0.999564 2.14983 1.04145C1.60136 1.17312 1.17312 1.60136 1.04145 2.14983C0.999564 2.32429 0.999752 2.52122 0.99997 2.74967L1 2.8V5.2L0.99997 5.25033C0.999752 5.47878 0.999564 5.67572 1.04145 5.85017C1.17312 6.39864 1.60136 6.82688 2.14983 6.95856C2.32429 7.00044 2.52122 7.00025 2.74967 7.00003L2.8 7H5.2L5.25033 7.00003C5.47878 7.00025 5.67572 7.00044 5.85017 6.95856C6.39864 6.82688 6.82688 6.39864 6.95856 5.85017C7.00044 5.67572 7.00025 5.47878 7.00003 5.25033L7 5.2V2.8L7.00003 2.74967C7.00025 2.52122 7.00044 2.32429 6.95856 2.14983C6.82688 1.60136 6.39864 1.17312 5.85017 1.04145C5.67572 0.999564 5.47878 0.999752 5.25033 0.99997L5.2 1H2.8ZM2.38328 2.01382C2.42632 2.00348 2.49222 2 2.8 2H5.2C5.50779 2 5.57369 2.00348 5.61672 2.01382C5.79955 2.05771 5.94229 2.20045 5.98619 2.38328C5.99652 2.42632 6 2.49222 6 2.8V5.2C6 5.50779 5.99652 5.57369 5.98619 5.61672C5.94229 5.79955 5.79955 5.94229 5.61672 5.98619C5.57369 5.99652 5.50779 6 5.2 6H2.8C2.49222 6 2.42632 5.99652 2.38328 5.98619C2.20045 5.94229 2.05771 5.79955 2.01382 5.61672C2.00348 5.57369 2 5.50779 2 5.2V2.8C2 2.49222 2.00348 2.42632 2.01382 2.38328C2.05771 2.20045 2.20045 2.05771 2.38328 2.01382ZM9.8 1L9.74967 0.99997C9.52122 0.999752 9.32429 0.999564 9.14983 1.04145C8.60136 1.17312 8.17312 1.60136 8.04145 2.14983C7.99956 2.32429 7.99975 2.52122 7.99997 2.74967L8 2.8V5.2L7.99997 5.25033C7.99975 5.47878 7.99956 5.67572 8.04145 5.85017C8.17312 6.39864 8.60136 6.82688 9.14983 6.95856C9.32429 7.00044 9.52122 7.00025 9.74967 7.00003L9.8 7H12.2L12.2503 7.00003C12.4788 7.00025 12.6757 7.00044 12.8502 6.95856C13.3986 6.82688 13.8269 6.39864 13.9586 5.85017C14.0004 5.67572 14.0003 5.47878 14 5.25033L14 5.2V2.8L14 2.74967C14.0003 2.52122 14.0004 2.32429 13.9586 2.14983C13.8269 1.60136 13.3986 1.17312 12.8502 1.04145C12.6757 0.999564 12.4788 0.999752 12.2503 0.99997L12.2 1H9.8ZM9.38328 2.01382C9.42632 2.00348 9.49222 2 9.8 2H12.2C12.5078 2 12.5737 2.00348 12.6167 2.01382C12.7995 2.05771 12.9423 2.20045 12.9862 2.38328C12.9965 2.42632 13 2.49222 13 2.8V5.2C13 5.50779 12.9965 5.57369 12.9862 5.61672C12.9423 5.79955 12.7995 5.94229 12.6167 5.98619C12.5737 5.99652 12.5078 6 12.2 6H9.8C9.49222 6 9.42632 5.99652 9.38328 5.98619C9.20045 5.94229 9.05771 5.79955 9.01382 5.61672C9.00348 5.57369 9 5.50779 9 5.2V2.8C9 2.49222 9.00348 2.42632 9.01382 2.38328C9.05771 2.20045 9.20045 2.05771 9.38328 2.01382ZM2.74967 7.99997L2.8 8H5.2L5.25033 7.99997C5.47878 7.99975 5.67572 7.99956 5.85017 8.04145C6.39864 8.17312 6.82688 8.60136 6.95856 9.14983C7.00044 9.32429 7.00025 9.52122 7.00003 9.74967L7 9.8V12.2L7.00003 12.2503C7.00025 12.4788 7.00044 12.6757 6.95856 12.8502C6.82688 13.3986 6.39864 13.8269 5.85017 13.9586C5.67572 14.0004 5.47878 14.0003 5.25033 14L5.2 14H2.8L2.74967 14C2.52122 14.0003 2.32429 14.0004 2.14983 13.9586C1.60136 13.8269 1.17312 13.3986 1.04145 12.8502C0.999564 12.6757 0.999752 12.4788 0.99997 12.2503L1 12.2V9.8L0.99997 9.74967C0.999752 9.52122 0.999564 9.32429 1.04145 9.14983C1.17312 8.60136 1.60136 8.17312 2.14983 8.04145C2.32429 7.99956 2.52122 7.99975 2.74967 7.99997ZM2.8 9C2.49222 9 2.42632 9.00348 2.38328 9.01382C2.20045 9.05771 2.05771 9.20045 2.01382 9.38328C2.00348 9.42632 2 9.49222 2 9.8V12.2C2 12.5078 2.00348 12.5737 2.01382 12.6167C2.05771 12.7995 2.20045 12.9423 2.38328 12.9862C2.42632 12.9965 2.49222 13 2.8 13H5.2C5.50779 13 5.57369 12.9965 5.61672 12.9862C5.79955 12.9423 5.94229 12.7995 5.98619 12.6167C5.99652 12.5737 6 12.5078 6 12.2V9.8C6 9.49222 5.99652 9.42632 5.98619 9.38328C5.94229 9.20045 5.79955 9.05771 5.61672 9.01382C5.57369 9.00348 5.50779 9 5.2 9H2.8ZM9.8 8L9.74967 7.99997C9.52122 7.99975 9.32429 7.99956 9.14983 8.04145C8.60136 8.17312 8.17312 8.60136 8.04145 9.14983C7.99956 9.32429 7.99975 9.52122 7.99997 9.74967L8 9.8V12.2L7.99997 12.2503C7.99975 12.4788 7.99956 12.6757 8.04145 12.8502C8.17312 13.3986 8.60136 13.8269 9.14983 13.9586C9.32429 14.0004 9.52122 14.0003 9.74967 14L9.8 14H12.2L12.2503 14C12.4788 14.0003 12.6757 14.0004 12.8502 13.9586C13.3986 13.8269 13.8269 13.3986 13.9586 12.8502C14.0004 12.6757 14.0003 12.4788 14 12.2503L14 12.2V9.8L14 9.74967C14.0003 9.52122 14.0004 9.32429 13.9586 9.14983C13.8269 8.60136 13.3986 8.17312 12.8502 8.04145C12.6757 7.99956 12.4788 7.99975 12.2503 7.99997L12.2 8H9.8ZM9.38328 9.01382C9.42632 9.00348 9.49222 9 9.8 9H12.2C12.5078 9 12.5737 9.00348 12.6167 9.01382C12.7995 9.05771 12.9423 9.20045 12.9862 9.38328C12.9965 9.42632 13 9.49222 13 9.8V12.2C13 12.5078 12.9965 12.5737 12.9862 12.6167C12.9423 12.7995 12.7995 12.9423 12.6167 12.9862C12.5737 12.9965 12.5078 13 12.2 13H9.8C9.49222 13 9.42632 12.9965 9.38328 12.9862C9.20045 12.9423 9.05771 12.7995 9.01382 12.6167C9.00348 12.5737 9 12.5078 9 12.2V9.8C9 9.49222 9.00348 9.42632 9.01382 9.38328C9.05771 9.20045 9.20045 9.05771 9.38328 9.01382Z" fill="currentColor"></path>
                  </svg>
                  <span>Browse All categories</span>
                </a>
              </div>
              <div className="absolute opacity-0 invisible group-hover:opacity-[100%] group-hover:visible group-hover:top-full mt-2.5 translate-y-[7px] group-hover:translate-y-0  transition-all duration-300 left-0 w-91.25 h-auto bg-[#23252E] z-15 border-line-border rounded-[10px]">
                <ul className="pt-6 px-5 mb-2.75 child:text-sm child:relative child:h-12.5 child:py-1 child-hover:text-purple-400 flex justify-center flex-col child:flex child:items-center Header_customBorder__RJmVE">
                  {allCategorys.map(x => {return(
                    <li key={x.name} className="mt-2">
                      <Link href={x.link} className="flex items-center">
                        <Image alt={x.name} loading="lazy" width="34" height="34" decoding="async" className="object-cover rounded-full mr-4 w-8.5 h-8.5 color:transparent" src={x.imageLink}/>
                        <span className="border-b-[0.01rem] w-full justify-center h-8 border-gray-500">{x.name}</span>
                      </Link>
                    </li>
                  )})}
                </ul>
                <div className="px-6.5 py-3.75 bg-white/5">
                  <a href="#" className="text-sm pb-1 hover:text-purple-400 border-b  border-b-white hover:border-b-purple-600 inline-flex items-center">
                    <span>View all collection</span>&nbsp;
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-md" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0z"></path><path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <nav className="flex h-full">
              <ul className="flex items-center lg:gap-x-5 xl:gap-x-7.5 child:text-md child:flex child:items-center h-full">
                <li className="group cursor-pointer">
                  <a className="flex items-center before:content-[''] z-1  before:absolute before:left-0 before:top-[99%] before:h-[179px] before:opacity-0 before:invisible group-hover:before:visible before:right-0">
                    <span>Home</span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl ml-0.75 mt-0.75 mr-[-5px] transition-transform duration-300 group-hover:rotate-180" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path>
                      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </a>
                  <div className="absolute w-full left-0 right-0 invisible group-hover:visible opacity-0 group-hover:opacity-100 group-hover:top-full transition-all duration-200 top-full bg-white z-15">
                    <div className="flex justify-center">
                      <div className="grid lg:grid-cols-4 xl:grid-cols-6 gap-x-5 gap-y-6.25 mt-9.25 bg-zinc-50 p-1">
                        {fashion.map(x => {return(
                          <div key={x.name} className="text-black w-46 hover:outline-1 grid grid-cols-1 rounded-[5px] h-59.5 pt-1.5 px-1.75 mb-0.25 flex">
                            <Link href={x.link} className="flex flex-col">
                              <Image alt="demo1" loading="lazy" width="300" height="329" decoding="async" data-nimg="1" src={x.imageLink}/>
                              <div className="flex flex-1 items-center justify-center">
                                <span className="font-semibold text-sm hover:text-purple-600">{x.name}</span>
                              </div>
                            </Link>
                          </div>
                        )})}
                      </div>
                    </div>
                  </div>
                </li>
                <li className="group cursor-pointer">
                  <a className="flex items-center relative before:content-[''] z-1  before:absolute before:left-0 before:top-[99%] before:h-[179px] before:opacity-0 before:invisible group-hover:before:visible before:right-0">
                    <span>Shop</span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl ml-0.75 mt-0.75 mr-[-5px] transition-transform duration-300 group-hover:rotate-180" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path>
                      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </a>
                </li>
                <li className="group cursor-pointer">
                  <a className="flex items-center relative before:content-[''] z-1  before:absolute before:left-0 before:top-[99%] before:h-[179px] before:opacity-0 before:invisible group-hover:before:visible before:right-0">
                    <span>Products</span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl ml-0.75 mt-0.75 mr-[-5px] transition-transform duration-300 group-hover:rotate-180" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path>
                      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </a>
                </li>
                <li className="group cursor-pointer">
                  <a className="flex items-center relative before:content-[''] z-1  before:absolute before:left-0 before:top-[99%] before:h-[179px] before:opacity-0 before:invisible group-hover:before:visible before:right-0">
                    <span>Pages</span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl ml-0.75 mt-0.75 mr-[-5px] transition-transform duration-300 group-hover:rotate-180" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path>
                      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </a>
                </li>
                <li className="group cursor-pointer">
                  <a className="flex items-center relative before:content-[''] z-1  before:absolute before:left-0 before:top-[99%] before:h-[179px] before:opacity-0 before:invisible group-hover:before:visible before:right-0">
                    <span>Blog</span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl ml-0.75 mt-0.75 mr-[-5px] transition-transform duration-300 group-hover:rotate-180" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path>
                      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </a>
                </li>
                <li className="group cursor-pointer">
                  <a className="flex items-center relative">
                    <span>Buy now</span>
                  </a>
                </li>
              </ul>
            </nav>
            <div className="flex ml-auto lg:w-50 xl:w-51.5 h-12.5 items-center justify-between">
              <div>
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" className="text-[28px]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1023.84 572.544c.096-21.056-3.217-100.496-5.745-123.216-29.12-260.752-240.752-450-503.184-450-273.344 0-494.815 210.624-509.84 489.904-.32 6.096-2.56 49.344-2.72 75.088l-.08 14.32C.958 584.56.158 590.672.158 596.976v214.656c0 46.88 38.128 85.008 85.008 85.008h86.288c46.88 0 85.023-38.128 85.023-85.008v-214.64c0-46.88-38.16-85.008-85.024-85.008H85.15a85.65 85.65 0 0 0-17.184 1.744c.48-10.383.912-18.576 1.025-21.056C82.159 247.888 276.127 63.328 514.91 63.328c229.28 0 414.128 165.344 439.568 393.12 1.072 9.504 2.448 33.664 3.552 57.92-6.193-1.44-12.577-2.385-19.2-2.385H853.55c-46.88 0-85.008 38.128-85.008 85.008v213.664c0 32.368 18.4 60.256 45.09 74.592l-205.44 80.656v-5.216c0-17.664-14.337-32-32-32h-96c-17.665 0-32 14.336-32 32v32c0 17.664 14.335 32 32 32h96c.272 0 .512-.08.784-.08l57.36-.224L963.89 895.007c4.32-1.792 7.984-4.464 10.992-7.664 28.848-13.616 48.991-42.736 48.991-76.688V596.99c0-5.216-.64-10.288-1.552-15.233.88-2.944 1.504-6 1.52-9.216zm-938.689 3.44h86.29c11.6 0 21.023 9.408 21.023 21.008v214.656c0 11.6-9.44 21.008-21.025 21.008H85.152c-11.6 0-21.007-9.409-21.007-21.008V596.992c.015-11.6 9.423-21.008 21.007-21.008zm747.377 21.008c0-11.6 9.41-21.008 21.009-21.008h85.28c11.6 0 21.023 9.408 21.023 21.008v213.664c0 11.6-9.44 21.008-21.024 21.008h-85.28c-11.6 0-21.008-9.408-21.008-21.008V596.992z"></path>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[28px] font-bold text-purple-600">1900100888</span>
                <span className="text-sm font-medium">Support Center</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   
  )
}

export default XLheader