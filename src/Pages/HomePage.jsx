import Navbar from "../Layout/Navbar.jsx";
import Header from "../Layout/Header.jsx";
import Footer from "../Layout/Footer.jsx";
import Bottom from "../Layout/Bottom.jsx";
import "../tw.css";
export default function HomePage() {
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
      <Footer></Footer>
      <Bottom></Bottom>
    </>
  );
}
