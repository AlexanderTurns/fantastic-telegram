export default function Categories({ img, title, itemAmount, fontColor }) {
  return (
    <>
      <div className="relative flex w-[70%]  overflow-y-hidden transition-[width] ease-in-out hover:w-[75%] border-0 border-cyan-600 hover:border-4">
        <div></div>
        <button className="cursor-pointer w-full">
          <img src={img} alt="" className="object-cover h-70 w-full" />
          <div className="absolute top-[50%] text-bold text-white left-[35%] flex flex-col gap-4 text-center align-middle justify-center">
            <p className={"text-2xl text-" + fontColor}>{title}</p>
            <p className={"text-xl text-" + fontColor}>{itemAmount} items</p>
          </div>
        </button>
        <div></div>
      </div>
    </>
  );
}
