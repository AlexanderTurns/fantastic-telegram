import Bottom from "../Layout/Bottom";
import Navbar from "../Layout/Navbar";
import Header from "../Layout/Header";
import { Link } from "react-router-dom";
import { Grid2x2 } from "lucide-react";
import Categories from "../Components/Categories";
import { Rows4 } from "lucide-react";
import ProductCard from "../Components/ProductCard";
import { useState } from "react";

export default function ShopPage() {
  const [isCard, setIsCard] = useState(true);
  const [itemPage, setItemPage] = useState(0);
  const itemList = [
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/trousers-1.jpg", price: 32 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 32, disPrice: 48.5 },

    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 33, disPrice: 48.5 },

    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
    { src: "/src/assets/tshirt-1.jpg", price: 34, disPrice: 48.5 },
  ];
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
      {/*mobile homepage sections */}
      <div className="flex flex-col justify-center content-center items-center align-middle w-full md:w-0 md:h-0 bg-gray-100">
        <div className="h-5"></div>
        <h1 className="font-bold text-3xl overflow-y-hidden">Shop</h1>
        <div className="h-5"></div>
        <div className="flex flex-row align-middle justify-center items-center text-center gap-4">
          <Link to={"/"}>
            <p className="text-bold text-xl">Home</p>
          </Link>
          <p className="text-bold text-3xl size-9 overflow-y-hidden">&rArr;</p>
          <p className="text-bold text-xl cursor-pointer">Shop</p>
        </div>
        <div className="h-5"></div>
        <div className="flex flex-row justify-evenly flex-wrap gap-4">
          <Categories
            img={"/src/assets/clothes-1.jpg"}
            title={"JACKETS"}
            itemAmount={8}
          ></Categories>
          <Categories
            img={"/src/assets/trousers-1.jpg"}
            title={"TROUSERS"}
            itemAmount={3}
            fontColor={"black"}
          ></Categories>
          <Categories
            img={"/src/assets/tshirt-1.jpg"}
            title={"TSHIRTS"}
            itemAmount={5}
            fontColor={"black"}
          ></Categories>
          <Categories
            img={"/src/assets/scents-1.jpg"}
            title={"SCENTS"}
            itemAmount={10}
            fontColor={"white"}
          ></Categories>
        </div>
        <div className="h-5"></div>
      </div>
      {/*desktop shop categories*/}
      <div className="flex flex-col  invisible md:visible align-middle w-0 h-0 md:w-full md:h-auto bg-gray-100">
        <div className="h-10"></div>

        <div className="flex flex-row align-middle text-center w-full self-end items-center gap-4">
          <h1 className="font-bold text-3xl w-25 overflow-y-hidden">Shop</h1>
          <div className="lg:w-[75%]  w-[60%]"></div>
          <Link to={"/"}>
            <p className="text-bold text-xl ">Home</p>
          </Link>
          <p className="text-bold text-3xl size-9 overflow-y-hidden">&rArr;</p>
          <p className="text-bold text-xl cursor-pointer ">Shop</p>
        </div>
        <div className="h-10"></div>
        <div className="flex flex-row justify-evenly items-center gap-4">
          <Categories
            img={"/src/assets/clothes-1.jpg"}
            title={"JACKETS"}
            itemAmount={8}
          ></Categories>
          <Categories
            img={"/src/assets/trousers-1.jpg"}
            title={"TROUSERS"}
            itemAmount={3}
            fontColor={"black"}
          ></Categories>
          <Categories
            img={"/src/assets/tshirt-1.jpg"}
            title={"TSHIRTS"}
            itemAmount={5}
            fontColor={"black"}
          ></Categories>
          <Categories
            img={"/src/assets/scents-1.jpg"}
            title={"SCENTS"}
            itemAmount={10}
            fontColor={"white"}
          ></Categories>
        </div>
        <div className="h-10"></div>
      </div>
      {/*mobile product cards*/}
      <div className="md:invisible flex-col md:w-0 md:h-0 w-full justify-center align-middle items-center flex ">
        <div className="h-5 bg-white"></div>
        <p className="text-[1rem] font-bold  text-gray-500">
          Showing all 12 results
        </p>
        <div className="flex flex-row justify-center align-middle items-center gap-4">
          <p>Views: </p>
          <button
            onClick={() => setIsCard(true)}
            className="border-2 bg-black transition-colors delay-100 hover:bg-gray-500 hover:border-gray-500 cursor-pointer border-black rounded-md"
          >
            <Grid2x2
              size={32}
              absoluteStrokeWidth={true}
              strokeWidth={2}
              color="white"
            ></Grid2x2>
          </button>
          <button
            onClick={() => setIsCard(false)}
            className="border-2 bg-black transition-colors delay-100 hover:bg-gray-500 hover:border-gray-500 cursor-pointer border-black rounded-md"
          >
            <Rows4
              size={32}
              absoluteStrokeWidth={true}
              strokeWidth={2}
              color="white"
            ></Rows4>
          </button>
        </div>
        <div className="h-5" id="reload"></div>
        <div className="flex flex-row gap-4 align-middle">
          <select
            name="sort"
            id="sort"
            className="border rounded-md opacity-75 bg-gray-200 align-middle items-center text-black"
          >
            <option value="populariy"> Popularity</option>
            <option value="cheapest"> Low to High</option>
            <option value="most expensive"> High to Low</option>
          </select>
          <button className="bg-sky-500 rounded-md font-bold cursor-pointer transition-colors ease-in-out w-20 h-10 hover:bg-sky-900 text-white">
            Filter
          </button>
        </div>
        <div className="h-5"></div>
        <div className="flex flex-wrap w-[80%] flex-row gap-4 justify-evenly items-center align-middle ">
          {itemList.map((e) => {
            if (
              itemList.indexOf(e) > itemPage + 11 ||
              itemList.indexOf(e) < itemPage
            ) {
              return null;
            }
            if (isCard) {
              return (
                <ProductCard
                  price={e.price}
                  img={e.src}
                  disPrice={e.disPrice}
                  isCard={true}
                ></ProductCard>
              );
            } else {
              return (
                <ProductCard
                  price={e.price}
                  disPrice={e.disPrice}
                ></ProductCard>
              );
            }
          })}
        </div>
        <div className="h-5"></div>
        <div className="flex flex-nowrap gap-0 w-[75%] border-2 border-gray-200 m-1 align-middle justify-center p-[35%] relative z-10 shadow-2xs shadow-gray-400 rounded-md h-10">
          <a href="#reload" className="w-[35%]">
            <button
              onClick={() => setItemPage(0)}
              className="bg-white text-[1rem] border-2 border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer "
            >
              First
            </button>
          </a>
          <a href="#reload" className="w-[10%]">
            <button
              onClick={() => setItemPage(0)}
              className="bg-white text-[1rem] border-2 border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              1
            </button>
          </a>
          <a href="#reload" className="w-[10%]">
            <button
              onClick={() => setItemPage(12)}
              className="bg-white text-[1rem] border-2 border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              2
            </button>
          </a>
          <a href="#reload" className="w-[10%]">
            <button
              onClick={() => setItemPage(24)}
              className="bg-white text-[1rem] border-2 scroll-smooth border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              3
            </button>
          </a>
          <a href="#reload" className="w-[35%]">
            <button
              onClick={() => setItemPage(itemPage + 12)}
              disabled={itemPage === 24 ? true : false}
              className="bg-white text-[1rem] border-2  disabled:bg-gray-400 disabled:cursor-not-allowed disabled:text-white border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              Next
            </button>
          </a>
        </div>
        <div className="h-5"></div>
      </div>
      {/*desktop product cards*/}
      <div className="md:visible flex-row flex-wrap gap-4 align-middle justify-evenly items-center text-center md:w-full md:h-full invisible w-0 h-0  flex ">
        <div className="h-10 w-full"></div>
        <p className="text-[1rem] font-bold text-gray-500">
          Showing all 12 results
        </p>
        <div className="flex flex-row text-center items-center align-middle gap-4">
          <p>Views: </p>
          <button
            onClick={() => setIsCard(true)}
            className="border-2 bg-black transition-colors delay-100 hover:bg-gray-500 hover:border-gray-500 cursor-pointer border-black rounded-md"
          >
            <Grid2x2
              size={32}
              absoluteStrokeWidth={true}
              strokeWidth={2}
              color="white"
            ></Grid2x2>
          </button>
          <button
            onClick={() => setIsCard(false)}
            className="border-2 bg-black transition-colors delay-100 hover:bg-gray-500 hover:border-gray-500 cursor-pointer border-black rounded-md"
          >
            <Rows4
              size={32}
              absoluteStrokeWidth={true}
              strokeWidth={2}
              color="white"
            ></Rows4>
          </button>
        </div>
        <div className="h-5" id="reload"></div>
        <div className="flex flex-row gap-4  align-bottom">
          <select
            name="sort"
            id="sort"
            className="border rounded-md opacity-75 bg-gray-200 align-middle items-center text-black"
          >
            <option value="populariy"> Popularity</option>
            <option value="cheapest"> Low to High</option>
            <option value="most expensive"> High to Low</option>
          </select>
          <button className="bg-sky-500 rounded-md font-bold cursor-pointer transition-colors ease-in-out w-20 h-10 hover:bg-sky-900 text-white">
            Filter
          </button>
        </div>
        <div className="h-10 w-full"></div>
        <div className="flex flex-wrap w-[80%] flex-row justify-evenly gap-4">
          {itemList.map((e) => {
            if (
              itemList.indexOf(e) > itemPage + 11 ||
              itemList.indexOf(e) < itemPage
            ) {
              return null;
            }
            if (isCard) {
              return (
                <ProductCard
                  price={e.price}
                  img={e.src}
                  disPrice={e.disPrice}
                  isCard={true}
                ></ProductCard>
              );
            } else {
              return (
                <ProductCard
                  price={e.price}
                  disPrice={e.disPrice}
                ></ProductCard>
              );
            }
          })}
        </div>
        <div className="h-10 w-full"></div>
        <div className="flex self-center flex-nowrap gap-0 w-[30%] border-2 border-gray-200 m-1 align-middle justify-center  relative z-10 shadow-2xs shadow-gray-400 rounded-md h-10">
          <a href="#reload" className="w-[35%]">
            <button
              onClick={() => setItemPage(0)}
              className="bg-white text-[1rem] border-2 border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer "
            >
              First
            </button>
          </a>
          <a href="#reload" className="w-[10%]">
            <button
              onClick={() => setItemPage(0)}
              className="bg-white text-[1rem] border-2 border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              1
            </button>
          </a>
          <a href="#reload" className="w-[10%]">
            <button
              onClick={() => setItemPage(12)}
              className="bg-white text-[1rem] border-2 border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              2
            </button>
          </a>
          <a href="#reload" className="w-[10%]">
            <button
              onClick={() => setItemPage(24)}
              className="bg-white text-[1rem] border-2 scroll-smooth border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              3
            </button>
          </a>
          <a href="#reload" className="w-[35%]">
            <button
              onClick={() => setItemPage(itemPage + 12)}
              disabled={itemPage === 24 ? true : false}
              className="bg-white text-[1rem] border-2  disabled:bg-gray-400 disabled:cursor-not-allowed disabled:text-white border-gray-200 text-blue-400 w-full h-full font-bold cursor-pointer"
            >
              Next
            </button>
          </a>
        </div>
        <div className="h-10 w-full"></div>
      </div>
      <Bottom></Bottom>
    </>
  );
}
