import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Home.css";
import Decoration from "../WhiteDecoration/WhiteDecoration";
import avataaars from "../../assets/images/avataaars.svg";

export default function Home() {
  return (
    <section className="home text-white">
      <div className="container">
        <div className="d-flex flex-column justify-content-center align-items-center">
          <figure className="text-center">
            <img src={avataaars} alt="" />
          </figure>
          <h1 className="pt-4 fs-1 fw-bold">START FRAMEWORK</h1>
          <Decoration />
          <p className="pt-4 fs-6">
            Graphic Artist - Web Designer - Illustrator
          </p>
        </div>
      </div>
    </section>
  );
}
