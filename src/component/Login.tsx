import React from "react";
import Header from "./Header";
import { useState } from "react";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(false);
  const handleSignUp = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen">
      <div className="pt-[50%]">
        <form className="bg-white/25 backdrop-blur-[20px] p-4  m-auto flex flex-col w-[90%] aspect-video rounded-lg">
          <h1 className=" mt-3 mb-2 text-2xl font-bold text-white">
            {!isSignInForm ? "Sign in" : "Sign-Up"}
          </h1>
          {isSignInForm && (
            <input
              className="mb-4 mt-[5%] rounded-lg p-2 outline-none"
              type="text"
              placeholder="Name"
              required
            />
          )}
          <input
            className="mb-4 outline-none rounded-lg p-2 "
            type="text"
            placeholder="Email"
            required
          />
          <input
            className="mb-4 outline-none rounded-lg p-2"
            type="password"
            placeholder="Password"
            required
          />
          <button className=" bg-red-500 rounded-lg p-2 text-white">
            Submit
          </button>
          <p className="text-white mt-3" onClick={handleSignUp}>
            New to DailyTracker? Sign Up Now
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
