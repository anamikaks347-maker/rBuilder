import React from 'react'
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaFacebookF } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";


function Footer(){
  return(
    <>
   <div
  className="container-fluid py-5 text-center text-light"
  style={{ backgroundColor: "black" }}
>
  <h2 className='fw-bold mb-4'>AI rBuilder</h2>
   <p>An AI Powered Resume Builder is a web application that helps users create professional resumes quickly and efficiently using artificial intelligence. Traditional resume creation can be time-consuming and difficult, especially for freshers who may not know the correct format or keywords required for modern recruitment systems.

</p>
  <h2 className="fw-bold mb-4">Contact With Us</h2>

  <h4>
    <FaEnvelope className="me-2" />
    resumebuilder@gmail.com
  </h4>

  <h4>
    <FaPhoneAlt className="me-2" />
    9876456789
  </h4>

  <div className="fs-2 my-4">
    <IoLogoWhatsapp className="me-3" />
    <FaInstagramSquare className="me-3" />
    <FaFacebookF />
  </div>

  <h3>
    Designed & Built with{" "}
    <FaHeart className="text-danger" />{" "}
    using React
  </h3>
</div>
    
    </>
  )
}
export default Footer