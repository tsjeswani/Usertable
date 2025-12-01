import React from "react";

function ContactCard({ name, email, phone, address }) {
  return (
    <div style={styles.card}>
      <h3>{name}</h3>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>
      <p><strong>Address:</strong> {address}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    margin: "10px 0",
    background: "#f9f9f9",
    width: "300px"
  }
};

export default ContactCard;
