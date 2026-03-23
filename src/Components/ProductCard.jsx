import { Link } from "react-router-dom";
export default function ProductCard({ img, price, disPrice, isCard }) {
  const rainbowBalls =
    "h-10 flex flex-row justify-center-safe gap-4 align-middle";
  const mainDiv =
    "flex flex-col justify-center p-4 overflow-hidden align-middle  items-center-safe md:max-w-[25%]";
  const imgProp = "object-contain h-[50%] w-full";
  return (
    <>
      <div className={isCard ? "gap-8 " + mainDiv : "gap-6" + mainDiv}>
        <Link to={"/product"}>
          <img className={isCard ? imgProp : "w-0 h-0"} src={img} alt="" />
          <p className="text-black font-bold ">Graphic Design</p>
          <p className="text-green-800 ">English Department</p>
          <div className="flex flex-row justify-center flex-nowrap align-middle gap-3">
            <p className="text-gray-400 line-through">
              {disPrice > 0 ? disPrice + "$" : null}
            </p>
            <p className="text-green-900">{price}$</p>
          </div>
          <div
            className={
              isCard ? "visible " + rainbowBalls : "invisible " + rainbowBalls
            }
          >
            <div className="w-6 h-6 bg-green-600 rounded-full"></div>
            <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
            <div className="w-6 h-6 bg-red-600 rounded-full"></div>
            <div className="w-6 h-6 bg-yellow-600 rounded-full"></div>
          </div>
        </Link>
      </div>
    </>
  );
}
