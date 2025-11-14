import imgi_1_poert1 from "../../assets/images/imgi_1_poert1.png";
import "./PortfolioLayer.css";

export default function PortfolioLayer() {
  return (
    <div className="layer d-none bg-primary bg-opacity-25 position-fixed top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center">
      <img src={imgi_1_poert1} alt="" />
    </div>
  );
}
