'use client'
import Link from "next/link";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import Script from 'next/script'


const PartTweleveLeafted = () => {
  return (
    <section>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossOrigin=""/>
      <Script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossOrigin=""></Script>
        <div className="pt-13.5 md:pt-18.25 relative flex items-center justify-center md:justify-end flex-wrap md:flex-nowrap">
          *<MapContainer className="w-full h-75 md:h-112.5 xl:h-150" center={[51.505, -0.09]} zoom={13} scrollWheelZoom={false}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
            <Marker position={[51.505, -0.09]}>
              <Popup>
                eccommers. <br /> open 24/7.
              </Popup>
            </Marker>
          </MapContainer>
          <div className="flex md:absolute text-center md:text-left md:w-95 lg:w-115 md:h-75.5 lg:h-87.75 p-5 xl:pt-10 xl:px-10 xl:pb-12 z-[400] bg-white md:mr-14 rounded-[20px] flex-col justify-center gap-5.5">
            <h3 className="text-foreground3 font-semibold text-[28px] font-readex-pro">Ecomus Store</h3>
            <div className="text-[rgb(108,110,118)] font-normal text-sm"><p>301 Front St W Toronto, Canadasupport@ecomus.com(08) 8942 1299</p></div>
            <div className="text-[rgb(108,110,118)] font-normal text-sm"><p>Mon - Fri, 8:30am - 10:30pm Saturday, 8:30am - 10:30pm Sunday Closed</p></div>
            <div>
              <Link href="#" className="text-sm pb-1 hover:text-purple-400 border-b text-foreground3  border-b-foreground3 hover:text-purple-400 font-semibold inline-flex items-center mt-2">
                <span>Get Directions</span>&nbsp;
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-md" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path fill="none" d="M0 0h24v24H0z"></path><path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
    </section>
  )
}

export default PartTweleveLeafted