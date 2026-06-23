import "./Featurecard.css";

function Featurecard(props) {
  return (
    <div className="feature-card">
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </div>
  );
}

export default Featurecard;