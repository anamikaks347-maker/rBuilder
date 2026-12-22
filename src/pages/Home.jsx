import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero-banner.png";

function Home() {
  const heroStyle = {
    minHeight: "90vh",
     backgroundImage: `url(${heroImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  };

  const toolslist = [
    {
      title: "Resume",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis porro, beatae recusandae eligendi eaque natus veniam quaerat consectetur quos vero iste voluptates corporis nihil quae ratione doloremque incidunt ad sunt.",
    },
    {
      title: "Cover Letter",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis porro, beatae recusandae eligendi eaque natus veniam quaerat consectetur quos vero iste voluptates corporis nihil quae ratione doloremque incidunt ad sunt.",
    },
    {
      title: "Jobs",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis porro, beatae recusandae eligendi eaque natus veniam quaerat consectetur quos vero iste voluptates corporis nihil quae ratione doloremque incidunt ad sunt.",
    },
    {
      title: "Application",
      desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis porro, beatae recusandae eligendi eaque natus veniam quaerat consectetur quos vero iste voluptates corporis nihil quae ratione doloremque incidunt ad sunt.",
    },
  ];

  return (
    <>
      <div className="container-fluid p-0">
        <div
          style={heroStyle}
          className="d-flex justify-content-center align-items-center"
        >
          <div className="w-50 border border-2 border-light shadow text-center text-light p-3">

            <h5>Designed To Get Hired. Your Skills, Your Story, Your Next Job - All In One.</h5>

            <Link to="/steps" className="btn btn-warning">
              Make your RESUME with AI!
            </Link>
          </div>
        </div>
      </div>

      {/* TOOLS SECTION */}
      <div className="container py-5">
        <h1 className="text-center fw-bold mb-5 display-5">Tools</h1>

        <div className="row g-4 align-items-start">
          <div className="col-lg-6 col-md-12">
            {toolslist.map((tool, index) => (
              <div key={index} className="mb-4">
                <h2 className="fw-bold fs-3 text-dark mb-2">{tool.title}</h2>
                <p className="text-muted leading-relaxed fs-6">{tool.desc}</p>
              </div>
            ))}
          </div>

          <div className="col-lg-6 col-md-12 d-flex justify-content-center">
            <div className="resume-preview-carrd shadow-lg bg-light d-flex">
              <div className="resume-sidebar bg-black text-white p-3 d-flex flex-column align-items-center">
                <div className="profile-img-wrap mb-2">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256"
                    alt="Jasper Smith"
                    className="img-fluid rounded-circle border border-2 border-white"
                  />
                </div>

                <div className="text-center mb-3">
                  <h6 className="fw-bold tracking-wide text-uppercase mb-0">
                    JASPER SMITH
                  </h6>
                  <small className="text-secondary text-uppercase tracking-wide">
                    DIGITAL MARKETING
                  </small>
                </div>

                <div className="section-badge w-100 text-center text-dark bg-light fw-bold py-1 rounded-pill mb-2">
                  CONTACT
                </div>
                <ul className="list-unstyled w-100 text-start px-1 resume-list">
                  <li><i className="fa-solid fa-phone me-1"></i> +00 123 4567890</li>
                  <li><i className="fa-solid fa-envelope me-1"></i> example@mail.com</li>
                  <li><i className="fa-solid fa-globe me-1"></i> www.example.com</li>
                  <li><i className="fa-solid fa-location-dot me-1"></i> 123 Street Name, City Name, State, Country, 12345</li>
                </ul>

                <div className="section-badge w-100 text-center text-dark bg-light fw-bold py-1 rounded-pill mb-2">
                  SKILLS
                </div>
                <ul className="list-unstyled w-100 text-start px-1 resume-list">
                  <li>• Problem solving skills</li>
                  <li>• Verbal communication</li>
                  <li>• Customer service</li>
                </ul>

                <div className="section-badge w-100 text-center text-dark bg-light fw-bold py-1 rounded-pill mb-2">
                  EDUCATION
                </div>
                <div className="w-100 text-start px-1 resume-list fw-bold">
                  • B.A. Marketing
                </div>
              </div>

              <div className="resume-content p-3 text-dark">
                <div className="mb-3">
                  <h6 className="fw-bold text-uppercase mb-0 tracking-wide">PROFILE</h6>
                  <hr className="my-1 border-dark opacity-100" />
                  <p className="resume-text text-justify">
                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy
                    nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi
                    enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit
                    lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure
                    dolor in hendrerit in vulputate velit esse molestie consequat, vel illum
                  </p>
                </div>

                <div>
                  <h6 className="fw-bold text-uppercase mb-0 tracking-wide">WORK EXPERIENCE</h6>
                  <hr className="my-1 border-dark opacity-100" />

                  <div className="mb-2">
                    <strong className="d-block text-dark">• ONLINE MEDIA MARKETING</strong>
                    <small className="text-secondary fw-semibold d-block mb-1">
                      COMPANY NAME / 2020 - PRESENT
                    </small>
                    <p className="resume-text text-justify">
                      Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy
                      nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi
                      enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit
                      lobortis nisl ut aliquip ex ea commodo consequat.
                    </p>
                  </div>

                  <div className="mb-2">
                    <strong className="d-block text-dark">• SOCIAL MEDIA MARKETING</strong>
                    <small className="text-secondary fw-semibold d-block mb-1">
                      COMPANY NAME / 2018 - 2020
                    </small>
                    <p className="resume-text text-justify">
                      Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy
                      nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi
                      enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit
                      lobortis nisl ut aliquip ex ea commodo consequat.
                    </p>
                  </div>

                  <div>
                    <strong className="d-block text-dark">• INTERNSHIP</strong>
                    <small className="text-secondary fw-semibold d-block mb-1">
                      COMPANY NAME / 2016 - 2017
                    </small>
                    <p className="resume-text text-justify">
                      Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy
                      nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>\

         {/* BANNER */}
      <div style={{backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgiSBMotl8W3x2dNjtOCnZQ5WikYj9pPuR_11F-ORZRzAwAapfmJ5Pw7E&s=10)",
           height:'70vh',
           backgroundSize:'cover',
           backgroundPosition:'center',
           backgroundAttachment:'fixed'}}>


      </div>
      {/* TESTIMONY */}
      <div className="container">
        <h5 className="text-center display-4 my-2">Testimoy</h5>
        <div className="row">
          <div className="col-sm-12 col-md-6">
            <h4>Trusted By Professionals World Wide</h4>
            <p style={{textAlign:'justify'}}>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Blanditiis sed dignissimos perferendis veritatis ipsam distinctio dolor aut atque earum delectus sunt doloremque iure, voluptas libero aperiam necessitatibus ipsa eum hic?

            </p>
            <p style={{textAlign:'justify'}}>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Blanditiis sed dignissimos perferendis veritatis ipsam distinctio dolor aut atque earum delectus sunt doloremque iure, voluptas libero aperiam necessitatibus ipsa eum hic?
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum earum non in vero eius dolore molestiae iure similique amet ad ex eum labore esse placeat, expedita natus quas magni eveniet.
            </p>
            <p style={{textAlign:'justify'}}>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Blanditiis sed dignissimos perferendis veritatis ipsam distinctio dolor aut atque earum delectus sunt doloremque iure, voluptas libero aperiam necessitatibus ipsa eum hic?
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, dolorem? Accusamus eius, molestiae tenetur enim repellendus suscipit sapiente atque explicabo eos, excepturi est unde illum, dolorem cumque fuga rerum iste.
            </p>
          </div>
          <div className="col-lg-6 text-center">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUKeGPW-1MsVOCwtsGp36OvXPdW17hdjIlnSvfUdWCKw&s=10" alt="team" className="img-fluid"/>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;