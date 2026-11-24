import React, { useState } from "react";
import likeImg from "../../assets/like.png";
import dislikeImg from "../../assets/Dislike.png";

export default function Mycard(props) {
  const [count, setCount] = useState(0);
  const [discount, setDiscount] = useState(0);

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  function handleLike() {
    setCount(count + 1);
  }

  function handleDislike() {
    setDiscount(discount + 1);
  }

  function handleComment() {
    if (comment.trim() !== "") {
      setComments([...comments, comment]);
      setComment("");
    }
  }

  return (
    <div className="myCard">
      <img
        src={props.user.imageUrl}
        alt={props.user.name}
        className="userImage"
      />

      <div className="cardBody">
        
        <div className="cardHeader">
          <h5>{props.user.name}</h5>
          <p>{props.user.prenom}</p>
        </div>

        
        <div className="cardActions">
          <button className="actionButton" onClick={handleLike}>
            <img src={likeImg} alt="Like" />
            <span>{count}</span>
          </button>

          <button className="actionButton" onClick={handleDislike}>
            <img src={dislikeImg} alt="Dislike" />
            <span>{discount}</span>
          </button>
        </div>

        
        <div className="commentSection">
          <h6>Comments</h6>

          <textarea
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button className="commentButton" onClick={handleComment}>
            Add comment
          </button>

          <div className="commentsList">
            {comments.map((c, index) => (
              <p className="commentItem" key={index}>
                {c}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}