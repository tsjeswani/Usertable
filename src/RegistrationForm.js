import React, { useState } from "react";
import { useForm } from "react-hook-form";

function RegistrationForm() {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
  const [successMsg, setSuccessMsg] = useState("");

  const onSubmit = (data) => {
    setSuccessMsg("Registration successful!");
    console.log(data);
    reset();
  };

  const password = watch("password");

  return (
    <div style={{ width: "350px", margin: "auto" }}>
      <h2>User Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* First Name */}
        <input 
          placeholder="First Name"
          {...register("firstName", { required: "First name is required" })}
        />
        <p style={{ color: "red" }}>{errors.firstName?.message}</p>

        {/* Last Name */}
        <input 
          placeholder="Last Name"
          {...register("lastName", { required: "Last name is required" })}
        />
        <p style={{ color: "red" }}>{errors.lastName?.message}</p>

        {/* Email */}
        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
          })}
        />
        <p style={{ color: "red" }}>{errors.email?.message}</p>

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: "Password is required" })}
        />
        <p style={{ color: "red" }}>{errors.password?.message}</p>

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword", {
            required: "Confirm password is required",
            validate: value => value === password || "Passwords do not match"
          })}
        />
        <p style={{ color: "red" }}>{errors.confirmPassword?.message}</p>

        <button type="submit">Register</button>
      </form>

      {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
    </div>
  );
}

export default RegistrationForm;
