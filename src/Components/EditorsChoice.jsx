import "../Layout/twc.css";
export default function EditorsChoice({ img, title }) {
  return (
    <>
      <button className="relative flex w-auto justify-center-safe m-10 md:w-[20vw] h-auto cursor-pointer pointer-events-none">
        <img
          src={img}
          alt=""
          className="w-fit h-auto m-3 p-4 pointer-events-auto hover:border-4 transition duration-1000 hover:border-cyan-800"
        />
        <div className="absolute top-[75%] left-[15%] bg-white font-bold text-2xl">
          {title}
        </div>
      </button>
    </>
  );
}
