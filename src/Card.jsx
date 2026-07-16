// Card.jsx
function Card(props) {
  return (
    <div style={{border:"1px solid gray", padding:"10px", width:"200px"}}>
      <img src={props.image} width="100%" />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  );
}

export default Card;