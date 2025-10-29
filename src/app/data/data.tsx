import { faker } from '@faker-js/faker';
//faker.commerce.price({ min: 100, max: 200, dec: 0 })
//faker.commerce.product() // 'Salad'
//faker.commerce.productName() // 'Handmade Silk Chicken'

  
const itemsCount = [1,2,3,4,5,6,7,8]
const images = ["https://images.unsplash.com/photo-1755770355297-1526e33a3c82?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D","https://media.istockphoto.com/id/1440223932/photo/winter-book-candle-home-decor-sheepskin-seasonal-conceptual-reading-interior-room-indoors.webp?a=1&s=612x612&w=0&k=20&c=FyEX9XQnpURJovh8ObMly30VFmHLZrnqfpxOu6cqoxk=","https://media.istockphoto.com/id/1184783874/photo/hygge-and-cozy-home-concept-books-cup-of-coffee-or-hot-chocolate-and-candles-seasonal-autumn.webp?a=1&s=612x612&w=0&k=20&c=6lfJGz6RGjjuXnbAOdEypnmfvBZfOXDjIEUHhVCtoZA="
  ,"https://images.unsplash.com/photo-1755510603500-e32c82143ef1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D","https://media.istockphoto.com/id/1435983135/photo/narrow-street-with-door-of-an-old-house.webp?a=1&s=612x612&w=0&k=20&c=6Ts8YkPj9My-MP4dJHXTGuadoRwKZ8JYS9-Qw5_tdi8=","https://images.unsplash.com/photo-1714147785997-5338ec8d08ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
  ,"https://images.unsplash.com/photo-1583608520030-71bf0eb108e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8","https://plus.unsplash.com/premium_photo-1692712837852-d547dc6f55f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8"
]

const hotDealsData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 30, max: 79, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "hotDeals",
    imageSource: [images[index],images[7-index]],
    colors: true
})})


const galexyData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "galexy",
    imageSource: [images[index],images[7-index]],
    colors: true
})})

const laptopData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "laptop",
    imageSource: [images[index],images[7-index]],
    colors: true
})})

const controllersData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "controllers",
    imageSource: [images[index],images[7-index]],
    colors: true
})})

const gamingData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "gaming",
    imageSource: [images[index],images[7-index]],
    colors: true
})})

const tabletData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "tablet",
    imageSource: [images[index],images[7-index]],
    colors: true
})})

const headphoneData = itemsCount.map((x,index) => {
  return({
    name: faker.commerce.productName(),
    price: faker.commerce.price({ min: 80, max: 400, dec: 0 }),
    off: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    sold: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    date: faker.commerce.price({ min: 0, max: 70, dec: 0 }),
    category: "headphone",
    imageSource: [images[index],images[7-index]],
    colors: true
})})

export function hotDeals(){
  return(
    hotDealsData
  )
}

export function headphone(){
  return(
    headphoneData
  )
}

export function galexy(){
  return(
    galexyData
  )
}

export function laptop(){
  return(
    laptopData
  )
}

export function controllers(){
  return(
    controllersData
  )
}

export function gaming(){
  return(
    gamingData
  )
}

export function tablet(){
  return(
    tabletData
  )
}
