import "./MyProps.css";

const MyProps = (props) => {

  
  return (
    <>
    
      <div className="container">
        <div className="box">
          <img className="pic" src={props.pic} alt="eye image" />
          <h2 className="name">{props.user} <span className="age">,{props.age}</span>
          </h2>

          <h3 className="description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae vitae quas eaque. Vero eligendi, rem temporibus laudantium eveniet,</h3>
        </div>
      </div>
    </>
  );
};

export default MyProps;
