import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <div>
      <footer className="text-white text-center">
        <div className="container">
          <div className="row">
            <div className="col-sm-4">
              <div>
                <h2 className="fs-3 fw-medium">LOCATION</h2>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-sm-4">
              <div>
                <h2 className="fs-3 fw-medium">AROUND THE WEB</h2>
                <div className="d-flex justify-content-center column-gap-2">
                  <div className="circle rounded-circle d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-facebook"></i>
                  </div>
                  <div className="circle rounded-circle d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-twitter"></i>
                  </div>
                  <div className="circle rounded-circle d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </div>
                  <div className="circle rounded-circle d-flex justify-content-center align-items-center">
                    <i className="fa-solid fa-globe"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-4">
              <div>
                <h2 className="fs-3 fw-medium">ABOUT FREELANCER</h2>
                <p>
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="copy-right text-white text-center">
        <p>Copyright © Your Website 2021</p>
      </div>
    </div>
  );
}
