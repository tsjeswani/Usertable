import React, { useState } from "react";
import { useForm } from "react-hook-form";

function BookingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const [confirmationMsg, setConfirmationMsg] = useState("");

  const onSubmit = (data) => {
    console.log(data);
    setConfirmationMsg("Your appointment has been successfully booked!");
    reset(); // Clear form after submission
  };

  return (
    <div style={{ width: "350px", margin: "30px auto" }}>
      <h2>Appointment Booking</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* Full Name */}
        <input
          placeholder="Full Name"
          {...register("fullName", { required: "Full name is required" })}
        />
        <p style={{ color: "red" }}>{errors.fullName?.message}</p>

        {/* Email */}
        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email format"
            }
          })}
        />
        <p style={{ color: "red" }}>{errors.email?.message}</p>

        {/* Phone Number */}
        <input
          placeholder="Phone Number"
          {...register("phone", { required: "Phone number is required" })}
        />
        <p style={{ color: "red" }}>{errors.phone?.message}</p>

        {/* Appointment Date */}
        <label>Appointment Date</label>
        <input
          type="date"
          {...register("date", { required: "Appointment date is required" })}
        />
        <p style={{ color: "red" }}>{errors.date?.message}</p>

        {/* Appointment Time */}
        <label>Appointment Time</label>
        <input
          type="time"
          {...register("time", { required: "Appointment time is required" })}
        />
        <p style={{ color: "red" }}>{errors.time?.message}</p>

        <button type="submit">Book Appointment</button>
      </form>

      {confirmationMsg && (
        <p style={{ color: "green", marginTop: "15px" }}>{confirmationMsg}</p>
      )}
    </div>
  );
}

export default BookingForm;
