import React from "react";
import Header from "./Header";
import { useState, useRef } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import checkvalidData from "../utils/validate";
import { auth } from "../utils/firebase";
import { FirebaseError } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth";
import { UseDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();
  const handleSignUp = () => {
    setIsSignInForm(!isSignInForm);
  };

  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  // };

  const handleButtonClick = () => {
    //validate the form first
    const message = checkvalidData(
      email.current?.value || "",
      name.current?.value || "",
      password.current?.value || ""
    );
    setErrorMessage(message);

    if (message) return;

    if (isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        email.current!.value,
        password.current!.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          navigate("/browse");
          // ...
        })
        .catch((error: FirebaseError) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
          // ..
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current!.value,
        password.current!.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          console.log(user);
          navigate("/browse");
          // ...
        })
        .catch((error: FirebaseError) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };
  return (
    <div>
      <Header />
      <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen">
        <div className="pt-[50%]">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-white/25 backdrop-blur-[20px] p-4  m-auto flex flex-col w-[90%] aspect-video rounded-lg"
          >
            <h1 className=" mt-3 mb-2 text-2xl font-bold text-white">
              {!isSignInForm ? "Sign in" : "Sign-Up"}
            </h1>
            {isSignInForm && (
              <input
                ref={name}
                className="mb-4 mt-[5%] rounded-lg p-2 outline-none"
                type="text"
                placeholder="Name"
                required
              />
            )}
            <input
              ref={email}
              className="mb-4 outline-none rounded-lg p-2 "
              type="text"
              placeholder="Email"
              required
            />
            <input
              ref={password}
              className="mb-4 outline-none rounded-lg p-2"
              type="password"
              placeholder="Password"
              required
            />
            <button
              className=" bg-red-500 rounded-lg p-2 text-white"
              onClick={handleButtonClick}
            >
              Submit
            </button>
            <p className="text-white mt-3" onClick={handleSignUp}>
              New to DailyTracker? Sign Up Now
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
