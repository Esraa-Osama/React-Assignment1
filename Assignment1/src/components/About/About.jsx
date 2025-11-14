import "./About.css";
import Decoration from "../WhiteDecoration/WhiteDecoration";

export default function About() {
  return (
    <section className="about text-white">
      <div className="container">
        <div className="d-flex flex-column justify-content-center align-items-center">
          <h1 className="fs-1 fw-bold">AOUNT COMPONENT</h1>
          <Decoration />
          <div className="aboutContent row mt-3">
            <div className="col-md-6">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
            <div className="col-md-6">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
