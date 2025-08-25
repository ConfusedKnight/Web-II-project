import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';

const ForumComments = ({fcomments}) => {

  return(
    <Card style={{ marginBottom: "50px", marginLeft: "20px", marginRight: "20px", border: "2px solid #0d6efd", boxShadow: "0 4px 12px rgba(13, 110, 253, 0.3)" }}>
      <Card.Header style={{ backgroundColor: "#0d6efd", color: "white", fontWeight: "bold" }}>
        {fcomments.name}
      </Card.Header>
    <Card.Body style={{ backgroundColor: "#e3f2fd" }}>
      <blockquote className="blockquote mb-0" style={{ color: "#0d47a1" }}>
        <p>
          {fcomments.description}
        </p>
        <footer className="blockquote-footer" style={{ color: "#0d6efd" }}>
          Primarch of the <cite title="Source Title" style={{ fontWeight: "bold" }}>{fcomments.legion}</cite>
        </footer>
      </blockquote>
    </Card.Body>
    </Card>
  );

}

export default ForumComments;
