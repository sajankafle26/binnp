import React from 'react'
import { RxHamburgerMenu } from "react-icons/rx";

function Header() {
    return (
        <>
            <header className='py-3'>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-2">
                            <img className='w-100' src="https://broadwayinfosys.com/uploads/logo/1761457465_63567.svg" alt="" />
                        </div>
                        <div className="col-lg-2 fw-bold text-center">
                            <RxHamburgerMenu />
                            <span className='pe-3 font-sm'> All Courses </span>
                        </div>
                        <div className="col-lg-3">
                            <form>
                                <input className='form-control p-2 rounded-pill ps-3' placeholder='Enter Courses ....' />
                            </form>
                        </div>
                        <div className="col-lg-3">
                            <p className='fw-bold'>
                                Inquiry Hotline: +977-9841002000 <br />
                                +977-9808724535  / +977-1-4111849 </p>
                        </div>
                        <div className="col-lg-2">
                            <button className='btn btn-primary p-2'>
                                Send Inquiry </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header