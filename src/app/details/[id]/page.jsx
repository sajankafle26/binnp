"use client"
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function page() {
    let {id}=useParams()
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then(a=>a.json()).then(b=>setData(b))
    })
  return (
    <div className='container'>
        <h3>Details of {data.title}</h3>
        {data.body}
    </div>
  )
}

export default page