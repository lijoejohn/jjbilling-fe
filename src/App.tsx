import { useEffect, useState } from "react";

import { Routes, Route, Link, useLocation } from "react-router-dom";
import axios from "axios";

import Login from "./pages/Login";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import Delivery from "./pages/Delivery";
import Stock from "./pages/Stock";
import Home from "./pages/Home";
import Items from "./pages/Items";

import { ErrorBoundary, Loader } from "./components";
import { useAppDataState } from "./global-state/AppDataContext";
import { BaseURL } from "./constants";

function App() {
  const [userLogged, setUserLogged] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [userType, setUserType] = useState<string>();
  const { appDataState, setappDataState } = useAppDataState();
  const { loggedUser } = appDataState;
  const [activeRoute, setActiveRoute] = useState<string>("");

  const location = useLocation();

  useEffect(() => {
    setActiveRoute(window.location.pathname);
  }, [location]);

  useEffect(() => {
    setUserLogged(
      !(
        typeof loggedUser === "undefined" ||
        !loggedUser ||
        !loggedUser.id ||
        loggedUser.id === ""
      )
    );
    if (
      !(
        typeof loggedUser === "undefined" ||
        !loggedUser ||
        !loggedUser.id ||
        loggedUser.id === ""
      )
    ) {
      const config = {
        headers: { Authorization: `Bearer ${loggedUser.token}` },
      };
      axios.get(`${BaseURL}/config`, config).then((response) => {
        setappDataState({ ...appDataState, ...response.data });
        setLoading(true);
      });
    }
    setUserType(loggedUser?.userType);
  }, []);

  const logOut = () => {
    setappDataState({
      ...appDataState,
      loggedUser: {
        id: "",
        name: "",
        userType: "",
        userName: "",
        time: "",
        token: "",
      },
    });
    window.location.reload();
  };

  const AppPages = () => {
    return (
      <Routes>
        <Route
          path="/"
          element={userType === "admin" ? <Home /> : <Orders />}
        />
        {userType === "admin" ? (
          <Route path="customers" element={<Customers />} />
        ) : null}
        <Route path="orders" element={<Orders />} />
        <Route path="delivery" element={<Delivery />} />
        {userType === "admin" ? (
          <Route path="stock" element={<Stock />} />
        ) : null}
        {userType === "admin" ? (
          <Route path="items" element={<Items />} />
        ) : null}
      </Routes>
    );
  };
  return (
    <ErrorBoundary>
      <div className="w-full min-h-screen p-2 bg-gray-900">
        {userLogged && loading ? (
          <>
            <nav className="bg-gray-900 border-gray-200 ">
              <div className="flex flex-wrap items-center justify-between p-2 mx-auto max-w-screen">
                <div className="block w-auto " id="navbar-default">
                  <ul className="flex p-0 mt-0 space-x-4 text-xs font-medium text-left bg-gray-900 border-0 sm:text-base md:text-base">
                    {/* <li className="ml-0 mr-0 text-left ">
                      <Link
                        className={`${
                          activeRoute === "/" && "font-bold"
                        } block p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded`}
                        to="/"
                      >
                        Home
                      </Link>
                    </li> */}
                    <li className="ml-0 mr-0 text-left ">
                      <Link
                        className={`${
                          activeRoute === "/orders" && "font-bold"
                        } block p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded`}
                        to="/orders"
                      >
                        Sale
                      </Link>
                    </li>
                    <li className="m-0 text-left ">
                      <Link
                        className={`${
                          activeRoute === "/delivery" && "font-bold"
                        } block p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded`}
                        to="/delivery"
                      >
                        Delivery
                      </Link>
                    </li>
                    {userType === "admin" && (
                      <li className="m-0 text-left ">
                        <Link
                          className={`${
                            activeRoute === "/stock" && "font-bold"
                          } block p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded`}
                          to="/stock"
                        >
                          Stock
                        </Link>
                      </li>
                    )}
                    {userType === "admin" && (
                      <li className="m-0 text-left ">
                        <Link
                          className={`${
                            activeRoute === "/items" && "font-bold"
                          } block p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded`}
                          to="/items"
                        >
                          Items
                        </Link>
                      </li>
                    )}
                    {userType === "admin" && (
                      <li className="m-0 text-left ">
                        <Link
                          className={`${
                            activeRoute === "/customers" && "font-bold"
                          } block p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded`}
                          to="/customers"
                        >
                          Customers
                        </Link>
                      </li>
                    )}
                    <li className="m-0 text-right ">
                      <div className="p-0 py-2 pl-0.5 pr-0.5 text-white bg-transparent border-0 rounded font-bold">
                        <span className="">{loggedUser.name} : </span>
                        <span
                          className="cursor-pointer "
                          onClick={() => logOut()}
                        >
                          Logout
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
            {userLogged && AppPages()}
          </>
        ) : (
          userLogged && <Loader />
        )}
        {!userLogged && <Login />}
      </div>
    </ErrorBoundary>
  );
}

export default App;
