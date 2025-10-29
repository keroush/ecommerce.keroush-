"use client"
import dynamic from "next/dynamic"

const M = dynamic(() => import("./PartTweleveLeafted"), { ssr: false });

const Map = () => {
  return (
    <M />
  )
}

export default Map