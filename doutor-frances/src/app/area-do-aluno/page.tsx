"use client";
import {useEffect} from "react";
export default function LegacyArea(){
 useEffect(()=>{location.replace("/area/"+location.hash)},[]);
 return <main><a href="/area/">Abrir minha biblioteca</a></main>;
}
