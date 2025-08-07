import {useEffect,useState} from 'react'

function useCurrencyInfo(currency){
  const[data,setdata]=useState({})

    useEffect(()=>{
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
        .then((response)=>response.json())
        .then((response)=>setdata(response[currency]))
    },[currency])
    return data;

}

export default useCurrencyInfo;