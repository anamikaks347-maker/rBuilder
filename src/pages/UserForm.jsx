import React, { useState } from "react";
import InputForm from "../components/InputForm";
import Preview from "../components/Preview";
// import { resume } from "react-dom/server";

function UserForm() {

  const [formData, setResume] = useState({})
  

  return (
    <>
      <div className="container-fluid" style={{ minHeight: "80vh" }}>
        <div className="row">
          <div className="col-md-6 p-2">
            <InputForm
              formData={formData}
              setRes={setResume} 
            />
          </div>

  <div className="col-md-6">
  {formData.fullname && (
    <Preview resume={formData} />
  )}
</div>
        </div>
      </div>
    </>
  );
}

export default UserForm;