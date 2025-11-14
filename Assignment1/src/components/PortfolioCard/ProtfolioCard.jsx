import "./ProtfolioCard.css";

export default function ProtfolioCard(props) {
  return (
    <div className="col-md-6 col-lg-4">
      <figure className="portfolioImage position-relative mb-0">
        <img src={props.imagePath} alt="" className="rounded-3" />
        <div className="overlay rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center">
          <i className="fa-solid fa-plus"></i>
        </div>
      </figure>
    </div>
  );
}
