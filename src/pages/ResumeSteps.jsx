import React from 'react'
import { Link } from 'react-router-dom';
import { IoDocument } from "react-icons/io5";
import { FaFileDownload } from "react-icons/fa";
import { red } from '@mui/material/colors';
function ResumeSteps(){
  return(
    <>
    <div className='container-fluid p-3' style={{height:'100vh'}}>
      <h1 className='text-center mb-5 mt-2'>Create an ATS Friendly Resume in Minutes with AI
 </h1>
      <div className='row justify-content-around h-50'>
        {/* card1 */}
        <div className='border border-2 shadow bg-light p-3' style={{textAlign:'center',width:'20rem'}}>
          <h2>< IoDocument className='text-primary'/></h2>
          <h2>Add Your Details</h2>
          <h5>
           Our AI will generate Skills & Summary
          </h5>
          <h4 className='fw-bold'>Step 1</h4>
          </div>
          {/* card2 */}
        <div className='border border-2 shadow bg-light p-3' style={{textAlign:'center',width:'20rem'}}>
          <h2><FaFileDownload className='text-primary'/></h2>
          <h2>Download your Resume</h2>
          <h5>
      Download PDF and start applying
          </h5>
          <h4 className='fw-bold'>Step 2</h4>
          </div>
          <div className='text-center mt-4'>
            <Link className='btn btn-primary' to={'/form'}>Let's Start</Link>
          </div>
      </div>

    </div>
    
    
    
    </>
  )

}

export default ResumeSteps