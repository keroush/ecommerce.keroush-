import CategoryComponnents from "../components/category/CategoryComponnent"

export default async function category({ params }: { params: { category : string } }){

  const { category } = await params

  return(
    <CategoryComponnents category={category}/>
  )
}


