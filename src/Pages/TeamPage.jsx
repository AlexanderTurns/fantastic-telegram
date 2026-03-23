import Teams from "../Components/Teams";
import Header from "../Layout/Header";
import Bottom from "../Layout/Bottom";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Twitter, Facebook, Linkedin, Instagram } from "lucide-react";
export default function TeamPage() {
  return (
    <>
      <Header></Header>
      <div className="md:invisible md:w-0 md:h-0 w-full flex flex-col  align-middle items-center">
        <div className="flex flex-col gap-4 flex-wrap font-bold text-center bg-gray-200 overflow-y-hidden items-center">
          <div className="h-5"></div>
          <p className="text-[1rem] text-gray-400">WHAT WE DO</p>
          <p className="text-3xl overflow-y-hidden h-20">
            Innovation tailored for you
          </p>
          <div className="flex flex-row justify-center items-center align-middle">
            <Link to={"/"}>Home</Link>
            <ChevronRight size={24} className="stroke-gray-500" />
            <Link to={"/team"} className="text-gray-400">
              Team
            </Link>
          </div>
          <div className="h-5"></div>
          <img
            src="/src/assets/teamMember-1.jpg"
            alt=""
            className="w-full object-cover h-120"
          />
          <div className="h-2"></div>
          <div className="w-full flex flex-wrap gap-1">
            <img
              src="/src/assets/model-1.jpg"
              alt=""
              className="w-[48%] object-cover"
            />
            <img
              src="/src/assets/model-1.jpg"
              alt=""
              className="w-[48%] object-cover"
            />
            <img
              src="/src/assets/model-1.jpg"
              alt=""
              className="w-[48%] object-cover"
            />
            <img
              src="/src/assets/model-1.jpg"
              alt=""
              className="w-[48%] object-cover"
            />
          </div>
        </div>
        <div className="bg-white flex flex-col justify-center items-center align-middle text-center flex-wrap gap-4">
          <div className="h-10"></div>
          <p className="text-black w-[70%] font-bold text-3xl overflow-y-hidden">
            Meet Our Team
          </p>
          <div className="w-[80%] flex flex-wrap gap-5 justify-center">
            <Teams
              img={"/src/assets/teamMember-2.jpg"}
              name={"Ahmet"}
              profession={"Java Developer"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>
            <Teams
              img={"/src/assets/teamMember-3.jpg"}
              name={"Ayşe"}
              profession={"Web Developer"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>

            <Teams
              img={"/src/assets/ken.jpg"}
              name={"Ken"}
              profession={"Driver"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>
          </div>
          <div className="h-20"></div>
          <div className="flex flex-col items-center text-wrap gap-4 w-full text-center">
            <p className="font-bold text-3xl overflow-y-hidden w-[75%]">
              Start your 14 days free trial
            </p>
            <p className="w-[75%] text-gray-400 text-[1rem]">
              Here we have two images and we want them to fill the width of 50%
              of the browser window and 100% of the height of the container.
            </p>
            <button className="bg-blue-400 rounded-md text-white font-bold text-[1rem] w-45 h-15">
              Try it free now
            </button>
            <div className="flex flex-wrap justify-center w-full align-middle gap-6">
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
            <div className="h-10"></div>
          </div>
        </div>
      </div>
      <div className="w-0 h-0 invisible md:visible md:w-full md:h-auto flex flex-row flex-wrap text-center justify-center align-middle">
        <div className="w-full flex flex-col justify-center items-center gap-4 align-middle">
          <div className="h-5"></div>
          <p className="text-[1rem] text-gray-400 font-bold">WHAT WE DO</p>
          <p className="text-6xl font-bold overflow-y-hidden h-20">
            Innovation tailored for you
          </p>
          <div className="flex flex-row justify-center items-center align-middle font-bold">
            <Link to={"/"}>Home</Link>
            <ChevronRight size={24} className="stroke-gray-500" />
            <Link to={"/team"} className="text-gray-400">
              Team
            </Link>
          </div>
          <div className="h-10"></div>
          <div className="h-5"></div>

          <div className="h-2"></div>
          <div className="w-full flex flex-wrap gap-1">
            <img
              src="/src/assets/teamMember-1.jpg"
              alt=""
              className="w-[48%] object-cover h-150"
            />
            <div className="flex flex-wrap w-[49%] gap-1 h-150">
              <img
                src="/src/assets/model-1.jpg"
                alt=""
                className="w-[49%] object-cover h-74"
              />
              <img
                src="/src/assets/model-1.jpg"
                alt=""
                className="w-[49%] object-cover h-74"
              />
              <img
                src="/src/assets/model-1.jpg"
                alt=""
                className="w-[49%] object-cover h-74"
              />
              <img
                src="/src/assets/model-1.jpg"
                alt=""
                className="w-[49%] object-cover h-74"
              />
            </div>
            <div className="h-10 w-full"></div>
          </div>
          <p className="font-bold text-2xl self-center">Meet Our Team</p>
          <div className="w-full h-10"></div>
          <div className="flex flex-wrap w-[90%] justify-between items-center gap-8 align-middle">
            <Teams
              img={"/src/assets/teamMember-2.jpg"}
              name={"Ahmet"}
              profession={"Java Developer"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>
            <Teams
              img={"/src/assets/teamMember-3.jpg"}
              name={"Ayşe"}
              profession={"Web Developer"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>

            <Teams
              img={"/src/assets/ken.jpg"}
              name={"Ken"}
              profession={"Driver"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>
            <Teams
              img={"/src/assets/teamMember-2.jpg"}
              name={"Ahmet"}
              profession={"Java Developer"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>
            <Teams
              img={"/src/assets/teamMember-3.jpg"}
              name={"Ayşe"}
              profession={"Web Developer"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>

            <Teams
              img={"/src/assets/ken.jpg"}
              name={"Ken"}
              profession={"Driver"}
              Insta={"/"}
              Face={"/"}
              LinkedIn={"/"}
            ></Teams>
          </div>
        </div>
        <div className="h-50 w-full"></div>
        <div className="flex flex-col items-center text-wrap gap-10 w-full text-center">
          <p className="font-bold text-3xl overflow-y-hidden w-[50%]">
            Start your 14 days free trial
          </p>
          <p className="w-[50%] text-gray-400 text-[1rem]">
            Here we have two images and we want them to fill the width of 50% of
            the browser window and 100% of the height of the container.
          </p>
          <button className="bg-blue-400 rounded-md text-white font-bold text-[1rem] w-45 h-15">
            Try it free now
          </button>
          <div className="flex flex-wrap justify-center w-full align-middle gap-6">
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
          <div className="h-10"></div>
        </div>
      </div>
      <Bottom></Bottom>
    </>
  );
}
