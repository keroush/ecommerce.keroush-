
import Hero from "./components/mainPageUI/Hero"
import Marque from "./components/mainPageUI/Marque"
import FreeShiping from "./components/mainPageUI/FreeShiping"
import CategorySection from "./components/mainPageUI/CategorySection"
import HotDeals from "./components/mainPageUI/HotDeals"
import PopularProducts from "./components/mainPageUI/PopularProducts"
import BigPicture from "./components/mainPageUI/BigPicture"
import RecommendedProducts from "./components/mainPageUI/RecommendedProducts"
import Companys from "./components/mainPageUI/Companys"
import CustomersReviews from "./components/mainPageUI/CustomersReviews"
import Map from "./components/mainPageUI/Map"
import { hotDeals } from "./data/data"



export default function Home() {

  const hotDealsData = hotDeals()
  const PopularProductsData = hotDealsData.slice(4,)

  return (


    <div className="min-h-screen max-w-screen text-sm overflow-hidden">
      <Hero />
      <Marque />
      <FreeShiping />
      <CategorySection />
      <HotDeals data={hotDealsData}/>
      <PopularProducts data={PopularProductsData}/>
      <BigPicture />
      <RecommendedProducts data={hotDealsData}/>
      <Companys />
      <CustomersReviews />
      <Map />
    </div>
  );
}
