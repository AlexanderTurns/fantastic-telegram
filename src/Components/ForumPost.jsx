export default function ForumPost({ tag1, tag2, tag3 }) {
  return (
    <>
      <div className="flex flex-col flex-wrap md:max-h-[55vw] m-4 text-wrap gap-4 md:w-[25vw] w-fit justify-center-safe align-middle items-center-safe shadow-2xl rounded-2xl">
        <img
          className="md:w-full md:max-h-[40vw] md:h-auto w-full h-[65vw]"
          src="/src/assets/forum img.jpg"
          alt=""
        />
        <div className="flex flex-row gap-4 text-center text-[0.75rem]">
          <p className="text-blue-400">{tag1}</p>
          <p className="text-green-400">{tag2}</p>
          <p className="text-amber-400">{tag3}</p>
        </div>
        <h3>L'hopital </h3>
        <p className="max-w-[75vw] text-center">
          We focus on Cell padding is the space between the cell edges and the
          cell content.By default the padding is set to 0.
        </p>
        <button className="hover:cursor-pointer text-gray-500 text-xl">
          Learn more &#8658;
        </button>
      </div>
    </>
  );
}
