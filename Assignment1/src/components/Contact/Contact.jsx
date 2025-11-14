import DarkDecoration from "../DarkDecoration/DarkDecoration";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact text-dark">
      <div className="container">
        <div className="text-center">
          <h1 className="fs-1 fw-bold">CONTACT SECTION</h1>
          <DarkDecoration />
        </div>
        <form className="row">
          <div className="col-sm-12">
            <input
              type="text"
              name="userName"
              placeholder="userName"
              className="w-50 d-block mx-auto mb-5 py-2 border-0 shadow-sm"
            />
          </div>
          <div className="col-sm-12">
            <input
              type="number"
              name="userAge"
              placeholder="userAge"
              className="w-50 d-block mx-auto mb-5 py-2 border-0 shadow-sm"
            />
          </div>

          <div className="col-sm-12">
            <input
              type="email"
              name="userEmail"
              placeholder="userEmail"
              className="w-50 d-block mx-auto mb-5 py-2 border-0 shadow-sm"
            />
          </div>

          <div className="col-sm-12">
            <input
              type="password"
              name="userPassrowd"
              placeholder="userPassrowd"
              className="w-50 d-block mx-auto mb-5 py-2 border-0 shadow-sm"
            />
          </div>

          <div className="col-sm-12">
            <button className="submitBtn text-white border-0 rounded-3 px-3 py-2 position-relative">
              Send Messgae
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
