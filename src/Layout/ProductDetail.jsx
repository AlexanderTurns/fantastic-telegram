import Header from "./Header";
import Navbar from "./Navbar";
import Bottom from "./Bottom";
import ProductCard from "../Components/ProductCard";
import { Link } from "react-router-dom";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ShoppingCartIcon,
  Heart,
  Eye,
} from "lucide-react";
import { useEffect, useState } from "react";
export default function ProductDetail() {
  const [second, setSecond] = useState(false);
  const [first, setFirst] = useState(true);
  const slideImg = ["/src/assets/tshirt-1.jpg", "/src/assets/trousers-1.jpg"];
  const [slide, setSlide] = useState(0);

  function changeBalls() {
    if (first) {
      setSecond(true);
      setFirst(false);
    } else {
      setFirst(true);
      setSecond(false);
    }
    if (slide == 0) {
      setSlide(1);
    } else {
      setSlide(0);
    }
  }

  return (
    <>
      <Navbar
        yanak="flex content-center shadow-md items-center bg-blue-950 text-amber-100 md:p-4 md:gap-4 md:overflow-x-scroll font-noto text-sm text-center invisible md:visible w-0 h-0 md:w-full md:h-auto p-0"
        followUs="ml-[8vw] text-md"
        socials="flex ml-[10vw] basis-1/3 xl:basis-1/2 justify-self-end justify-evenly content-center"
        youtube="hover:fill-red-500 w-16 xl:w-24"
        twitter="hover:fill-sky-400 w-16 xl:w-24"
        google="hover:fill-green-400 w-16 xl:w-24"
        insta="hover:fill-blue-400 w-16 xl:w-24"
      ></Navbar>

      <Header></Header>
      {/*mobile product imgs */}
      <div className="flex flex-col justify-center content-center items-center align-middle w-full md:w-0 md:h-0 bg-gray-100">
        <div className="h-5"></div>
        <div className="flex flex-row align-middle justify-center items-center text-center gap-4">
          <Link to={"/"}>
            <p className="text-bold text-xl">Home</p>
          </Link>
          <p className="text-bold text-3xl size-9 overflow-y-hidden">&rArr;</p>
          <Link to={"/shop"}>
            <p className="text-bold text-xl cursor-pointer">Shop</p>
          </Link>
        </div>
        <div className="h-5"></div>
      </div>
      <div className="w-full md:invisible md:h-0 md:w-0 h-auto justify-center relative bg-gray-100 flex flex-col">
        <img src={slideImg[slide]} alt="" className="object-contain h-75" />
        <div className="absolute top-[50%] left-[10%]">
          <button
            onClick={changeBalls}
            className="cursor-pointer rounded-2xl hover:bg-black"
          >
            <ChevronLeft
              size={32}
              className="hover:stroke-white hover:opacity-100 opacity-10 stroke-black"
            />
          </button>
        </div>
        <div className="absolute top-[50%] left-[80%]">
          <button
            onClick={changeBalls}
            className="hover:bg-black rounded-2xl cursor-pointer"
          >
            <ChevronRight
              size={32}
              className="hover:stroke-white hover:opacity-100 opacity-10 stroke-black"
            />
          </button>
        </div>
        <div className="h-1"></div>
        <div className="w-full flex flex-row gap-2 justify-center ">
          <div
            className={
              first
                ? "w-5 h-5  rounded-full border-gray-400 border-4 transition-bg transform bg-white"
                : "w-5 h-5 bg-black rounded-full border-gray-400 transition-bg transform border-4"
            }
          ></div>
          <div
            className={
              second
                ? "w-5 h-5  rounded-full border-gray-400 border-4 transition-bg transform bg-white"
                : "w-5 h-5 bg-black rounded-full border-gray-400 transition-bg transform border-4"
            }
          ></div>
        </div>
      </div>
      <div className="md:invisible flex flex-col w-full justify-center bg-gray-100 items-center md:h-0">
        <div className="h-3"></div>

        <div className="flex flex-row w-[77%] gap-4 justify-start align-middle">
          <button
            onClick={() => {
              setSlide(0);
              setSecond(false);
              setFirst(true);
            }}
            className="cursor-pointer hover:opacity-70 transition-opacity transform"
          >
            <img
              src={slideImg[0]}
              alt=""
              className="object-contain w-15 h-15 border-2 border-gray-400"
            />
          </button>
          <button
            onClick={() => {
              setSlide(1);
              setSecond(true);
              setFirst(false);
            }}
            className="cursor-pointer hover:opacity-70 transition-opacity transform"
          >
            <img
              src={slideImg[1]}
              alt=""
              className="object-contain w-15 h-15 border-2 border-gray-400"
            />
          </button>
        </div>
        <div className="h-7"></div>
        <div className="flex flex-col flex-wrap justify-start gap-2 w-[77%] align-middle">
          <h1 className=" text-2xl overflow-y-hidden">Basic Tshirt</h1>
          <div className="flex flex-row  flex-nowrap gap-2 justify-start align-middle text-gray-600 items-center">
            <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
            <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
            <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
            <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
            <Star size={16} stroke="#d1da4c" fill="white" />
            <p className="font-bold">10 Reviews</p>
          </div>
          <div className="h-3"></div>
          <p className="font-bold text-xl">$32.5</p>
          <div className="flex flex-row justify-start gap-4 flex-wrap text-start font-semibold">
            <p>Availability: </p>
            <p className="text-sky-500">In Stock </p>
            <p>
              A collegiate staple—no athletic prowess required. Designed with a
              relaxed, oversized fit and signature simplicity, the Rugby Shirt
              is a unisex essential for hotter weather.
            </p>
            <div className="w-full h-0.5 bg-black"></div>
            <div className="flex flex-row gap-2 justify-center align-middle">
              <div className="bg-green-400 h-7.5 w-7.5 rounded-full"></div>
              <div className="bg-blue-400 h-7.5 w-7.5 rounded-full"></div>
              <div className="bg-red-400 h-7.5 w-7.5 rounded-full"></div>
              <div className="bg-yellow-400 h-7.5 w-7.5 rounded-full"></div>
            </div>
          </div>
          <div className="h-5"></div>
        </div>

        <div className="bg-gray-50 text-[0.75rem] w-full flex flex-row flex-wrap gap-2 justify-center">
          <div className="w-full h-5"></div>
          <a
            href="#description"
            className="text-gray-500 font-bold no-underline hover:underline hover:decoration-1"
          >
            Description
          </a>
          <a
            href="#info"
            className="text-gray-500 font-bold no-underline hover:underline hover:decoration-1"
          >
            Additional Infos
          </a>
          <a
            href="#review"
            className="text-gray-500 font-bold no-underline hover:underline hover:decoration-1"
          >
            Reviews(0)
          </a>
          <div className="w-full h-5"></div>
        </div>
        <div className="h-3 w-full bg-gray-50"></div>
        <div className="flex flex-wrap flex-col w-full justify-center text-start items-center align-middle bg-gray-50">
          <img
            src="/src/assets/tshirt-1.jpg"
            alt=""
            className="rounded-2xl w-[75%]  shadow-xl z-10 overflow-x-hidden object-fill "
          />
          <div className="h-5"></div>
          <div id="description" className="w-[75%] text-[1rem] text-gray-600">
            {" "}
            <h1 className="text-xl font-bold">About this product</h1>
            This mens 80s shirt is made of soft fabric with a smooth feel to
            keep you comfortable in all seasons.Stitching neatly and exquisite,
            spread collar, lightweight, soft ,breathable, quick dry and straight
            fit design, you are assured to wear comfortable for all day long.
          </div>
          <div className="h-3"></div>
          <div id="info" className="w-[75%] text-gray-600 text-[1rem]">
            <p className="font-bold text-xl">Product details</p>
            <p>Fabric type: 100% Cotton</p>
            <p>Closure type: Pull On</p>
            <p>Neck style: Crew Neck</p>
            <p>Sleeve type: Short Sleeve</p>
          </div>
          <div className="h-3"></div>
          <div id="review" className="w-[75%] text-gray-600 text-[1rem]">
            <h1 className="text-xl font-bold">Reviews</h1>
            <p>There are no reviews yet.</p>
            <div className="h-3"></div>
          </div>
        </div>
        <div className="h-5"></div>
        <div className="font-bold text-2xl text-gray-600">
          BEST SELLER PRODUCTS
        </div>
        <div className="w-[80%] h-1 bg-gray-600"></div>
        <div className="h-5"></div>
        <div className="flex flex-row flex-wrap w-[80%] gap-0 items-center justify-evenly">
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
        </div>
      </div>
      {/*desktop product imgs */}
      <div className="flex flex-row justify-center  content-center md:visible invisible items-center align-middle md:w-full md:h-auto w-0 h-0 bg-gray-100">
        <div className="h-5 w-[7%]"></div>

        <div className="flex flex-row align-middle justify-start w-full items-center text-center gap-4">
          <Link to={"/"}>
            <p className="text-bold text-xl">Home</p>
          </Link>
          <p className="text-bold text-3xl size-9 overflow-y-hidden">&rArr;</p>
          <Link to={"/shop"}>
            <p className="text-bold text-xl cursor-pointer">Shop</p>
          </Link>
        </div>
        <div className="h-5"></div>
      </div>
      <div className="md:w-full invisible h-0 w-0 md:h-auto md:visible justify-evenly items-center relative bg-gray-100 flex flex-col">
        <div className="w-[25%]"></div>
        <img
          src={slideImg[slide]}
          alt=""
          className="object-contain w-[35%] h-[30vw] self-start"
        />
        <div className="absolute top-[0%] left-[45%] overflow-y-hidden">
          <div className="flex flex-col flex-wrap justify-start gap-2 w-[77%] align-middle">
            <h1 className=" text-2xl overflow-y-hidden">Basic Tshirt</h1>
            <div className="flex flex-row  flex-nowrap gap-2 justify-start align-middle text-gray-600 items-center">
              <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
              <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
              <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
              <Star size={16} stroke="#d1da4c" fill="#d1da4c" />
              <Star size={16} stroke="#d1da4c" fill="white" />
              <p className="font-bold">10 Reviews</p>
            </div>
            <div className="h-3"></div>
            <p className="font-bold text-xl">$32.5</p>
            <div className="flex flex-row justify-start gap-4 flex-wrap text-start font-semibold">
              <p>Availability: </p>
              <p className="text-sky-500">In Stock </p>
              <p>
                A collegiate staple—no athletic prowess required. Designed with
                a relaxed, oversized fit and signature simplicity, the Rugby
                Shirt is a unisex essential for hotter weather.
              </p>
              <div className="w-full h-0.5 bg-black"></div>
              <div className="flex flex-row gap-2 justify-center align-middle">
                <div className="bg-green-400 h-7.5 w-7.5 rounded-full"></div>
                <div className="bg-blue-400 h-7.5 w-7.5 rounded-full"></div>
                <div className="bg-red-400 h-7.5 w-7.5 rounded-full"></div>
                <div className="bg-yellow-400 h-7.5 w-7.5 rounded-full"></div>
              </div>
              <div className="flex flex-row gap-3 w-full justify-start overflow-y-hidden align-middle items-center">
                <button className="bg-blue-400 text-white rounded-xl w-35 h-15 font-bold ">
                  Select Options
                </button>
                <button className="cursor-pointer border-2 w-12 border-gray-400 h-12 rounded-full flex justify-center align-middle items-center bg-white">
                  <Heart
                    size={32}
                    className="hover:fill-red-600 hover:stroke-red-600"
                  />
                </button>
                <button className="cursor-pointer hover:bg-sky-400 border-2 w-12 border-gray-400 h-12 rounded-full flex justify-center align-middle items-center bg-white">
                  <ShoppingCartIcon size={32} />
                </button>
                <button className="cursor-pointer border-2 w-12 border-gray-400 h-12 rounded-full flex justify-center align-middle items-center bg-white">
                  <Eye
                    size={32}
                    className="hover:fill-white hover:stroke-sky-600"
                  />
                </button>
              </div>
            </div>
            <div className="h-5"></div>
          </div>
        </div>
        <div className="absolute top-[45%] left-[1%]">
          <button
            onClick={changeBalls}
            className="cursor-pointer rounded-2xl hover:bg-black"
          >
            <ChevronLeft
              size={64}
              className="hover:stroke-white hover:opacity-100 opacity-10 stroke-black"
            />
          </button>
        </div>
        <div className="absolute top-[45%] left-[29%]">
          <button
            onClick={changeBalls}
            className="hover:bg-black rounded-2xl cursor-pointer"
          >
            <ChevronRight
              size={64}
              className="hover:stroke-white hover:opacity-100 opacity-10 stroke-black"
            />
          </button>
        </div>
        <div className="h-1"></div>
        <div className="w-[70%] flex flex-row gap-2 items-start justify-start">
          <div
            className={
              first
                ? "w-5 h-5  rounded-full border-gray-400 border-4 transition-bg transform bg-white"
                : "w-5 h-5 bg-black rounded-full border-gray-400 transition-bg transform border-4"
            }
          ></div>
          <div
            className={
              second
                ? "w-5 h-5  rounded-full border-gray-400 border-4 transition-bg transform bg-white"
                : "w-5 h-5 bg-black rounded-full border-gray-400 transition-bg transform border-4"
            }
          ></div>
        </div>
      </div>
      <div className="md:visible flex flex-col md:w-full justify-center bg-gray-100 items-center invisible md:h-auto h-0">
        <div className="h-3"></div>
        <div className="flex flex-row w-[88%] gap-4 justify-start align-middle">
          <button
            onClick={() => {
              setSlide(0);
              setSecond(false);
              setFirst(true);
            }}
            className="cursor-pointer hover:opacity-70 transition-opacity transform"
          >
            <img
              src={slideImg[0]}
              alt=""
              className="object-contain w-15 h-15 border-2 border-gray-400"
            />
          </button>
          <button
            onClick={() => {
              setSlide(1);
              setSecond(true);
              setFirst(false);
            }}
            className="cursor-pointer hover:opacity-70 transition-opacity transform"
          >
            <img
              src={slideImg[1]}
              alt=""
              className="object-contain w-15 h-15 border-2 border-gray-400"
            />
          </button>
        </div>
        <div className="h-7"></div>
        <div className="bg-gray-50 text-[1.25rem] w-full flex flex-row flex-wrap gap-5 justify-center">
          <div className="w-full h-5"></div>
          <a
            href="#description"
            className="text-gray-500 font-bold no-underline hover:underline hover:decoration-1"
          >
            Description
          </a>
          <a
            href="#info"
            className="text-gray-500 font-bold no-underline hover:underline hover:decoration-1"
          >
            Additional Infos
          </a>
          <a
            href="#review"
            className="text-gray-500 font-bold no-underline hover:underline hover:decoration-1"
          >
            Reviews(0)
          </a>
          <div className="w-full h-5"></div>
          <div className="w-[75%] h-0.5 bg-gray-300"></div>
          <div className="w-full h-5"></div>
        </div>
        <div className="h-3 w-full bg-gray-50"></div>
        <div className="flex flex-row flex-wrap w-full gap-6 justify-between items-center align-middle bg-gray-50">
          <div className="w-[5%]"></div>
          <img
            src="/src/assets/tshirt-1.jpg"
            alt=""
            className="rounded-2xl w-[25%] shadow-xl z-10 overflow-x-hidden object-fill "
          />

          <div id="description" className="w-[25%] text-[1rem] text-gray-600">
            {" "}
            <h1 className="text-xl font-bold">About this product</h1>
            This mens 80s shirt is made of soft fabric with a smooth feel to
            keep you comfortable in all seasons.Stitching neatly and exquisite,
            spread collar, lightweight, soft ,breathable, quick dry and straight
            fit design, you are assured to wear comfortable for all day long.
          </div>

          <div id="info" className="w-[15%] text-gray-600 text-[1rem]">
            <p className="font-bold text-xl">Product details</p>
            <p>Fabric type: 100% Cotton</p>
            <p>Closure type: Pull On</p>
            <p>Neck style: Crew Neck</p>
            <p>Sleeve type: Short Sleeve</p>
          </div>

          <div id="review" className="w-[15%] text-gray-600 text-[1rem]">
            <h1 className="text-xl font-bold">Reviews</h1>
            <p>There are no reviews yet.</p>
          </div>
          <div className="w-[5%]"></div>
          <div className="w-full h-5"></div>
        </div>
        <div className="h-5 w-full"></div>
        <div className="font-bold text-2xl text-gray-600">
          BEST SELLER PRODUCTS
        </div>
        <div className="h-5 w-full"></div>
        <div className="w-[80%] h-1 bg-gray-300"></div>
        <div className="h-5"></div>
        <div className="flex flex-row flex-wrap w-[80%] gap-2 items-center justify-evenly">
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={"/src/assets/trousers-1.jpg"}
            price={39}
            disPrice={70}
            isCard={true}
          ></ProductCard>
        </div>
      </div>
      <Bottom></Bottom>
    </>
  );
}
