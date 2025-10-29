import Image from "next/image"

const PartEight = () => {
  return (
    <div className="relative">
        <Image src={"/images/lookbook.png"} width={1400} height={642} alt="background" className="w-full h-full" decoding="async"></Image>
        <div className="group absolute top-[28%] left-[23%] bottom-auto right-auto flex flex-col gap-2 justify-center items-center">
          <div className="absolute top-[-300%] left-[-200%] w-35 bottom-auto right-auto opacity-0 invisible group-hover:opacity-[100%] translate-y-[7px] group-hover:translate-y-0 transition-all duration-300 group-hover:visible bg-white p-3 rounded-md grid grid-cols-2 gap-4">
            <Image src={"/images/popular.png"} height={50} width={50} alt="s"/>
            <div>
              <h6>monitor</h6>
              <h4>$200</h4>
            </div>
          </div>
          <span className="absolute h-6.5 w-6.5 rounded-full bg-white flex items-center justify-center cursor-pointer">
            <span className="h-2 w-2 bg-black rounded-full"></span>
          </span>
          <span className="animate-ripple h-6.5 w-6.5 rounded-full bg-white flex items-center justify-center cursor-pointer"></span>
        </div>
        <div className="group absolute top-[73%] left-[45%] bottom-auto right-auto flex flex-col gap-2 justify-center items-center">
          <div className="absolute top-[-300%] left-[-200%] w-35 bottom-auto right-auto opacity-0 invisible group-hover:opacity-[100%] group-hover:visible translate-y-[7px] group-hover:translate-y-0 transition-all duration-300 bg-white p-3 rounded-md grid grid-cols-2 gap-4">
            <Image src={"/images/popular.png"} height={50} width={50} alt="s"/>
            <div>
              <h6>monitor</h6>
              <h4>$200</h4>
            </div>
          </div>
          <span className="absolute h-6.5 w-6.5 rounded-full bg-white flex items-center justify-center cursor-pointer">
            <span className="h-2 w-2 bg-black rounded-full"></span>
          </span>
          <span className="animate-ripple h-6.5 w-6.5 rounded-full bg-white flex items-center justify-center cursor-pointer"></span>
        </div>
        <div className="group absolute top-[27%] left-[73%] bottom-auto right-auto flex flex-col gap-2 justify-center items-center">
          <div className="absolute top-[-300%] left-[-200%] w-35 bottom-auto right-auto opacity-0 invisible group-hover:opacity-[100%] group-hover:visible translate-y-[7px] group-hover:translate-y-0 transition-all duration-300 bg-white p-3 rounded-md grid grid-cols-2 gap-4">
            <Image src={"/images/popular.png"} height={50} width={50} alt="s"/>
            <div>
              <h6>monitor</h6>
              <h4>$200</h4>
            </div>
          </div>
          <span className="absolute h-6.5 w-6.5 rounded-full bg-white flex items-center justify-center cursor-pointer">
            <span className="h-2 w-2 bg-black rounded-full"></span>
          </span>
          <span className="animate-ripple h-6.5 w-6.5 rounded-full bg-white flex items-center justify-center cursor-pointer"></span>
        </div>
    </div>
  )
}

export default PartEight