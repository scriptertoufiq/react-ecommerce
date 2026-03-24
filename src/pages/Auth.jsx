import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";



export  default function Auth() {
  const [mode, setMode] = useState("signup");

  const { register, handleSubmit, formState: { errors } } = useForm();
  const logRegFormSubmit = (data) => {
    if (mode === "signup") {
      console.log("Sign Up Data:", data);
    } else {
      console.log("Sign In Data:", data);
    }
  };
  return (
    <>
      <h1>Auth page</h1>
      <h2>{mode === "signup" ? "Sign Up Page" : "Sign In Page"}</h2>
      <form onSubmit={handleSubmit(logRegFormSubmit)}>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" {...register("email", { required: true })} placeholder="Email" /> <br />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" {...register("password", { required: true })} placeholder="Password" /> <br />
        <button type="submit"className="btn btn-primary">{mode === "signup" ? "Sign Up" : "Sign In"}</button>
      </form>
      <Link to="#" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
        {mode === "signup" ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
      </Link>
    </>
  )
}