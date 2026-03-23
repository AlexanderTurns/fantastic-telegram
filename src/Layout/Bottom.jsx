import { useState } from "react";
import { Form } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

export default function Bottom() {
  const [emailData, setEmail] = useState("");
  const [confirm, setConf] = useState("");
  const Handleform = (e) => {
    setConf("");
    e.preventDefault();
    toast("Email submitted!! " + emailData);
    setEmail("");
  };
  const emailInput = (e) => {
    setEmail(e.target.value);
  };

  return (
    <>
      {/*footer mobile*/}
      <div className="flex flex-col bg-gray-200 w-full align-middle justify-center gap-4 md:invisible h-auto md:h-0">
        <h2 className="font-bold text-3xl m-15 align-middle h-10 overflow-y-hidden">
          Bandage
        </h2>
        <div className="flex flex-row flex-wrap gap-10 justify-center">
          <a href="https://www.facebook.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 20 20"
              className="hover:fill-blue-700"
            >
              <path d="M17 1H3c-1.1 0-2 .9-2 2v14c0 1.101.9 2 2 2h7v-7H8V9.525h2v-2.05c0-2.164 1.212-3.684 3.766-3.684l1.803.002v2.605h-1.197c-.994 0-1.372.746-1.372 1.438v1.69h2.568L15 12h-2v7h4c1.1 0 2-.899 2-2V3c0-1.1-.9-2-2-2" />
            </svg>
          </a>
          <a className="hover:fill-pink-400" href="https://www.instagram.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 20 20"
              className="hover:fill-orange-700"
            >
              <path d="M17 1H3c-1.1 0-2 .9-2 2v14c0 1.101.9 2 2 2h14c1.1 0 2-.899 2-2V3c0-1.1-.9-2-2-2M9.984 15.523a5.54 5.54 0 0 0 5.538-5.539c0-.338-.043-.664-.103-.984H17v7.216a.69.69 0 0 1-.693.69H3.693a.69.69 0 0 1-.693-.69V9h1.549c-.061.32-.104.646-.104.984a5.54 5.54 0 0 0 5.539 5.539M6.523 9.984a3.461 3.461 0 1 1 6.922 0a3.461 3.461 0 0 1-6.922 0M16.307 6h-1.615A.694.694 0 0 1 14 5.308V3.691c0-.382.31-.691.691-.691h1.615c.384 0 .694.309.694.691v1.616c0 .381-.31.693-.693.693" />
            </svg>
          </a>
          <a className="hover:fill-blue-400" href="https://www.x.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 20 20"
              className="hover:fill-sky-400"
            >
              <path d="M17.316 6.246q.011.244.011.488c0 4.99-3.797 10.742-10.74 10.742c-2.133 0-4.116-.625-5.787-1.697a7.58 7.58 0 0 0 5.588-1.562a3.78 3.78 0 0 1-3.526-2.621a3.86 3.86 0 0 0 1.705-.065a3.78 3.78 0 0 1-3.028-3.703v-.047a3.8 3.8 0 0 0 1.71.473a3.775 3.775 0 0 1-1.168-5.041a10.72 10.72 0 0 0 7.781 3.945a3.8 3.8 0 0 1-.097-.861a3.773 3.773 0 0 1 3.774-3.773a3.77 3.77 0 0 1 2.756 1.191a7.6 7.6 0 0 0 2.397-.916a3.8 3.8 0 0 1-1.66 2.088a7.6 7.6 0 0 0 2.168-.594a7.6 7.6 0 0 1-1.884 1.953" />
            </svg>
          </a>
        </div>
        <div className="flex flex-col gap-8 bg-white h-auto place-content-baseline justify-between left-2">
          <a className="font-bold text-xl" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            About Us
          </a>
          <a className="text-gray-500 text-md" href="/team">
            Carrier
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="font-bold text-xl" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="font-bold text-xl" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <a className="text-gray-500 text-md" href="">
            Company Info
          </a>
          <div className="flex flex-row w-fit gap-0 border rounded-xl border-amber-200">
            <form action="submit" onSubmit={Handleform}>
              <input
                className="h-13 w-fill bg-gray-100"
                placeholder="  Your Email"
                type="email"
                id="email"
                required={true}
                onChange={emailInput}
                value={emailData}
              />
              <button
                type="submit"
                className="h-13 w-auto font-bold bg-blue-400 transform delay-200 text-white cursor-pointer hover:text-blue-400 hover:bg-white"
              >
                Subscribe
              </button>
              <ToastContainer />
            </form>
          </div>
          <div>{confirm}</div>
          <div className="h-5"></div>
        </div>
      </div>
      {/*footer desktop*/}
      <div className="flex flex-row bg-gray-200 md:w-full w-0 h-0 align-middle justify-center gap-[50vw] md:visible items-center invisible md:h-30">
        <h2 className="font-bold text-3xl align-middle h-10 overflow-y-hidden">
          Bandage
        </h2>
        <div className="flex flex-row flex-wrap gap-10 justify-center">
          <a href="https://www.facebook.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 20 20"
              className="hover:fill-blue-700"
            >
              <path d="M17 1H3c-1.1 0-2 .9-2 2v14c0 1.101.9 2 2 2h7v-7H8V9.525h2v-2.05c0-2.164 1.212-3.684 3.766-3.684l1.803.002v2.605h-1.197c-.994 0-1.372.746-1.372 1.438v1.69h2.568L15 12h-2v7h4c1.1 0 2-.899 2-2V3c0-1.1-.9-2-2-2" />
            </svg>
          </a>
          <a className="hover:fill-pink-400" href="https://www.instagram.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 20 20"
              className="hover:fill-orange-700"
            >
              <path d="M17 1H3c-1.1 0-2 .9-2 2v14c0 1.101.9 2 2 2h14c1.1 0 2-.899 2-2V3c0-1.1-.9-2-2-2M9.984 15.523a5.54 5.54 0 0 0 5.538-5.539c0-.338-.043-.664-.103-.984H17v7.216a.69.69 0 0 1-.693.69H3.693a.69.69 0 0 1-.693-.69V9h1.549c-.061.32-.104.646-.104.984a5.54 5.54 0 0 0 5.539 5.539M6.523 9.984a3.461 3.461 0 1 1 6.922 0a3.461 3.461 0 0 1-6.922 0M16.307 6h-1.615A.694.694 0 0 1 14 5.308V3.691c0-.382.31-.691.691-.691h1.615c.384 0 .694.309.694.691v1.616c0 .381-.31.693-.693.693" />
            </svg>
          </a>
          <a className="hover:fill-blue-400" href="https://www.x.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 20 20"
              className="hover:fill-sky-400"
            >
              <path d="M17.316 6.246q.011.244.011.488c0 4.99-3.797 10.742-10.74 10.742c-2.133 0-4.116-.625-5.787-1.697a7.58 7.58 0 0 0 5.588-1.562a3.78 3.78 0 0 1-3.526-2.621a3.86 3.86 0 0 0 1.705-.065a3.78 3.78 0 0 1-3.028-3.703v-.047a3.8 3.8 0 0 0 1.71.473a3.775 3.775 0 0 1-1.168-5.041a10.72 10.72 0 0 0 7.781 3.945a3.8 3.8 0 0 1-.097-.861a3.773 3.773 0 0 1 3.774-3.773a3.77 3.77 0 0 1 2.756 1.191a7.6 7.6 0 0 0 2.397-.916a3.8 3.8 0 0 1-1.66 2.088a7.6 7.6 0 0 0 2.168-.594a7.6 7.6 0 0 1-1.884 1.953" />
            </svg>
          </a>
        </div>
      </div>
      <div className="flex align-middle justify-center-safe invisible md:visible w-0 h-0 md:h-auto md:w-full">
        <table className="table-fixed border-separate border-spacing-10 text-gray-700">
          <tr className="text-black">
            <th>
              <a href="">Company Info</a>
            </th>
            <th>
              <a href="">Company Info</a>
            </th>
            <th>
              <a href="">Company Info</a>
            </th>
            <th>
              <a href="">Company Info</a>
            </th>
          </tr>
          <tr>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="/team">We are hiring</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
            <td>
              <a href="">About Us</a>
            </td>
          </tr>
        </table>

        <div className="flex flex-col justify-center text-center items-center">
          <p className="font-bold h-10" href="">
            Get in Touch
          </p>
          <div className="flex flex-row gap-0 border rounded-xl border-amber-200">
            <form action="submit" onSubmit={Handleform}>
              <input
                className="h-13 bg-gray-100"
                placeholder="  Your Email"
                type="email"
                id="email"
                required={true}
                onChange={emailInput}
                value={emailData}
              />
              <button
                type="submit"
                className="h-13 w-20 font-bold bg-blue-400 transform delay-200 text-white cursor-pointer hover:text-blue-400 hover:bg-white"
              >
                Subscribe
              </button>
            </form>
          </div>
          <ToastContainer />
          <p>{confirm}</p>
        </div>
      </div>
      <div className="w-full md:h-15 h-25 bg-gray-100 relative">
        <p className="text-gray-500 text-2xl absolute left-[15%] top-[35%]">
          Made love from Turkey
        </p>
      </div>
    </>
  );
}
