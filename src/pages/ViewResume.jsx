import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaFileDownload, FaHistory, FaBackward } from "react-icons/fa";
import { Button } from "@mui/material";
import Preview from "../components/Preview";
import Edit from "../components/Edit";
import { getResumeApi, addDownloadHistoryApi } from "../services/allApiServices";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function ViewResume() {
  const { rid } = useParams();
  const [resumeData, setResumeData] = useState({});

  useEffect(() => {
    getResumeData();
  }, [rid]);

  const getResumeData = async () => {
    try {
      const response = await getResumeApi(rid);
      if (response.status === 200) {
        setResumeData(response.data);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  const handleDownload = async () => {
    try {
      const preview = document.getElementById("preview");

      const canvas = await html2canvas(preview, {
        useCORS: true,
        scale: 2,
      });

      const imgUrl = canvas.toDataURL("image/png");

      // PDF download
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      for (let y = 0; y < imgHeight; y += pageHeight) {
        if (y > 0) pdf.addPage();
        pdf.addImage(imgUrl, "PNG", 0, -y, pageWidth, imgHeight);
      }

      pdf.save(`${resumeData.fullname}.pdf`);

      // History save
      await addDownloadHistoryApi({
        resumeid: rid,
        datetime: new Date().toLocaleString(),
        picture: imgUrl,
      });
    } catch (error) {
      console.log("Download Error:", error);
    }
  };

  return (
    <div className="container">
      <h2 className="text-center my-2">Resume Preview</h2>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="d-flex justify-content-center align-items-center">
            <Button onClick={handleDownload}>
              <FaFileDownload style={{ fontSize: "35px" }} />
            </Button>

            <Edit resume={resumeData} setResumeData={setResumeData} />

            <Link className="btn text-primary" to="/history">
              <FaHistory style={{ fontSize: "35px" }} />
            </Link>

            <Link className="btn text-primary" to="/form">
              <FaBackward style={{ fontSize: "35px" }} />
            </Link>
          </div>

          <div id="preview">
            <Preview resume={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewResume;