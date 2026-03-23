import { useState } from "react";
import "./twc.css";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, SetOpen] = useState(false);

  function opener() {
    open ? SetOpen(false) : SetOpen(true);
  }
  return (
    <>
      <menu className="flex w-full justify-self-center-safe align-middle bg-white border border-gray-300 sm:text-clip sm:overflow-x-hidden shadow-md m-0 p-0">
        <p className="text-[1.5rem] w-fit md:text-2xl text-center md:mr-[55vw] m-0 p-0">
          Şirket İsmi
        </p>
        <div className="flex md:text-[1rem] justify-end-safe  align-middle sm:basis-2/3 basis-5/6">
          <button className="w-auto visible md:invisible md:w-0 cursor-pointer m-0 p-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14"
              />
            </svg>
          </button>
          <button className="w-auto visible md:invisible md:w-0 cursor-pointer m-0 p-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2s-.9-2-2-2M1 2v2h2l3.6 7.59l-1.35 2.45c-.16.28-.25.61-.25.96c0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12l.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2s2-.9 2-2s-.9-2-2-2"
              />
            </svg>
          </button>
          <button
            className="rotate-y-180 w-auto visible md:invisible md:w-0 cursor-pointer m-0 p-0"
            onClick={opener}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
            >
              <path
                fill={open ? "#2f41f7" : "currentColor"}
                d="M3 18h6v-2H3zM3 6v2h18V6zm0 7h12v-2H3z"
              />
            </svg>
          </button>
        </div>
        {/*desktop links*/}
        <div className="flex shrink-0 align-middle items-center justify-end-safe gap-4">
          <Link to={"/"}>
            <button className="w-0 p-0 invisible md:w-auto md:visible hover:font-bold cursor-pointer">
              Home
            </button>
          </Link>
          <Link to={"/shop"}>
            <button className="w-0 p-0 invisible md:w-auto md:visible hover:font-bold cursor-pointer">
              Product
            </button>
          </Link>
          <button className="w-0 p-0 invisible md:w-auto md:visible hover:font-bold cursor-pointer">
            Pricing
          </button>
          <Link to={"/contact"}>
            <button className="w-0 p-0 invisible md:w-auto md:visible hover:font-bold cursor-pointer">
              Contact
            </button>
          </Link>
          <Link to={"/login"}>
            <button className="w-0 p-0 invisible md:w-auto md:visible hover:font-bold cursor-pointer">
              Login
            </button>
          </Link>
          <Link to={"/signup"}>
            <button className="w-0 p-0 invisible md:w-auto md:visible hover:font-bold cursor-pointer">
              Sign In
            </button>
          </Link>
        </div>
      </menu>
      {/*mobile links*/}
      <div className="my-8 flex flex-col m-3 justify-center-safe align-middle place-content-center-safe md:h-0 place-items-center-safe content-evenly gap-y-12 md:w-0 md:invisible">
        <div className="h-3"></div>
        <Link to={"/"}>
          <button className="p-8 nice-button hover:cursor-pointer text-2xl font-bold">
            <p>Home</p>
          </button>
        </Link>
        <Link to={"/shop"}>
          <button className="nice-button hover:cursor-pointer text-2xl font-bold">
            <p>Product</p>
          </button>
        </Link>
        <button className="nice-button hover:cursor-pointer text-2xl font-bold">
          <p>Pricing</p>
        </button>
        <Link to={"/contact"}>
          <button className="nice-button hover:cursor-pointer text-2xl font-bold">
            <p>Contact</p>
          </button>
        </Link>
        <div
          className={
            open
              ? "h-auto w-auto visible flex flex-col justify-center gap-12"
              : "h-0 w-0 invisible"
          }
        >
          <Link to={"/login"}>
            <button className="nice-button hover:cursor-pointer text-2xl font-bold">
              Login
            </button>
          </Link>
          <Link to={"/signup"}>
            <button className="nice-button hover:cursor-pointer text-2xl font-bold">
              Sign Up
            </button>
          </Link>
        </div>

        <div className="h-3"></div>
      </div>
    </>
  );
}
