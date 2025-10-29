'use client'
import { Marquee } from "@/components/magicui/marquee";
import Link from 'next/link';
import Image from "next/image";
import { useState,useRef,useEffect } from "react";
import { Range } from "react-range";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion"

export default function CategoryComponnents(props : {props:string}){

  const [serverData,setServerData] = useState([])
  const [values, setValues] = useState([0,400]);

  const navbarShow = useRef<HTMLDivElement>(null)
  const navbarShowBG = useRef<HTMLDivElement>(null)
  const Grid = useRef<HTMLDivElement>(null)
  const GridSM = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLSelectElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const GridMD = useRef<HTMLDivElement>(null)

  function setGridShow(x : {x:number}){
    Grid.current.style.gridTemplateColumns = `repeat(${x}, 1fr)`
    if(x <= 2 && GridSM.current){
      GridSM.current.style.gridTemplateColumns = `repeat(${x}, 1fr)`
    }else if(x <= 4 && GridMD.current){
      GridMD.current.style.gridTemplateColumns = `repeat(${x}, 1fr)`
    }
  }

  function setNavbarShow(){
    navbarShow.current.style.display = navbarShow.current.style.display === "none" ? "block" : "none"
    navbarShowBG.current.style.display = navbarShowBG.current.style.display === "none" ? "block" : "none"
  }

  useEffect((() => {

    const Data = { price:values , sortMethod:"Sort By" , categoryMethod: props.category }

    const fetchData = async () => {
      try{
        const m = await fetch('/api/sorter', {
        method: 'POST',
        body: JSON.stringify(Data),
        headers: {
          'Content-Type' : 'application/json'
        }})
      
        const data = await m.json()
        setServerData(data.message)


      }catch(error){
        console.error('Error fetching API:', error);
      }
    } 


    fetchData()
  }),[])

  async function desiding(){
   
    const methodofim = input.current.value
    const Data = { price:values , sortMethod:methodofim , categoryMethod: props.category }

    const fetchData = async () => {
    try{
      const XoX = await fetch('/api/sorter', {
      method: 'POST',
      body: JSON.stringify(Data),
      headers: {
        'Content-Type' : 'application/json'
      }})
    
      const data = await XoX.json()
      setServerData(data.message)

    }catch(error){
      console.error('Error fetching API:', error);
    }
  } 


    fetchData();  
  }


  const  handleChange = (newValues: number[]) => {
    setValues(newValues)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
    desiding()
    }, 500);
  };

  const items = serverData.map((x) => {

    const off = 100-Math.floor(100/x.price * (x.price - x.off))
    
      return(
          <div key={x.name} className="group max-w-175 aspcet-3/2 bg-gray-50 p-2.5 relative flex flex-col items-center border-[0.01rem] border-gray-300 text-foreground3 rounded-[10px]">
            <div className="group/image w-full aspect-1/1 relative overflow-hidden">
              <Link href={`products/${props.category}.${x.name}`} className="w-full h-full relative block focus:outline-none focus:border-none">
                <Image src={x.imageSource[0]} fill alt="000000000" className="object-cover transition-all duration-200 opacity-100 group-hover/image:opacity-0"></Image>
                <Image src={x.imageSource[1]} fill alt="000000000" className="object-cover opacity-0 transition-all duration-500 ease-in group-hover:scale-110 group-hover/image:opacity-100"></Image>
              </Link>
              {off ?<div className="absolute bg-red-500 right-3.75 top-3.75 w-14.75 h-7.25 flex items-center justify-center text-sm font-medium text-white px-2.5 rounded-[15px] bg-red-500 ">
                <span>-{off}%</span>
              </div> : undefined}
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
              {off ? <div className="absolute bottom-0 left-0 right-0 bg-[#23252E] group-hover:-bottom-10 transition-all duration-400 flex items-center justify-center h-9.25 leading-4.75 text-sm gap-7.5 font-bold text-[rgb(244,245,247)]">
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
              </div> : undefined}
            </div>
            <div className="px-3.25 pt-4 pb-6 flex flex-col items-center justify-between gap-3">
              <Link href={`products/${props.category}.${x.name}`} className="font-bold text-md hover:text-purple-400 transition-all duration-200 block text-center">{x.name}</Link>
              <div className="flex items-center justify-center gap-2.5 text-sm">
                {off ? [<span key={271346172034} className="line-through text-foreground3/55 font-semibold">${x.price}</span>,
                <span key={2173461273} className="text-red-500 font-semibold">${x.price - x.off}</span>] : <span className="text-foreground3/55 font-semibold">${x.price}</span>}
              </div>
              <div>
                <div className="flex items-center justify-center gap-3">
                  <button className="w-5 h-5 rounded-full hover:scale-110 transition-all duration-200 bg-blue-400 focus:border-1 focus:scale-150 transition-all duration-200" aria-label="blue"></button>
                  <button className="w-5 h-5 rounded-full hover:scale-110 transition-all duration-200 bg-gray-400 focus:border-1 focus:scale-150 transition-all duration-200" aria-label="silver"></button>
                </div>
              </div>
            </div>
          </div>
      )
    })
  

  return (
    <section className="max-w-screen overflow-hidden">
      <div className='py-16.25 bg-[rgb(252,242,242)]'>
        <h1 className="font-semibold text-[42px] font-readex-pro text-center">{props.category}</h1>
      </div>
      <div className='w-[92.5%] mx-auto pt-7.5 pb-17.5'>
        <div>
          <div className='h-11 mb-9.5'>
            <div className='flex items-center justify-between'>
              <div className='cursor-pointer border border-gray-300 :bg-gray-300:border-black rounded-[3px] py-2.5 pl-1.25 pr-3 leading-5.5' onClick={() => setNavbarShow()}>
                <div className='flex items-center'>
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-8.5 h-5.5 text-foreground3" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M472 168H40a24 24 0 0 1 0-48h432a24 24 0 0 1 0 48zm-80 112H120a24 24 0 0 1 0-48h272a24 24 0 0 1 0 48zm-96 112h-80a24 24 0 0 1 0-48h80a24 24 0 0 1 0 48z"></path>
                  </svg>
                  <span className="text-xs font-semibold">FILTER</span>
                </div>
              </div>
            <div  ref={navbarShowBG} className="overlay fixed inset-0 z-10 h-full w-full bg-black/40" style={{display: "none"}} onClick={() => setNavbarShow()}></div>
              <div ref={navbarShow} className='fixed z-20 bg-white top-0 left-0 w-auto h-screen transition-transform duration-300' style={{display: "none"}}>
                <div className='flex items-center justify-between h-13.5 px-5 py-4 bg-[rgb(242,242,242)]'>
                  <div className=' flex items-center cursor-pointer' onClick={() => setNavbarShow()}>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-8.5 h-5.5 text-foreground3" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M472 168H40a24 24 0 0 1 0-48h432a24 24 0 0 1 0 48zm-80 112H120a24 24 0 0 1 0-48h272a24 24 0 0 1 0 48zm-96 112h-80a24 24 0 0 1 0-48h80a24 24 0 0 1 0 48z"></path>
                    </svg>
                    <span className="text-xs font-semibold">FILTER</span>
                  </div>
                  <span className="z-3 flex text-3xl hover:text-primary cursor-pointer" onClick={() => setNavbarShow()}>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"></path>
                    </svg>
                  </span>
                </div>
                <div className="py-8 px-9 w-102.5 h-screen overflow-y-auto">
                  <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Price</AccordionTrigger>
                      <AccordionContent>
                        <div className="p-8 w-[100%]]">
                          <Range step={1} min={0} max={400} allowOverlap={false} values={values} onChange={(val) => handleChange(val)} 
                          renderTrack={({ props, children }) => (
                              <div key={values[1]} {...props} className="bg-gray-300 h-2 w-full rounded">{children}</div>
                          )}
                          renderThumb={({ props }) => {const { key, ...restProps } = props;
                              return ( 
                                  <div {...restProps} key={key} className="h-4 w-4 bg-blue-500 rounded-full" style={{ ...restProps.style, display: "flex", justifyContent: "center", alignItems: "center",}}>
                                  <div className="text-xs text-white"></div>
                                  </div>
                              );}}/>
                        </div>  
                        <div className="mt-4.25">
                          <div className="flex items-center gap-2.5 text-sm leading-5.5 font-normal">
                            <span>Price:</span>
                            <div className="w-17 h-10 py-2 px-2.5 flex items-center border gap-1.5 border-midWhite-border relative rounded-[5px]">
                              <span>$</span>
                              <input className="overflow-hidden w-full outline-0 text-center" placeholder="0" type="text" value={values[0]} onChange={(e) => {const newValue = e.target.value;setValues((prev) => {const updated = [...prev];updated[0] = newValue;return updated;});}}/>
                            </div>
                            <span>-</span>
                            <div className="w-17 h-10 py-2 px-2.5 flex items-center border gap-1.5 border-midWhite-border relative rounded-[5px]">
                              <span>$</span>
                              <input className="overflow-hidden w-full outline-0 text-center" value={values[1]} placeholder="400" type="text" onChange={(e) => {const newValue = e.target.value;setValues((prev) => {const updated = [...prev];updated[1] = newValue;return updated;});}}/>
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>
              <div className='flex items-center gap-2 text-black/40 child:cursor-pointer'>
                <button className="grid group px-1.25 group gap-1 cursor-pointer p-1 rounded-md" onClick={() => setGridShow(1)}>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                </button>
                <button className="grid grid-cols-2 group px-1.25 group gap-1 cursor-pointer p-1 rounded-md" onClick={() => setGridShow(2)}>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>                  
                </button>
                <button className="hidden md:grid grid-cols-3 group px-1.25 group gap-1 cursor-pointer p-1 rounded-md" onClick={() => setGridShow(3)}>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div> 
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>                  
                </button>
                <button className="hidden md:grid grid-cols-4 group px-1.25 group gap-1 cursor-pointer p-1 rounded-md" onClick={() => setGridShow(4)}>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>                   
                </button>
                <button className="hidden xl:grid grid-cols-5 group px-1.25 group gap-1 cursor-pointer p-1 rounded-md" onClick={() => setGridShow(5)}>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>                    
                </button>
                <button className="hidden xl:grid grid-cols-6 group px-1.25 group gap-1 cursor-pointer p-1 rounded-md" onClick={() => setGridShow(6)}>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div> 
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>
                  <div className="h-[0.3rem] w-[0.3rem] bg-black rounded-full"></div>                   
                </button>
              </div>
              <div className="w-52">
                <select onChange={() => desiding()} ref={input} className="w-full p-2 border border-gray-300 rounded-md flex justify-between cursor-pointer italic focus:border-blue-400">
                  <option value={"Sort By"} className="w-full cursor-pointer hover:bg-gray-300">
                    Sort By
                  </option>
                  <option value={"Featured"} className="w-full cursor-pointer hover:bg-gray-300">
                    Featured
                  </option>
                  <option value={"Best selling"} className="w-full cursor-pointer hover:bg-gray-300">
                    Best selling
                  </option>
                  <option value={"Alphabetically, A-Z"} className="w-full cursor-pointer hover:bg-gray-300">
                    Alphabetically, A-Z
                  </option>
                  <option value={"Alphabetically, Z-A"} className="w-full cursor-pointer hover:bg-gray-300">
                    Alphabetically, Z-A
                  </option>
                  <option value={"Price, low to high"} className="w-full cursor-pointer hover:bg-gray-300">
                    Price, low to high
                  </option>
                  <option value={"Price, high to low"} className="w-full cursor-pointer hover:bg-gray-300">
                    Price, high to low
                  </option>
                  <option value={"Date, old to new"} className="w-full cursor-pointer hover:bg-gray-300">
                    Date, old to new
                  </option>
                  <option value={"Date, new to old"} className="w-full cursor-pointer hover:bg-gray-300">
                    Date, new to old
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div ref={Grid} className="hidden xl:grid" style={{gridTemplateColumns: `repeat(4, 1fr)`,gap: '4px'}}>
          {serverData.length ? items : <div>loading...</div>} 
        </div>
        <div ref={GridSM} className="grid md:hidden" style={{gridTemplateColumns: `repeat(2, 1fr)`,gap: '4px'}}>
          {serverData.length ? items : <div>loading...</div>} 
        </div>
        <div ref={GridMD} className="hidden md:grid xl:hidden" style={{gridTemplateColumns: `repeat(3, 1fr)`,gap: '4px'}}>
          {serverData.length ? items : <div>loading...</div>} 
        </div>
      </div>
    </section>
  )
}


