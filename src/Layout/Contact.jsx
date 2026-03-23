import { Twitter, Facebook, Linkedin, Instagram } from "lucide-react";
export default function Contact() {
  return (
    <>
      <div className="md:invisible flex flex-col w-full md:w-0 md:h-0 flex-wrap text-center justify-center gap-5 align-middle">
        <div className="h-10 w-full"></div>
        <p className="font-bold text-3xl text-blue-600 w-[50%] self-center overflow-y-hidden">
          Get answers to all your questions.
        </p>
        <p className="font-semibold text-[1rem] w-[50%] self-center text-gray-500">
          Problems trying to resolve the conflict between the two major realms
          of classical pyhsics.
        </p>

        <button className="bg-blue-400 w-[50%] h-[13vw] font-bold self-center rounded-md overflow-y-hidden text-white text-[1rem]">
          CONTACT OUR COMPANY
        </button>
        <div className="w-[50%] flex flex-row self-center justify-evenly align-middle">
          <a href="https://www.x.com">
            <Twitter
              size={32}
              className="fill-gray-200 hover:fill-sky-400 hover:stroke-sky-400 cursor-pointer stroke-gray-200"
            />
          </a>
          <a href="" className="bg-gray-200 rounded-xs hover:bg-blue-500">
            <Facebook
              size={32}
              className="fill-white  stroke-white cursor-pointer "
            />
          </a>
          <a href="">
            <Instagram
              size={32}
              className="stroke-gray-200  hover:stroke-green-400 cursor-pointer "
            />
          </a>
          <a href="" className="bg-gray-200 hover:bg-sky-700 rounded-xs">
            <Linkedin
              size={32}
              className="fill-white  cursor-pointer stroke-white"
            />
          </a>
        </div>
      </div>
      <div className="w-0 h-0 invisible md:visible md:h-auto md:w-full flex gap-7 flex-col justify-center items-center text-center align-middle">
        <div className="h-10 w-full"></div>
        <p className="font-bold text-3xl text-blue-600 w-[25%] self-center overflow-y-hidden">
          Get answers to all your questions.
        </p>
        <p className="font-semibold text-[1rem] w-[25%] self-center text-gray-500">
          Problems trying to resolve the conflict between the two major realms
          of classical pyhsics.
        </p>

        <button className="bg-blue-400 w-[20%] h-[4vw] font-bold self-center rounded-md overflow-y-hidden text-white text-[1rem]">
          CONTACT OUR COMPANY
        </button>
        <div className="w-[25%] flex flex-row self-center justify-evenly align-middle">
          <a href="https://www.x.com">
            <Twitter
              size={48}
              className="fill-gray-200 hover:fill-sky-400 hover:stroke-sky-400 cursor-pointer stroke-gray-200"
            />
          </a>
          <a href="" className="bg-gray-200 rounded-xs hover:bg-blue-500">
            <Facebook
              size={48}
              className="fill-white  stroke-white cursor-pointer "
            />
          </a>
          <a href="">
            <Instagram
              size={48}
              className="stroke-gray-200  hover:stroke-green-400 cursor-pointer "
            />
          </a>
          <a href="" className="bg-gray-200 hover:bg-sky-700 rounded-xs">
            <Linkedin
              size={48}
              className="fill-white  cursor-pointer stroke-white"
            />
          </a>
        </div>
      </div>
    </>
  );
}
