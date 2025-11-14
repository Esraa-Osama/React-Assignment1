import { useEffect, useState } from "react";
import DarkDecoration from "../DarkDecoration/DarkDecoration";
import imgi_1_poert1 from "../../assets/images/imgi_1_poert1.png";
import imgi_2_port2 from "../../assets/images/imgi_2_port2.png";
import imgi_3_port3 from "../../assets/images/imgi_3_port3.png";
import "./Portfolio.css";
import ProtfolioCard from "../PortfolioCard/ProtfolioCard";
import PortfolioLayer from "../PortfolioLayer/PortfolioLayer";

export default function Portfolio() {
  const [imageSrc, setimageSrc] = useState([
    imgi_1_poert1,
    imgi_2_port2,
    imgi_3_port3,
    imgi_1_poert1,
    imgi_2_port2,
    imgi_3_port3,
  ]);

  useEffect(() => {
    const figureList = document.querySelectorAll(".portfolioImage");
    const layer = document.querySelector(".layer");
    figureList.forEach(function (figure) {
      figure.addEventListener("click", function (e) {
        layer.classList.replace("d-none", "d-block");
        layer.children[0].setAttribute(
          "src",
          e.currentTarget.children[0].getAttribute("src")
        );
      });
    });
    layer.addEventListener("click", function (e) {
      if (e.target.tagName === "IMG") {
        e.stopPropagation();
        return;
      }
      layer.classList.replace("d-block", "d-none");
    });
  }, []);

  return (
    <section className="protfolio text-dark text-center">
      <div className="container">
        <div className="overflow-hidden">
          <h1 className="fs-1 fw-bold">PORTFOLIO COMPONENT</h1>
          <DarkDecoration />
          <div className="row pt-5 gx-5 gy-5">
            {imageSrc.map(function (path, idx) {
              return <ProtfolioCard key={idx} imagePath={[path]} />;
            })}
          </div>
        </div>
      </div>
      <PortfolioLayer />
    </section>
  );
}
