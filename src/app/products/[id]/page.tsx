import IdComponnent from "@/app/components/products/IdComponnent"

export default async function id({ params }: { params: { id : string } }){
    
    const { id } = await params

    return(
        <IdComponnent id={id}/>
    )
  
}
