import Image from "next/image";
import Link from "next/link";

const socialLogo = [
  {name:"",link:"#",svgViewBox:"0 0 320 512",path:"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"},
  {name:"",link:"#",svgViewBox:"0 0 512 512",path:"M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"},
  {name:"",link:"#",svgViewBox:"0 0 448 512",path:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},
  {name:"",link:"#",svgViewBox:"0 0 448 512",path:"M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"},
  {name:"",link:"#",svgViewBox:"0 0 16 16",path:"M8 1.069c-3.828 0-6.931 3.103-6.931 6.931 0 2.938 1.828 5.444 4.406 6.453-0.059-0.547-0.116-1.391 0.025-1.988 0.125-0.541 0.813-3.444 0.813-3.444s-0.206-0.416-0.206-1.028c0-0.963 0.559-1.684 1.253-1.684 0.591 0 0.878 0.444 0.878 0.975 0 0.594-0.378 1.484-0.575 2.306-0.166 0.691 0.344 1.253 1.025 1.253 1.231 0 2.178-1.3 2.178-3.175 0-1.659-1.194-2.819-2.894-2.819-1.972 0-3.128 1.478-3.128 3.009 0 0.597 0.228 1.234 0.516 1.581 0.056 0.069 0.066 0.128 0.047 0.2-0.053 0.219-0.169 0.691-0.194 0.787-0.031 0.128-0.1 0.153-0.231 0.094-0.866-0.403-1.406-1.669-1.406-2.684 0-2.188 1.587-4.194 4.578-4.194 2.403 0 4.272 1.712 4.272 4.003 0 2.388-1.506 4.313-3.597 4.313-0.703 0-1.362-0.366-1.588-0.797 0 0-0.347 1.322-0.431 1.647-0.156 0.603-0.578 1.356-0.862 1.816 0.65 0.2 1.337 0.309 2.053 0.309 3.828 0 6.931-3.103 6.931-6.931 0-3.831-3.103-6.934-6.931-6.934z"},
]

const paymentMethodsLogo = [
  {name:"visa",source:"/images/visa.png"},
  {name:"visa",source:"/images/visa.png"},
  {name:"visa",source:"/images/visa.png"},
  {name:"visa",source:"/images/visa.png"}
]

const help = [
  {name:"Privacy Policy",link:"#"},
  {name:"Returns + Exchanges",link:"#"},
  {name:"Shipping & Delivery",link:"#"},
  {name:"Terms & Conditions",link:"#"},
  {name:"FAQ’s",link:"#"},
  {name:"Compare",link:"#"},
  {name:"My Wishlist",link:"#"},
]

const aboutUs = [
  {name:"Our Story",link:"#"},
  {name:"Visit Our Store",link:"#"},
  {name:"Contact Us",link:"#"},
  {name:"Account",link:"#"},
]

const Footer = () => {
  return (
    <footer className="max-w-screen h-auto min-h-[460px] bg-black pt-7.5 pb-5.75 text-[rgb(161,161,161)] text-sm leading-5.5">
        <div className="w-[92.5%] mx-auto">
          <div className="pt-10 pb-12.5 child:mb-7 child:xl:mb-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2  xl:grid-cols-4 border-b border-b-line-border">
            <div>
              <Link href={"#"}>
                <Image src="/images/logo_white.svg" alt="logo" width={130} height={32}/>
              </Link>
              <div className="child:mb-1.25 font-normal pb-3.75">
                <p>Address: 1234 Fashion Street, Suite 567,</p>
                <p>New York, NY</p>
                <p>Email: 
                  <span className="font-bold">info@fashionshop.com</span>
                </p>
                <p>Phone: 
                  <span className="font-bold">(212)555-1234</span>
                </p>
              </div>
              <Link href="#" className="text-sm hover:text-purple-400 border-b hover:border-b-purple-600 font-semibold inline-flex items-center mb-7">
                <span>Get Directions</span>&nbsp;
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-md" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"></path>
                </svg>
              </Link>
              <div>
                <ul className="flex child:w-8.5 child:h-8.5 items-center child:flex child:items-center child:justify-center child:border child:rounded-full gap-2.5">
                  {socialLogo.map(x => {return(
                    <li key={x.path}>
                      <Link href={x.link}>
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox={x.svgViewBox} className="w-3.5 h-3.5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path d={x.path}></path>
                        </svg>
                      </Link>
                    </li>
                  )})}
                </ul>
              </div>
            </div>
            <div>
              <h6 className="mb-7.5 text-lg font-medium text-white">Help</h6>
              <ul className="child:mb-2.5 text-sm">
                {help.map(x => {return(
                  <li key={x.name}>
                    <a href={x.link}className="hover:text-purple-400">{x.name}</a>
                  </li>
                )})}
              </ul>
            </div>
            <div>
              <h6 className="mb-7.5 text-lg font-medium text-white">About us</h6>
              <ul className="child:mb-2.5 text-sm">
                {aboutUs.map(x => {return(
                  <li key={x.name}>
                    <a href={x.link} className="hover:text-purple-400">{x.name}</a>
                  </li>
                )})}
              </ul>
            </div>
            <div>
              <h6 className="mb-7.5 text-lg font-medium text-white">Sign Up for Email</h6>
              <p className="mb-6.75">Sign up to get first dibs on new arrivals, sales, exclusive content, events and more!</p>
              <div className="w-full h-13.5 bg-[rgb(44,44,44)] flex items-center justify-center py-1.5 px-1.75">
                <form className="h-full">
                  <div className="flex items-center justify-between h-full">
                    <input type="email" placeholder="Enter email address" className="flex px-2.5 py-1.5 mr-2.25 outline-0"/>
                    <button type="submit" className="cursor-pointer h-full bg-black flex items-center gap-2 px-4.5 text-white font-semibold">
                      Subscribe
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path fill="none" d="M0 0h24v24H0z"></path>
                        <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"></path>
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
              <div className="flex items-center mt-10 gap-7">
                <button className="flex gap-1.5 items-center">
                  USD
                  <span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path>
                      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </span>
                </button>
                <button className="flex gap-1.5 items-center">
                  English
                  <span>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path fill="none" d="M0 0h24v24H0V0z"></path><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col-reverse sm:flex-row gap-y-7 items-center justify-center sm:justify-between mt-5.75">
            <span className="font-normal text-[#545454]">© 2025 Ecomus. All rights reserved.</span>
            <div className="flex items-center gap-2.5">
                {paymentMethodsLogo.map((x,index) => {return(
                  <Image key={index} src={x.source} alt={x.name} width={50} height={40} decoding="async" className="rounded-md"/>
                )})}
            </div>
          </div>
        </div>
    </footer>
  )
}

export default Footer