import "./CourseCard.css";

function CourseCard({ image, name, duration, description }) {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <div className="card-content">
        <h2>{name}</h2>

        <h4>Duration: {duration}</h4>

        <p>{description}</p>

        <button>Enroll Now</button>
      </div>
    </div>
  );
}

export default CourseCard;