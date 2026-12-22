import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import jobRoles from "../assets/it-job-roles.json";
import jobSkills from "../assets/jobskills.json";
import summary from "../assets/Professional_summary.json";
import { addResumeApi } from "../services/allApiservices";
import { useNavigate } from "react-router-dom";
const steps = [
  "Basic Informations",
  "Contact Details",
  "Educational Details",
  "Review & Submit",
];
function InputForm({ formData, setRes }) {
  const [activeStep, setActiveStep] = useState(0);
  const [skipped, setSkipped] = useState(new Set());

  const [resumeData, setResumeData] = useState({
    fullname: "",
    location: "",
    jobTitle: "",
    email: "",
    phone: "",
    linkedIn: "",
    github: "",
    degree: "",
    college: "",
    year: "",
    skills: "",
    summary: "",
  });
  
  const nav=useNavigate()

  const handleJobChange = (event) => {
    setResumeData({
      ...resumeData,
      jobTitle: event.target.value,
    });
  };

  const isStepOptional = (step) => step === 1;

  const isStepSkipped = (step) => skipped.has(step);

  const handleNext = () => {
    let newSkipped = skipped;

    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prev) => prev + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const resetButtonRef = React.useRef(null);
  const nextButtonRef = React.useRef(null);

React.useEffect(()=>{
  setRes(resumeData)
},[resumeData])


const generate = () => {
  const updatedData = {
    ...resumeData,
    skills: jobSkills[resumeData.jobTitle] || "",
    summary: summary[resumeData.jobTitle] || "",
  };

  setResumeData(updatedData);
  handleNext();
};

const handleSubmit = async () => {
  console.log("Finish Clicked")
  const {
    fullname,
    location,
    jobTitle,
    email,
    phone,
    linkedIn,
    github,
    degree,
    college,
    year,
    skills,
    summary,
  } = resumeData;

  if (
    fullname &&
    location &&
    jobTitle &&
    email &&
    phone &&
    linkedIn &&
    github &&
    degree &&
    college &&
    year &&
    skills &&
    summary
  ) {
    const response = await addResumeApi(resumeData);
    console.log(response);

    if (response.status === 201) {
      alert("Resume Created Successfully");
      nav(`/view/${response.data.id}`);
    } else {
      alert("Resume Creation Failed");
    }
  } else {
    alert("Enter valid input");
  }
};
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <h3>Personal Details</h3>

            <div className="p-3 row">

              <TextField
                label="Full Name"
                variant="standard"
                value={resumeData.fullname}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    fullname: e.target.value,
                  })
                }
              />

              <TextField
                label="Location"
                variant="standard"
                value={resumeData.location}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    location: e.target.value,
                  })
                }
              />

              <FormControl
                variant="standard"
                sx={{ my: 1, minWidth: 250 }}
              >
                <InputLabel>
                  Choose Job Title
                </InputLabel>

                <Select
  value={resumeData.jobTitle}
  onChange={handleJobChange}
>
  {jobRoles.jobRoles.map((item, index) => (
    <MenuItem key={index} value={item}>
      {item}
    </MenuItem>
  ))}
</Select>
              </FormControl>

            </div>
          </>
        );      case 1:
        return (
          <>
            <h3>Contact Details</h3>

            <div className="p-3 row">
              <TextField
                label="Email"
                variant="standard"
                value={resumeData.email}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    email: e.target.value,
                  })
                }
              />

              <TextField
                label="Contact Number"
                variant="standard"
                value={resumeData.phone}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    phone: e.target.value,
                  })
                }
              />

              <TextField
                label="LinkedIn Link"
                variant="standard"
                value={resumeData.linkedIn}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    linkedIn: e.target.value,
                  })
                }
              />

              <TextField
                label="Github Link"
                variant="standard"
                value={resumeData.github}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    github: e.target.value,
                  })
                }
              />
            </div>
          </>
        );

      case 2:
        return (
          <>
            <h3>Educational Details</h3>

            <div className="p-3 row">
              <TextField
                label="Bachelor's Degree"
                variant="standard"
                value={resumeData.degree}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    degree: e.target.value,
                  })
                }
              />

              <TextField
                label="University / College"
                variant="standard"
                value={resumeData.college}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    college: e.target.value,
                  })
                }
              />

              <TextField
                label="Year of Graduation"
                variant="standard"
                value={resumeData.year}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    year: e.target.value,
                  })
                }
              />
            </div>
          </>
        );

      case 3:
        return (
          <>
            <Typography sx={{ mt: 2 }}>
              Our AI will generate skills and professional summary
              according to your selected job role.
            </Typography>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === steps.length ? (
          <>
            <Typography sx={{ mt: 2, mb: 2 }}>
              Resume Generated Successfully.
            </Typography>
<Button
  variant="contained"
  onClick={() => {
    console.log("FINISH BUTTON CLICKED");
    handleSubmit();
  }}
  ref={resetButtonRef}
>
  FINISH
</Button>
          </>
        ) : (
          <>
            <Typography sx={{ mt: 2, mb: 2 }}>
              Step {activeStep + 1}
            </Typography>

            {renderStepContent(activeStep)}

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 3,
              }}
            >
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
              >
                Back
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={generate}
                  ref={nextButtonRef} 
                >
                  GENERATE AI SKILLS & SUMMARY
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  ref={nextButtonRef}
                >
                  Next
                </Button>
              )}
            </Box>
          </>
        )}
      </Box>
    </>
  );
}

export default InputForm;