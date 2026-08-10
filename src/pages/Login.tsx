import { useEffect, useState } from "react";

import { SecondaryButton } from "../components";

import { useAppDataState } from "../global-state/AppDataContext";

import UseLoginFetch from "../hooks/useLoginFetch";

const Login = () => {
  // local state
  const [callAPI, setcallAPI] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>("");
  const [passWord, setPassWord] = useState<string>("");

  const { appDataState, setappDataState } = useAppDataState();

  const [loading, data] = UseLoginFetch({
    postData: { userName, passWord },
    trigger: callAPI,
  });
  useEffect(() => {
    if (!loading) {
      setcallAPI(false);
      if (data) {
        setappDataState({ ...appDataState, loggedUser: data });
        window.location.href = "/";
      } else {
        console.log("invalid login");
      }
    }
  }, [loading]);

  return (
    <div className="w-full h-full border-2 border-gray-700 border-solid rounded-lg ">
      <div className="flex items-center justify-center mt-6">
        <section className="">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
            Billing App
          </h1>
          <div className="flex items-center justify-center px-6 py-8 mx-auto align-middle lg:py-0">
            <div className="w-full bg-gray-800 border border-gray-700 rounded-lg shadow md:mt-0 sm:max-w-md xl:p-0">
              <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                <h1 className="text-xl font-bold leading-tight tracking-tight text-white md:text-2xl">
                  Sign in to your account
                </h1>
                <div className="space-y-4 md:space-y-6">
                  <div className="text-left ">
                    <label
                      htmlFor="app-login-name"
                      className="block mb-2 text-sm font-medium text-white"
                    >
                      App login name
                    </label>
                    <input
                      type="text"
                      name="app-login-name"
                      id="app-login-name"
                      className=" border border-gray-300sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500"
                      placeholder=""
                      autoComplete="off"
                      onChange={(e) => {
                        setUserName(e.target.value);
                      }}
                    />
                  </div>
                  <div className="text-left ">
                    <label
                      htmlFor="password"
                      className="block mb-2 text-sm font-medium text-white"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      id="app-password"
                      placeholder=""
                      onChange={(e) => {
                        setPassWord(e.target.value);
                      }}
                      className=" border border-gray-300sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <SecondaryButton
                    disabled={userName == "" || passWord == ""}
                    type="submit"
                    onClick={() => setcallAPI(true)}
                  >
                    Sign in
                  </SecondaryButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
export default Login;
