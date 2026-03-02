import React, { useEffect } from 'react'
import { useState } from 'react';

function Cat() {

    const [Cats,setCats] = useState([])
    const baseUrl = 'https://catfact.ninja/fact'

    const fetchCats = async () => {
        try{
            const response =await fetch(baseUrl)
            console.log(response);
            const data = await response.json()
            console.log(data.fact);
            setCats(data.fact)
        }
        catch(err){
            console.log(err);
            
        }
    }
useEffect(()=>{
        fetchCats()
    },[])

  return (
    <div className="p-3">
      <h3>Random Cat Fact</h3>
      <p>{Cats}</p>
      <button onClick={fetchCats}>Get Another Fact</button>
    </div>

  )
}

export default Cat
