import { useState } from "react";

import useBlogStore from "../stores/blogStore";
import useNotificationStore from "../stores/notificationStore";

const CommentForm = ({ blogId }) => {
  const [comment, setComment] = useState("");
  const addComment = useBlogStore((state) => state.addComment);
  const setNotification = useNotificationStore((state) => state.setNotification);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await addComment(blogId, comment);
      setComment("");
    } catch (error) {
      setNotification(error.message, "error");
    };
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <input
        className="form-input"
        value={comment}
        aria-label="comment"
        placeholder="Write a comment"
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 640"
          fill="currentColor"
          width="16"
          height="16"
        >
          <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
        </svg>
        add comment
      </button>
    </form>
  );
};

export default CommentForm;
