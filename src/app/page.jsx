import Image from "next/image";
import styles from "./page.module.css";
import { coursesList } from "./Data";
import Link from "next/link";

export default function Home() {
  return (
     <>
     <section className="py-5">
      <div className="container">
        <div className="row  align-items-center">
          <div className="col-lg-6">
            <h1 className="fw-bold text-primary"> Building Global IT </h1>
            <h2 className="fw-bold"> Professionals since 2008 </h2>
            <h6 className="py-2"> ISO 9001:2015 CERTIFIED IT LEARNING CENTER / IT TRAINING IN NEPAL </h6>
            <p> Broadway Infosys, established in 2008, is a leading computer training institute in Kathmandu, Nepal, offering professional IT training and education through industry experts. </p>
          </div>
          <div className="col-lg-6">
            <img className="w-100" src="https://broadwayinfosys.com/uploads/slider/176552693122666.jpeg" alt="" />
          </div>
        </div>
      </div>
     </section>

     <section className="py-4s">
      <div className="container">
        <h2 className="fw-bold py-4">Choose your course and set your career in motion </h2>
        <div className="row g-4">
          {coursesList.map((a)=>(
 <div className="col-lg-3 " key={a.id}>
            <div className="p-3 shadow">
              <img className="w-100" src={a.image_url} alt="" />
              <Link href={`/courses/${a.id}`}>
              <h6 className="fw-bold py-2">{a.title} </h6>
              </Link>
              <p>{a.total_hours} Hour </p>
            </div>
          </div>
          ))}
         
        </div>
      </div>
     </section>
     </>
  );
}
