import React from 'react'
import { FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'
function pnf(){
  return (
    <>  
    
    <div style={{minHeight:'70vh'}} className='d-flex flex-column justify-content-center align-items-center'>
      <h4 className='text-center display-4'>Page Not Found!</h4>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCqG36D5esL8jmOkmndqYd74Z6KyaCk_He5Vsxnb_irg&s=10" alt="notFound" width={'50%'}/>
      <Link to={'/'} className='text-decoration-none text-dark fw-bold' style={{fontSize:'30'}}><FaArrowLeft/>{' /'}Back to Home</Link>
    </div>
    
    
    
    
    </>
  
  )
}

export default pnf