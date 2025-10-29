import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";



const PartTwoMarque = () => {
  return (
    <Marquee repeat={10} pauseOnHover className="[--duration:3s] h-17 md:h19 bg-purple-600 gap-5">
            <figure className="flex items-center">
                <Image src={"/images/star.svg"} alt="star" width={30} height={30}/>
                <p className="ml-5">Free express shipping worldwide</p>
            </figure>
    </Marquee>
  )
}

export default PartTwoMarque
