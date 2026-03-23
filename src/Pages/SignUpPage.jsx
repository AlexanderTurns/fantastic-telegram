import axios from "axios";
import { useForm } from "react-hook-form";
import { use, useEffect, useState } from "react";
import { ChevronRight, RefreshCw } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Bottom from "/src/Layout/Bottom.jsx";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUser } from "../Redux/Actions/clientActions.js";
const instance = axios.create({
  baseURL: " https://workintech-fe-ecommerce.onrender.com",
  timeout: 1000,
});

export default function SignUpPage() {
  const [loading, setLoad] = useState(false);
  const [che, setCheck] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role_id: 0,
    },
  });
  function customerCheck() {
    che ? setCheck(false) : setCheck(true);
  }
  useEffect(() => {
    if (che) {
      setValue("role_id", 0);
      setValue("store", undefined);
    } else {
      setValue("role_id", 1);
    }
  }, [che]);
  function delay(time) {
    return new Promise((resolve) => setTimeout(resolve, time));
  }

  const onSubmit = async (data) => {
    setLoad(true);
    const { confirmPassword, ...payload } = data;
    if (che) {
      delete payload.store;
    }
    console.log(payload);

    instance
      .post("/signup", payload)
      .then(() => {
        toast("Sign In Successful");
        console.log("success");
        dispatch(() => setUser(payload.client));
        delay(1000);
        navigate("/");
      })
      .catch((e) => {
        toast("Sign In Insuccessful");
        console.log(e);
      })
      .finally(() => {
        console.log("finished");
        setLoad(false);
      });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />
      <div className="flex flex-col justify-center flex-wrap text-center align-middle items-center w-full h-auto bg-gray-200">
        <div className="h-10 w-full"></div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-[60%] h-auto flex flex-col flex-wrap gap-7.5 align-middle items-center justify-center rounded-md bg-white"
        >
          <div className="h-7.5"></div>
          <div className="h-10 text-2xl m-5 font-bold w-full flex flex-row flex-wrap justify-center align-middle items-center">
            <Link to={"/"}>Home</Link>
            <ChevronRight size={32} />
            Sign In
          </div>
          <div className="w-full flex flex-col align-middle justify-center items-center">
            <input
              className="border h-10 rounded-md"
              placeholder="  Name"
              type="text"
              id="firstName"
              {...register("name", {
                required: true,
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
            />
            {errors.name && (
              <p className="text-red-400">{errors.name.message}</p>
            )}
          </div>

          <div className="w-full flex flex-col align-middle justify-center items-center relative">
            <input
              className="border h-10 rounded-md"
              type="email"
              placeholder="  Email"
              id="email"
              {...register("email", {
                required: true,
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                  message: "Please enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-400 w-[50%]">{errors.email.message}</p>
            )}
          </div>
          <div className="w-full flex flex-col align-middle justify-center items-center relative ">
            <input
              className="border h-10 rounded-md"
              placeholder="  Password"
              type="password"
              id="password"
              {...register("password", {
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must be at least 8 characters and include at least one lowercase, one uppercase, one number, and one special character",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-400 w-[60%]">{errors.password.message}</p>
            )}
          </div>
          <div className="w-full flex flex-col align-middle justify-center items-center relative gap-4">
            <input
              className="border h-10 rounded-md"
              placeholder="  Password (Again)"
              type="password"
              id="confirmPassword"
              {...register("confirmPassword", {
                required: "Please confirm password",
                validate: (value) =>
                  value === password.value || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <p className="text-red-400">{errors.confirmPassword.message}</p>
            )}
          </div>

          <div className="w-full flex flex-row flex-wrap align-middle justify-center content-center items-center relative gap-4 h-auto">
            <input
              type="radio"
              id="customer"
              className="peer"
              checked={che}
              onClick={customerCheck}
            />
            <label htmlFor="customer">Customer</label>
            <input
              type="radio"
              id="store"
              checked={!che}
              onClick={customerCheck}
            />
            <label htmlFor="customer">Store</label>
            <div className="w-full peer-checked:invisible peer-checked:h-0 flex items-center justify-center align-middle flex-col h-auto gap-4">
              <div className="w-full flex flex-col align-middle justify-center items-center relative gap-4">
                <input
                  disabled={che}
                  type="text"
                  className="border h-10 rounded-md"
                  placeholder="  Company Name"
                  id="company"
                  {...register("store.name", {
                    required: che ? false : "Company name required",
                    minLength: {
                      value: 3,
                      message: "Company name should be at least 3 characters",
                    },
                  })}
                />
                {errors.store?.name && (
                  <p className="text-red-400">{errors.store?.name.message}</p>
                )}
              </div>
              <div className="w-full flex flex-col align-middle justify-center items-center relative gap-4">
                <input
                  disabled={che}
                  type="text"
                  className="border h-10 rounded-md"
                  placeholder="   Company Phone"
                  id="storePhone"
                  {...register("store.phone", {
                    required: che ? false : "Store phone is required",
                    pattern: {
                      value: /^(\+90|0)?[0-9]{10}$/,
                      message:
                        "Please enter a valid Turkish phone number (e.g., 05321234567 or +905321234567)",
                    },
                  })}
                />
                {errors.store?.phone && (
                  <p className="text-red-400">{errors.store?.phone.message}</p>
                )}
              </div>
              <div className="w-full flex flex-col align-middle justify-center items-center relative gap-4">
                <input
                  disabled={che}
                  type="text"
                  className="border h-10 rounded-md"
                  placeholder="   Store Tax ID"
                  id="taxNo"
                  {...register("store.tax_no", {
                    required: che ? false : "Tax ID is required",
                    pattern: {
                      value: /^T\d{4}V\d{6}$/,
                      message:
                        "Tax ID must match pattern TXXXXVXXXXXX (X = digit)",
                    },
                  })}
                />
                {errors.store?.tax_no && (
                  <p className="text-red-400">{errors.store?.tax_no.message}</p>
                )}
              </div>
              <div className="w-full flex flex-col align-middle justify-center items-center relative gap-4">
                <input
                  disabled={che}
                  type="text"
                  className="border h-10 rounded-md"
                  placeholder="   Store IBAN"
                  id="bankAccount"
                  {...register("store.bank_account", {
                    required: che ? false : "IBAN is required",
                    pattern: {
                      value: /^TR[0-9]{24}$/,
                      message:
                        "Please enter a valid Turkish IBAN (TR followed by 24 digits)",
                    },
                  })}
                />
                {errors.store?.bank_account && (
                  <p className="text-red-400">
                    {errors.store?.bank_account.message}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col align-middle justify-center items-center relative gap-4 h-20">
            <button
              type="submit"
              disabled={loading}
              className="border flex flex-row h-10 justify-end-safe relative gap-4 align-middle items-center border-blue-500 md:w-[20%] w-[50%] disabled:cursor-not-allowed self-center cursor-pointer rounded-md bg-blue-300 text-white font-bold z-10 shadow-md hover:bg-blue-600 hover:scale-145  transition ease-in-out"
            >
              <p className="absolute top-[15%] left-[35%]">Submit</p>
              <RefreshCw
                className={
                  loading
                    ? "animate-spin"
                    : "invisible w-0 h-0 m-0 p-0 stroke-0 size-0"
                }
              />
            </button>
          </div>
          <div className="h-10 w-full"></div>
        </form>
      </div>
      <div className="h-30 w-full bg-gray-200"></div>
      <Bottom></Bottom>
    </>
  );
}
