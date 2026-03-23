import { useEffect, useRef, useState } from "react";
import image1 from "../assets/carousel-large.png";
import image2 from "../assets/land-o-lakes-inc-D43JYb0yTKU-unsplash.jpg";
import image3 from "../assets/carousel 1.png";
import buttonImgPrev from "../assets/text=true, icon=true, rounded=true, ourlined=false, icon-left=false, dropdown=false, previous=true, next=false.png";
import buttonImgNext from "../assets/text=true, icon=true, rounded=true, ourlined=false, icon-left=true, dropdown=false, previous=false, next=true.png";
import "./twc.css";
import EditorsChoice from "../Components/EditorsChoice";
import ProductCard from "../Components/ProductCard";
import ForumPost from "../Components/ForumPost";
import { Link } from "react-router-dom";
export default function Footer() {
  const commercials = [image1, image2];
  const [adNum, setAdNum] = useState(0);
  function nextAd() {
    if (adNum > commercials.length - 2) {
      setAdNum(0);
    } else {
      setAdNum(adNum + 1);
    }
  }
  function preAd() {
    if (adNum === 0) {
      setAdNum(commercials.length - 1);
    } else {
      setAdNum(adNum - 1);
    }
  }

  return (
    <>
      {/*mobile commercial slides*/}
      <div className="flex justify-center-safe me-4 p-0 w-full h-auto overflow-y-hidden overflow-clip visible md:invisible md:w-0 md:h-0 relative">
        <img src="src\assets\carousel 1.png" alt="" className="w-full h-auto" />
        <button
          onClick={preAd}
          className="absolute top-[48%] left-[10%] opacity-20 hover:opacity-100 cursor-pointer hover:font-bold"
        >
          <img src={buttonImgPrev} className="h-14 w-[12vw]" alt="" />
        </button>
        <button
          onClick={nextAd}
          className="absolute top-[48%] left-[80%] opacity-20 hover:opacity-100 cursor-pointer hover:font-bold "
        >
          <img src={buttonImgNext} className="h-14 w-[12vw]" alt="" />
        </button>
      </div>
      {/*desktop commercial slides*/}
      <div className="m-0 p-0 w-0 h-0 overflow-y-hidden invisible md:visible md:w-full md:h-auto relative">
        <img src={commercials[adNum]} alt="" className="max-h-auto w-full" />
        <button
          onClick={preAd}
          className="absolute top-[40%] left-[2%] cursor-pointer opacity-5 hover:opacity-100"
        >
          <img src={buttonImgPrev} className="h-14 w-[12vw]" alt="" />
        </button>
        <button
          onClick={nextAd}
          className="absolute top-[40%] left-[90%] cursor-pointer opacity-5 hover:opacity-100 "
        >
          <img src={buttonImgNext} className="h-14 w-[15vw]" alt="" />
        </button>
      </div>
      {/*mobile editor's choice*/}
      <div className="flex flex-col m-0 p-0 md:h-0 flex-wrap justify-center-safe align-middle md:invisible w-full md:w-0 text-center bg-stone-50 gap-16">
        <p className="text-3xl font-bold text-black font-sans overflow-hidden">
          Editor's Pick
        </p>
        <p className="text-xl text-gray-600 self-center-safe font-sans w-[30vw]">
          Problems trying to resolve the conflict between
        </p>
        <EditorsChoice img={image3} title="WOMEN"></EditorsChoice>
        <EditorsChoice img={image3} title="MEN"></EditorsChoice>
        <EditorsChoice img={image3} title="KIDS"></EditorsChoice>
        <EditorsChoice img={image3} title="ACCESSORIES"></EditorsChoice>
      </div>
      {/*desktop editor's choice*/}
      <div className="md:m-4 invisible justify-center-safe align-middle md:visible flex flex-col md:w-full">
        <p className="text-3xl font-bold self-center-safe text-black font-sans overflow-hidden">
          Editor's Pick
        </p>
        <p className="text-xl text-gray-600 self-center-safe font-[noto-sans] w-[30vw]">
          Problems trying to resolve the conflict between
        </p>
      </div>
      <div className="flex flex-row gap-10 justify-center-safe w-0 h-0 md:w-full md:h-auto invisible md:visible">
        <EditorsChoice img={image3} title={"WOMEN"}></EditorsChoice>
        <EditorsChoice img={image3} title={"MEN"}></EditorsChoice>
        <EditorsChoice img={image3} title={"KIDS"}></EditorsChoice>
        <EditorsChoice img={image3} title={"ACCESSORIES"}></EditorsChoice>
      </div>
      {/*Featured products mobile*/}
      <div className="flex md:invisible md:w-0 md:h-0 visible flex-wrap text-center flex-col w-full h-auto m-0 p-0 place-content-center-safe place-items-center-safe">
        <p className="text-gray-400 text-2xl h-auto p-4">Featured Products</p>
        <p className="text-black text-3xl font-bold h-auto p-4 m-4 overflow-hidden">
          Best Seller Products
        </p>
        <div className="flex flex-col justify-center w-[80%] flex-wrap">
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
        </div>
      </div>
      {/*Featured products desktop*/}
      <div className="flex md:visible md:w-full md:h-auto invisible flex-wrap flex-col w-0 h-0 m-0 p-0 place-content-center-safe place-items-center-safe">
        <p className="text-gray-400 text-2xl h-auto p-4">Featured Products</p>
        <p className="text-black text-3xl font-bold h-auto p-4 overflow-hidden">
          Best Seller Products
        </p>
        <div className="flex flex-row justify-evenly gap-4 flex-wrap">
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
          <ProductCard
            img={image3}
            price={8.64}
            disPrice={18.24}
            isCard={true}
          ></ProductCard>
        </div>
      </div>
      {/*commercial slides 2 mobile */}
      <div className="flex justify-center-safe me-4 p-0 w-full h-auto overflow-y-hidden overflow-clip visible md:invisible md:w-0 md:h-0 relative">
        <img
          src="/src/assets/carousel 2 small.png"
          alt=""
          className="w-full h-auto"
        />
        <button
          onClick={preAd}
          className="absolute top-[45%] left-[10%] opacity-20 hover:opacity-100 cursor-pointer hover:font-bold"
        >
          <img src={buttonImgPrev} className="h-14 w-[12vw]" alt="" />
        </button>
        <button
          onClick={nextAd}
          className="absolute top-[45%] left-[80%] opacity-20 hover:opacity-100 cursor-pointer hover:font-bold "
        >
          <img src={buttonImgNext} className="h-14 w-[12vw]" alt="" />
        </button>
      </div>
      {/*commercial slides 2 desktop*/}
      <div className="m-0 p-0 w-0 h-0 overflow-y-hidden invisible md:visible md:w-full md:h-auto relative">
        <img
          src="/src/assets/carousel 2.png"
          alt=""
          className="max-h-auto w-full"
        />
        <button
          onClick={preAd}
          className="absolute top-[53%] left-[2%] cursor-pointer opacity-5 hover:opacity-100"
        >
          <img src={buttonImgPrev} className="h-14 w-[12vw]" alt="" />
        </button>
        <button
          onClick={nextAd}
          className="absolute top-[53%] left-[90%] cursor-pointer opacity-5 hover:opacity-100 "
        >
          <img src={buttonImgNext} className="h-14 w-[15vw]" alt="" />
        </button>
      </div>
      {/*buy now commercial mobile*/}
      <div className="flex m-4 flex-col gap-4 visible md:invisible items-center-safe text-wrap md:w-0 md:h-0 w-full text-center align-middle font-noto">
        <p className="text-gray-300 text-xl">SUMMER 2020</p>
        <p className="text-black text-2xl">Part of the Neural Universe</p>
        <p className="text-gray-700 text-xl self-center-safe place-self-center-safe">
          We know how large objects will act, but things on a small scale
        </p>
        <Link to={"/shop"}>
          <button className="cursor-pointer inset-shadow-sm inset-shadow-white bg-blue-500 text-white w-[30vw] h-[7.5vw] rounded-xl transition delay-200 hover:bg-white hover:text-blue-500 border hover:border-sky-500">
            Buy Now
          </button>
        </Link>
        <button className="cursor-pointer inset-shadow-sm inset-shadow-indigo-500 text-blue-500 transition delay-200 bg-white w-[30vw] h-[7.5vw] rounded-xl hover:bg-blue-600 hover:text-white">
          Learn More
        </button>
        <img
          className="object-cover w-[75vw] h-[65vw]"
          src="/src/assets/summer-people.jpg"
          alt=""
        />
      </div>
      {/*buy now commercial desktop*/}
      <div className="flex flex-row md:w-full justify-evenly w-0 m-0 p-0 h-0 md:h-auto invisible md:visible items-center-safe align-middle">
        <img
          className="object-cover w-[35vw] h-[25vw]"
          src="/src/assets/summer-people.jpg"
          alt=""
        />
        <div className="flex m-4 flex-col gap-4 invisible md:visible items-center-safe text-wrap md:w-auto md:h-auto w-0 h-0 text-center align-middle font-noto">
          <p className="text-gray-300 text-xl">SUMMER 2020</p>
          <p className="text-black text-4xl font-bold overflow-y-hidden">
            Part of the Neural Universe
          </p>
          <p className="text-gray-700 text-xl self-center-safe place-self-center-safe">
            We know how large objects will act, but things on a small scale
          </p>
          <Link to={"/shop"}>
            <button className="cursor-pointer inset-shadow-sm inset-shadow-white bg-blue-500 text-white w-[10vw] h-[3.5vw] rounded-xl transition delay-200 hover:bg-white hover:text-blue-500 border hover:border-sky-500">
              Buy Now
            </button>
          </Link>
          <button className="cursor-pointer inset-shadow-sm inset-shadow-indigo-500 text-blue-500 transition delay-200 bg-white w-[10vw] h-[3.5vw] rounded-xl hover:bg-blue-600 hover:text-white">
            Learn More
          </button>
        </div>
      </div>
      {/*forum posts mobile*/}
      <div className="flex flex-col justify-evenly align-middle items-center-safe text-wrap text-center visible md:invisible md:w-0 md:h-0 w-full h-auto gap-4">
        <div className="h-10"></div>
        <p className="text-blue-500 font-bold text-2xl opacity-90">
          Practice Advice
        </p>
        <p className="text-black font-bold text-3xl overflow-y-hidden">
          Featured Posts
        </p>
        <p className="text-gray-500 font-bold opacity-90">
          Problems trying to resolve the conflict between
        </p>
        <ForumPost tag1={"Google"} tag2={"Trending"} tag3={"New"}></ForumPost>
        <ForumPost tag1={"Google"} tag2={"Trending"} tag3={"New"}></ForumPost>
        <ForumPost tag1={"Google"} tag2={"Trending"} tag3={"New"}></ForumPost>
        <div></div>
      </div>
      {/*forum posts desktop*/}

      <div className="flex flex-col justify-evenly align-middle items-center-safe text-wrap text-center invisible md:visible md:w-full md:h-auto w-0 h-0 gap-4">
        <div className="h-10"></div>
        <p className="text-blue-500 font-bold text-2xl opacity-90">
          Practice Advice
        </p>
        <p className="text-black font-bold text-3xl overflow-y-hidden">
          Featured Posts
        </p>
        <p className="text-gray-500 font-bold opacity-90">
          Problems trying to resolve the conflict between
        </p>
        <div className="flex flex-row gap-16 justify-evenly m-4 items-center-safe align-middle h-[55vw]">
          <div></div>
          <ForumPost tag1={"Google"} tag2={"Trending"} tag3={"New"}></ForumPost>
          <ForumPost tag1={"Google"} tag2={"Trending"} tag3={"New"}></ForumPost>
          <ForumPost tag1={"Google"} tag2={"Trending"} tag3={"New"}></ForumPost>
          <div></div>
        </div>
      </div>
    </>
  );
}
