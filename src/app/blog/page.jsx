"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function page() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts').then(a=>a.json()).then(b=>setData(b))
    })
  return (
   <>
   <div className="container">
   <h2>Blog List</h2>
   {data.map((a)=>(
    <div key={a.id} className='border p-5'>
        <h5>
            <Link href={`/details/${a.id}`}>
            {a.title}
            </Link> 
            </h5>
        
         {a.body}
        </div>
   ))}
   </div>
   </>
  )
}

export default page