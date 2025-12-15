"use client"
import { coursesList } from '@/app/Data'
import { useParams } from 'next/navigation'
import React from 'react'

function page() {
    let {cid}=useParams()
    let data=coursesList.find((a)=>a.id==cid)
  return (
    <>
    <section>
        <div className="container">
            <h2>Courses </h2>
            <h1>{data.title}</h1>
            <img src={data.image_url} alt="" />
            <p>{data.short_description}</p>
        </div>
    </section>
    </>
  )
}

export default page