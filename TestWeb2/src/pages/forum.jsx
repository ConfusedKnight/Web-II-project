import { useState, useEffect } from 'react';
import { Link } from 'react-router';

import ForumComments from '../components/forumcomments.jsx';

const Forum = () => {

  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
    .then((resp) => resp.json())
    .then((data) => setComments(data))
    .catch((err) => console.log(err.message));
  }, []);

  return(
    <>
      <Link to="/new">
        <p>Join The Conversation: </p>
      </Link>
      <br />
      <div style={{display: 'flex', flexDirection: 'column',}}>
        {
          comments.map((data) => (
            <ForumComments fcomments = {data} />
          ))
        } 
      </div>
    </>
  );

}

export default Forum;
