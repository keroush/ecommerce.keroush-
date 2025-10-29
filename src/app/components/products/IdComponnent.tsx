'use client'
import Image from 'next/image'
import React, { useRef } from 'react'
import { gaming,hotDeals,tablet,galexy,laptop,controllers,headphone } from '@/app/data/data'

export default function IdComponnent(props){

    const productData = props.id.split(".",2)
    const productName = productData[1].split("%20")

    const functionName = productData[0]
    const functions = { gaming,hotDeals,tablet,galexy,laptop,controllers,headphone }

    const a = functions[functionName]()

    const b = `${productName[0]} ${productName[1]} ${productName[2]}`

    console.log(a,b)

    const pictures = ["/images/popular.png","/images/best-seller.png","/images/popular.png","/images/best-seller.png"]

    const Bigpicture = useRef<HTMLDivElement>(null)
    const PopOpNavbar = useRef<HTMLDivElement>(null)
    const addBuyNumber = useRef<HTMLInputElement>(null)
    const addBuyNumberPop = useRef<HTMLInputElement>(null)
    const mainImage = useRef<HTMLImageElement>(null)
    const zoomPicShow = useRef<HTMLDivElement>(null)
    const ZoomedImage = useRef<HTMLImageElement>(null)
    const Polici = useRef<HTMLDivElement>(null)
    const additional = useRef<HTMLDivElement>(null)
    const zoomPicShowBG = useRef<HTMLDivElement>(null)

    function showZoomedPic(){
        if(zoomPicShow.current && zoomPicShowBG.current){
           zoomPicShow.current.style.display = zoomPicShow.current.style.display === "none" ? "block" : "none"
           zoomPicShowBG.current.style.display = zoomPicShowBG.current.style.display === "none" ? "block" : "none"
        }
    }

    function setPolici(){
        additional.current.style.display = "none"
        Polici.current.style.display = Polici.current?.style.display === "none" ? "block" : "block" 
    }

    function setAdditional(){
        Polici.current.style.display = "none"
        additional.current.style.display = Polici.current?.style.display === "none" ? "block" : "block" 
    }

    function addBuyNumberFunction(x){

        if(addBuyNumber.current && addBuyNumberPop.current){
            const Gvalue = addBuyNumber.current?.value
        
            if(x == 0){
                if(Gvalue >= 1){
                    addBuyNumber.current.value = --addBuyNumber.current.value
                    addBuyNumberPop.current.value = --addBuyNumberPop.current.value
                }
            }else{
                addBuyNumber.current.value = ++addBuyNumber.current.value
                addBuyNumberPop.current.value = ++addBuyNumberPop.current.value
            }
        }
    }

     function changePictures(x){
        if(mainImage.current && ZoomedImage.current){
            mainImage.current.src = x
            ZoomedImage.current.src = x
        }
    }

    window.addEventListener('scroll', function () {
        const scrollTop = window.scrollY;

        if (scrollTop >= 800) {
            if(PopOpNavbar.current){
                PopOpNavbar.current.style.display = 'block';
            }
        } else {
            if(PopOpNavbar.current){
                PopOpNavbar.current.style.display = 'none';
            }
        }
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {

        const container = e.currentTarget;
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const image = mainImage.current;
        const zoomImage = zoomPicShow.current;

        if (zoomImage && zoomPicShowBG.current) {
            zoomImage.style.backgroundImage = `url(${image.src})`;
            zoomImage.style.backgroundSize = '200%'; // Zoom level
            zoomImage.style.backgroundPosition = `${-x -150+ zoomImage.offsetWidth / 2}px ${-y + -70 + zoomImage.offsetHeight / 2}px`;;
            zoomImage.style.display = 'block'
            zoomPicShowBG.current.style.display = 'block'
        }
    };

    function showBigPic(){
        if(Bigpicture.current){
            Bigpicture.current.style.display = Bigpicture.current.style.display === 'none' ? 'block' : 'none';
        }
    }

    function changePicture(x){
        if(mainImage.current && ZoomedImage.current){
            mainImage.current.src = pictures[x]
            ZoomedImage.current.src = pictures[x]
        }
    }



  return (
    <div className='w-[92.5%] mx-auto'>
        <div>
            <ul className="py-7.5 flex items-center text-sm leading-5.5 font-normal gap-1.5">
                <li className="hover:text-purple-400">
                    <a href="#">Home</a>
                </li>
                <li className="mx-1">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path fill="none" d="M0 0h24v24H0V0z"></path>
                        <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"></path>
                    </svg>
                </li>
                <li className="text-[rgb(84,84,84)]">
                    <a href="#">{b}</a>
                </li>
            </ul>
        </div>
        <div className='hidden xl:block'>
            <div ref={zoomPicShowBG} className="fixed left-[50%] top-[15%] bg-black z-800 h-100 w-100" style={{display: "none"}}></div>
            <div ref={zoomPicShow} className="fixed left-[50%] top-[15%] bg-no-repeat z-900 h-100 w-100" style={{display: "none"}}></div>
        </div>
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7.5 child:h-auto child:md:h-249 child:xl:h-194.5 pb-25">
                <div className='relative'>
                    <div className='relative md:sticky top-7.5'>
                        <div className='relative w-full h-full max-w-6xl mx-auto flex gap-2.5'>
                            <div className='hidden xl:flex flex-col gap-3 '>
                                <Image src={pictures[0]} width={74} height={84} alt='products/items0' onClick={() => changePicture(0)}/>
                                <Image src={pictures[1]} width={74} height={84} alt='products/items1' onClick={() => changePicture(1)}/>
                                <Image src={pictures[2]} width={74} height={84} alt='products/items2' onClick={() => changePicture(2)}/>
                                <Image src={pictures[3]} width={74} height={84} alt='products/items3' onClick={() => changePicture(3)}/>
                            </div>
                            <div className='relative group z-8 w-full h-full'>
                                <div className='flex items-start justify-end flex-col gap-4 xl:gap-0'>
                                    <div className='relative w-full max-w-129 h-full max-h-160 overflow-hidden cursor-zoom-in'>
                                        <div className='relative w-full aspect-square max-w-full max-h-[80vw] sm:max-h-[500px]'>
                                            <img ref={mainImage} src={pictures[0]} alt='products/items' onClick={() => showBigPic()} onMouseLeave={() => showZoomedPic()} onMouseMove={handleMouseMove}/> 
                                        </div>
                                        <div className='flex xl:hidden gap-3 overflow-x-auto h-full'>
                                            <Image src={pictures[0]} width={74} height={84} alt='products/items0' onClick={() => changePicture(0)}/>
                                            <Image src={pictures[1]} width={74} height={84} alt='products/items1' onClick={() => changePicture(1)}/>
                                            <Image src={pictures[2]} width={74} height={84} alt='products/items2' onClick={() => changePicture(2)}/>
                                            <Image src={pictures[3]} width={74} height={84} alt='products/items3' onClick={() => changePicture(3)}/>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div ref={Bigpicture} className="fixed inset-0 bg-black flex flex-col items-center justify-center z-950" style={{display: "none"}}>
                                <button className="absolute top-4 right-4 p-2 text-white bg-gray-800 rounded-full z-960 cursor-pointer" onClick={() => showBigPic()}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x" aria-hidden="true">
                                        <path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
                                    </svg>
                                    </button>
                                    <div className="relative h-auto max-h-[90vh] w-full flex justify-center items-center">
                                        <button className="absolute left-5 top-1/2 transform -translate-y-1/2 text-white z-970 cursor-pointer" onClick={ZoomedImage.current?.src == "/images/best-seller.png" ? () => changePictures("/images/popular.png") : () => changePictures("/images/best-seller.png")}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left" aria-hidden="true">
                                                <path d="m15 18-6-6 6-6"></path>
                                            </svg>
                                        </button>
                                    <div className="flex justify-center max-w-[90vw] w-full mx-auto rounded-xl object-contain">
                                        <div className="relative w-full max-w-[60vw] h-[90vw] max-h-[90vh] aspect-square">
                                            <img ref={ZoomedImage} src={pictures[0]} alt='products/items' className='absolute'/>
                                        </div>
                                    </div>
                                    <button className="absolute right-5 top-1/2 transform -translate-y-1/2 text-white z-970 cursor-pointer" onClick={ZoomedImage.current?.src == "/images/popular.png" ? () => changePictures("/images/best-seller.png") : () => changePictures("/images/popular.png")} value={0}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right" aria-hidden="true">
                                            <path d="m9 18 6-6-6-6"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='mt-5 md:mt-0 md:pl-6.25'>
                    <div>
                        <h1 className="text-[28px] font-normal mb-5 leading-8.25 font-readex-pro mt-10">{b}</h1>
                        <div className="flex items-center gap-2.5 mb-7.5">
                            <span className="text-orangePrimary text-[28px] font-normal leading-7">$120.00</span>
                            <span className="text-xl line-through leading-5 font-normal text-black/55">$184.00</span>
                            <span className="bg-red-500 font-bold text-xs min-w-19.5 leading-7 rounded-[15px] text-white text-center">9% OFF</span>
                        </div>
                        <div className='flex items-start flex-col justify-start flex-wrap mb-7.5'>
                            <div className="mb-2.5 text-sm font-normal">
                                Color: 
                                <span className="font-semibold">black</span>
                            </div>
                            <div className='flex gap-1 -z-1'>
                                <button className="w-5 h-5 rounded-full hover:scale-110 transition-all duration-200 bg-blue-400 focus:border-1 focus:scale-150 transition-all duration-200" aria-label="blue"></button>
                                <button className="w-5 h-5 rounded-full hover:scale-110 transition-all duration-200 bg-gray-400 focus:border-1 focus:scale-150 transition-all duration-200" aria-label="silver"></button>
                            </div>
                            <div className="mb-7.5">
                                <span className="mb-1.25 font-semibold text-sm leading-5.5">Quantity</span>
                                <div className="w-31.75 h-11.5 flex items-center justify-center bg-[rgb(242,242,242)]">
                                    <div className="flex items-center">
                                        <button className="w-9.5 flex items-center justify-start pl-2 cursor-pointer hover:text-purple-400" onClick={() => addBuyNumberFunction(0)}>
                                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
                                            </svg>
                                        </button>
                                        <input ref={addBuyNumber} className='w-11.5 text-center outline-0' value={0}></input>
                                        <button className="w-9.5 flex items-center justify-end pr-2 cursor-pointer hover:text-purple-400" onClick={() => addBuyNumberFunction(1)}>
                                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8Z"></path>
                                                <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8Z"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className='mb-7.5 w-full'>
                                <div className="flex items-center gap-0.75 w-full">
                                    <button className="h-11.5 flex-1 bg-black text-white text-md font-semibold w-full">Add to cart - $200.00</button>
                                    <button className="w-12.5 h-12.25 hover:border-black border border-gray-300 leading-12.25 flex items-center justify-center" aria-label="Add to wishlist">
                                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-4.5 h-4.5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8l0-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5l0 3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20-.1-.1s0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5l0 3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2l0-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path>
                                        </svg>
                                    </button>
                                    <button className="w-12.5 h-12.25 hover:border-black border border-gray-300 leading-12.25 flex items-center justify-center" aria-label="Add to Compare">
                                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-5.25 h-5.25" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M222.2 188.1L97.8 64 64 97.8l124.1 124.1 34.1-33.8zM316 64l49 49L64 414.2 97.8 448 399 147l49 49V64H316zm7.9 225.8l-33.8 33.8 75.1 75.1L316 448h132V316l-49 49-75.1-75.2z"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div className='bg-[#ffc439] h-11 flex items-center mt-0.75'>
                                    <button className='w-full h-5 flex items-center justify-center gap-1'>
                                        <span className="text-md font-medium text-[#2C2E2F]">Pay with</span>
                                        <Image src={"/images/PayPal.svg"} alt='paypal' width={101} height={32}/>
                                    </button>
                                </div>
                                <span className="text-center w-full text-sm font-normal leading-5.5 block text-base-text mt-2.5">
                                    <a href="#" className="border-b">More payment options</a>
                                </span>
                            </div>
                            <div className="mb-7.5">
                                <ul className="flex items-center child:mr-5 child:text-sm font-semibold leading-5.5 child:hover:text-purple-400">
                                    <li className='mr-3'>
                                        <a href="#" className="flex items-center">
                                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="mr-2 w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 448c-110.532 0-200-89.431-200-200 0-110.495 89.472-200 200-200 110.491 0 200 89.471 200 200 0 110.53-89.431 200-200 200zm107.244-255.2c0 67.052-72.421 68.084-72.421 92.863V300c0 6.627-5.373 12-12 12h-45.647c-6.627 0-12-5.373-12-12v-8.659c0-35.745 27.1-50.034 47.579-61.516 17.561-9.845 28.324-16.541 28.324-29.579 0-17.246-21.999-28.693-39.784-28.693-23.189 0-33.894 10.977-48.942 29.969-4.057 5.12-11.46 6.071-16.666 2.124l-27.824-21.098c-5.107-3.872-6.251-11.066-2.644-16.363C184.846 131.491 214.94 112 261.794 112c49.071 0 101.45 38.304 101.45 88.8zM298 368c0 23.159-18.841 42-42 42s-42-18.841-42-42 18.841-42 42-42 42 18.841 42 42z"></path>
                                            </svg>
                                            Ask a question 
                                        </a>
                                    </li>
                                    <li className='mr-3'>
                                        <a href="#" className="flex items-center">
                                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="mr-2 w-6 h-6" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                <path fill="none" strokeWidth="2" d="M3,18 L1,18 L1,3 L14,3 L14,17 M14,18 L9,18 M6,21 C7.65685425,21 9,19.6568542 9,18 C9,16.3431458 7.65685425,15 6,15 C4.34314575,15 3,16.3431458 3,18 C3,19.6568542 4.34314575,21 6,21 Z M17,21 C18.6568542,21 20,19.6568542 20,18 C20,16.3431458 18.6568542,15 17,15 C15.3431458,15 14,16.3431458 14,18 C14,19.6568542 15.3431458,21 17,21 Z M14,8 L19,8 L23,13 L23,18 L20,18"></path>
                                            </svg>
                                            Delivery &amp; Return
                                        </a>
                                    </li>
                                    <li> 
                                        <a href="#" className="flex items-center">
                                            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="mr-2 w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="18" cy="5" r="3"></circle>
                                                <circle cx="6" cy="12" r="3"></circle>
                                                <circle cx="18" cy="19" r="3"></circle>
                                                <line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line>
                                                <line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line>
                                            </svg>
                                            Share
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-7.5">
                                <div className="py-7.5 px-7 h-41.5 xl:h-47.5 border border-gray-300 flex flex-col items-center justify-start">
                                    <Image src={"/images/ship.svg"} alt='ship' height={30} width={30}/>
                                    <p className="text-sm text-center font-normal leading-5.5">
                                        Estimate delivery times:
                                        <strong> 12-26 days </strong>
                                        (International),
                                        <strong> 3-6 days </strong>
                                         (United States).
                                    </p>
                                </div>
                                <div className="py-7.5 px-7 h-41.5 xl:h-47.5 border border-gray-300 flex flex-col items-center justify-start">
                                    <Image src={"/images/boxReturn.svg"} alt='boxReturn' height={30} width={30}/>
                                    <p className="text-sm text-center font-normal leading-5.5">
                                        Return within 
                                        <strong> 30 days </strong>
                                         of purchase. Duties &amp; taxes are non-refundable.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col xl:flex-row h-full items-start xl:items-center gap-2.5 xl:gap-0">
                                <div className="flex items-center gap-2.5 w-full xl:max-w-35 xl:mr-6">
                                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="w-5.25 xl:w-8 h-5.25 xl:h-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M16.53 9.78a.75.75 0 0 0-1.06-1.06L11 13.19l-1.97-1.97a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l5-5Z"></path>
                                        <path d="m12.54.637 8.25 2.675A1.75 1.75 0 0 1 22 4.976V10c0 6.19-3.771 10.704-9.401 12.83a1.704 1.704 0 0 1-1.198 0C5.77 20.705 2 16.19 2 10V4.976c0-.758.489-1.43 1.21-1.664L11.46.637a1.748 1.748 0 0 1 1.08 0Zm-.617 1.426-8.25 2.676a.249.249 0 0 0-.173.237V10c0 5.46 3.28 9.483 8.43 11.426a.199.199 0 0 0 .14 0C17.22 19.483 20.5 15.461 20.5 10V4.976a.25.25 0 0 0-.173-.237l-8.25-2.676a.253.253 0 0 0-.154 0Z"></path>
                                    </svg>
                                    <span className="text-sm font-semibold">Guarantee Safe Checkout</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Image src={"/images/visa.png"} alt="visa" width={38} height={20} decoding="async" className="rounded-md"/>
                                    <Image src={"/images/visa.png"} alt="visa" width={38} height={20} decoding="async" className="rounded-md"/>
                                    <Image src={"/images/visa.png"} alt="visa" width={38} height={20} decoding="async" className="rounded-md"/>
                                    <Image src={"/images/visa.png"} alt="visa" width={38} height={20} decoding="async" className="rounded-md"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border border-gray-300 mb-20">
                <div className="border-b border-b-gray-300 mx-9.5 flex items-center gap-12.5">
                    <button className="py-4.5 font-semibold hover:text-purple-400 text-lg leading-7.5 relative" onClick={() => setAdditional()}>
                        Additional Information
                    </button>
                    <button className="py-4.5 font-semibold hover:text-purple-400 text-lg leading-7.5 relative" onClick={() => setPolici()}>
                        Return Policies
                    </button>
                </div>
                <div ref={additional} className='p-8.75 relative h-full min-h-[100px]' style={{display:"block"}}>
                    <div className='transition-all duration-300 ease-out transform animate-fade-in'>
                        <table className='w-full text-left text-base-text text-sm border border-gray-300'>
                            <tbody>
                                <tr className="child:p-2.5">
                                    <th className="font-bold border-r border-gray-300 p-4">Color</th>
                                    <td className="font-normal p-4">Red, Black</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div ref={Polici} className="ease-in duration-300 p-8.75 relative h-full min-h-[100px]" style={{display:"none"}}>
                    <div className="transition-all duration-300 ease-out transform animate-fade-in">
                        <h4 className="mb-6.5 text-[22px] leading-7 font-normal">The Company Private Limited Policy</h4>
                        <div className="text-base-text child:mb-6 child:leading-6 text-sm">
                            <p>The Company Private Limited and each of their respective subsidiary, parent and affiliated companies is deemed to operate this Website (“we” or “us”) recognizes that you care how information about you is used and shared. We have created this Privacy Policy to inform you what information we collect on the Website, how we use your information and the choices you have about the way your information is collected and used. Please read this Privacy Policy carefully. Your use of the Website indicates that you have read and accepted our privacy practices, as outlined in this Privacy Policy.</p>
                            <p>Please be advised that the practices described in this Privacy Policy apply to information gathered by us or our subsidiaries, affiliates or agents: (i) through this Website, (ii) where applicable, through our Customer Service Department in connection with this Website, (iii) through information provided to us in our free standing retail stores, and (iv) through information provided to us in conjunction with marketing promotions and sweepstakes.</p>
                            <p>We are not responsible for the content or privacy practices on any websites.</p><p>We reserve the right, in our sole discretion, to modify, update, add to, discontinue, remove or otherwise change any portion of this Privacy Policy, in whole or in part, at any time. When we amend this Privacy Policy, we will revise the “last updated” date located at the top of this Privacy Policy.</p>
                            <p>If you provide information to us or access or use the Website in any way after this Privacy Policy has been changed, you will be deemed to have unconditionally consented and agreed to such changes. The most current version of this Privacy Policy will be available on the Website and will supersede all previous versions of this Privacy Policy.</p>
                            <p>If you have any questions regarding this Privacy Policy, you should contact our Customer Service Department by email at marketing@company.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <div ref={PopOpNavbar} className="fixed left-0 right-0 bottom-0 h-25 flex items-center px-12.5 bg-white shadow-[0_-1px_4px_rgba(0,0,0,0.1)] z-600 animate-fade-in" style={{display: "none"}}>
                <div className="flex items-center justify-center md:justify-between w-full h-full">
                    <div className="hidden md:flex items-center gap-3.75">
                        <Image src={"/images/popular.png"} width={74} height={84} alt='products/items'/>
                        <h3 className="text-lg font-semibold">HyperX SoloCast</h3>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <div className="w-31.75 h-11.5 flex items-center justify-center bg-[rgb(242,242,242)]">
                            <div className="flex items-center">
                                <button className="w-9.5 flex items-center justify-start pl-2 cursor-pointer hover:text-purple-500" onClick={() => addBuyNumberFunction(0)}>
                                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
                                    </svg>
                                </button>
                                <input ref={addBuyNumberPop} className='w-11.5 text-center outline-0' value={0}></input>
                                <button className="w-9.5 flex items-center justify-end pr-2 cursor-pointer hover:text-purple-500" onClick={() => addBuyNumberFunction(1)}>
                                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8Z"></path>
                                        <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8Z"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <button className="w-47.5 h-11.5 px-7.5 text-sm bg-black text-white rounded-[3px] cursor-pointer">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
