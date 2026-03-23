import { Facebook, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
export default function Teams({
  img,
  name,
  profession,
  Insta,
  Face,
  LinkedIn,
}) {
  return (
    <>
      <div className="flex flex-col justify-center w-[50%] overflow-hidden gap-8 align-middle border border-gray-100 items-center-safe md:max-w-[25%]">
        <Link to={"/team"}>
          <img className="object-cover h-100 w-full" src={img} alt="" />
          <p className="text-black font-bold text-xl h-10">{name}</p>
          <p className="text-green-800 h-10">{profession}</p>
          <div className="flex flex-row w-full justify-center flex-nowrap align-middle gap-7">
            <a href={Face} className="bg-gray-200 rounded-xs hover:bg-blue-500">
              <Facebook
                size={32}
                className="fill-white  stroke-white cursor-pointer "
              />
            </a>
            <a href={Insta}>
              <Instagram
                size={32}
                className="stroke-gray-200  hover:stroke-green-400 cursor-pointer "
              />
            </a>
            <a
              href={LinkedIn}
              className="bg-gray-200 hover:bg-sky-700 rounded-xs"
            >
              <Linkedin
                size={32}
                className="fill-white  cursor-pointer stroke-white"
              />
            </a>
          </div>
          <div className="h-5"></div>
        </Link>
      </div>
    </>
  );
}
