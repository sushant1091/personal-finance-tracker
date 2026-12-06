import { useState } from "react";

import { useEffect } from "react";

export default function useLocalstorage (key,initial){
const [value,setValue]= useState(()=>{
const  savedValue=localStorage.getItem(key);

return savedValue ? JSON.parse(savedValue): initial
})

useEffect(()=>{
    localStorage.setItem(key,JSON.stringify(value));
    
},[key, value])

return[value, setValue];
}