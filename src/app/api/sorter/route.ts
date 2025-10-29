import { NextResponse } from 'next/server'
import { galexy,headphone,laptop,tablet,gaming,controllers } from '../../data/data'

 async function sorterer(cat,prl,prh,sorCat){

    const functions = { gaming,tablet,galexy,laptop,controllers,headphone }
    const category = functions[cat]()

    const price = []

    category.map(x => {
      if(x.price >= prl && x.price <= prh)
        price.push(x)
    })

    type Product = {
    name: string;
    price: number;
    off: number;
    date: number;
    sold: number;
    category: string;
    imageSource: string[];
    colors: boolean;
    };

    if(sorCat == "Sort By"){
      return price
    }else if(sorCat == "Featured"){
      return(sortByLtoHSold(price))
    }else if(sorCat == "Best selling"){
      return(sortByHtoLSold(price))
    }else if(sorCat == "Alphabetically, A-Z"){
      return(sortByAtoZ(price))
    }else if(sorCat == "Alphabetically, Z-A"){
      return(sortByZtoA(price))
    }else if(sorCat == "Price, low to high"){
      return(sortByLtoHPrice(price))
    }else if(sorCat == "Price, high to low"){
      return(sortByHtoLPrice(price))
    }else if(sorCat == "Date, old to new"){
      return(sortByHtoLDate(price))
    }else{
      return(sortByLtoHDate(price))
    }

    function sortByZtoA(products: Product[]): Product[] {
      return products.sort((a, b) =>
        b.name.localeCompare(a.name, undefined, { sensitivity: 'base' })
      );
    }

    function sortByAtoZ(products: Product[]): Product[] {
      return products.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
      );
    }

    function sortByLtoHPrice(products: Product[]): Product[] {
      return products.sort((a, b) => a.price - b.price);
    }

    function sortByHtoLPrice(products: Product[]): Product[] {
      return products.sort((a, b) => b.price - a.price);
    }

    function sortByLtoHDate(products: Product[]): Product[] {
      return products.sort((a, b) => a.date - b.date);
    }

    function sortByHtoLDate(products: Product[]): Product[] {
      return products.sort((a, b) => b.date - a.date);
    }

    function sortByLtoHSold(products: Product[]): Product[] {
      return products.sort((a, b) => a.sold - b.sold);
    }

    function sortByHtoLSold(products: Product[]): Product[] {
      return products.sort((a, b) => b.sold - a.sold);
    }
}

export async function POST(req: Request) {

  const body = await req.json()
  const choosed = await sorterer(body.categoryMethod,body.price[0],body.price[1],body.sortMethod)

  return NextResponse.json({message:choosed})
}
