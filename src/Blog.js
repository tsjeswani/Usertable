import React from "react";
import "./Blog.css"; // importing external CSS

function Blog() {

  // Static blog details
  var title = "10 Tips for Effective Time Management";
  var author = "John Doe";
  var description =
    "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
  var image = "https://image.slidesharecdn.com/10tipsontimemanagement-150302052222-conversion-gate01/75/10-Powerful-Tips-for-Time-Management-1-2048.jpg";

  // Inline styles
  const containerStyle = {
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    margin: "20px auto",
    width: "350px",
    fontFamily: "Arial",
  };

  const titleStyle = {
    color: "#2c3e50",
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px",
  };

  const authorStyle = {
    color: "#555",
    fontSize: "14px",
    marginBottom: "12px",
  };

  const descriptionStyle = {
    color: "#333",
    fontSize: "15px",
    lineHeight: "1.4",
  };

  return (
    <div style={containerStyle} className="blog-container">
      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>Author: {author}</p>
      <img src={image} alt="Blog Thumbnail" className="blog-image" />
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
}

export default Blog;
