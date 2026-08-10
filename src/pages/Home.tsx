import React, { useState, useEffect } from "react";

import { useAppDataState } from "../global-state/AppDataContext";
import { DropDown, Loader } from "../components";
const Home = () => {
  const [godowns, setGodowns] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [dateValue, setDateValue] = useState<number>(0);
  const [orderGodown, setOrderGodown] = useState<string>("");

  const { appDataState } = useAppDataState();

  useEffect(() => {
    const godownsData: {
      text: string;
      value: string;
    }[] = [];
    godown.forEach(({ name, id }) => {
      godownsData.push({ text: name, value: `${id}` });
    });
    setGodowns(godownsData);
  }, []);

  const {
    items: itemsDB,
    customers: customersDB,
    stock,
    godown,
    orders,
  } = appDataState;

  const getGodownName = (godownId: string) => {
    const item = godown.find(({ id }) => {
      return id === godownId;
    });
    return item?.name;
  };

  const getDates = (): {
    text: string;
    value: string;
  }[] => {
    const now = new Date();
    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const timestamp = startOfDay.getTime();

    const oneDay = 86400000;
    var currentYear = new Date(new Date().getFullYear(), 0, 1);

    const dataSet = [
      { text: "All", value: "" },
      { text: "Year to Date", value: currentYear.getTime().toString() },
      { text: "Last 30 days", value: (timestamp - oneDay * 30).toString() },
      { text: "Last 7 days", value: (timestamp - oneDay * 7).toString() },
      { text: "Yesterday & Today", value: (timestamp - oneDay).toString() },
      {
        text: "Today",
        value: timestamp.toString(),
      },
    ];
    return dataSet;
  };

  const getItemName = (itemId: string) => {
    const item = itemsDB.find(({ id }) => {
      return id === itemId;
    });
    return item?.itemName;
  };

  const getItemQuantityType = (itemId: string) => {
    const item = itemsDB.find(({ id }) => {
      return id === itemId;
    });
    return item?.quantity;
  };

  const getTotalOrders = () => {
    let totalOrder = 0;
    let derliveredOrder = 0;
    let newOrder = 0;
    let orderTotal = 0;
    let subTotal = 0;
    let cashPayment = 0;
    let onlinePayment = 0;
    let orderBalance = 0;

    const filteredOrder = orders?.filter((order) => {
      return (
        (dateValue > 0 ? order.deliveryDate >= dateValue : true) &&
        (orderGodown != "" ? order.godownId === orderGodown : true)
      );
    });
    //console.log(filteredOrder.length, orderTotal);
    filteredOrder?.forEach((order) => {
      // console.log(
      //   `${getCustomerName(order.customerId)}---- Rs - ${order.orderTotal}`
      // );
      if (order.orderStatus !== "Deleted") {
        totalOrder++;
        if (order.orderStatus === "Delivered")
          derliveredOrder = derliveredOrder + 1;
        if (order.orderStatus === "New") newOrder = newOrder + 1;
        orderTotal = orderTotal + Number(order.orderTotal || 0);
        subTotal = subTotal + Number(order.subTotal || 0);
        cashPayment = cashPayment + Number(order.cashPayment || 0);
        onlinePayment = onlinePayment + Number(order.onlinePayment || 0);
        orderBalance = orderBalance + Number(order.orderBalance || 0);
      }
    });
    return {
      totalOrder,
      derliveredOrder,
      newOrder,
      orderTotal,
      subTotal,
      cashPayment,
      onlinePayment,
      orderBalance,
    };
  };

  const getStock = () => {
    return stock?.filter((item) => {
      return (
        item.quantity < 10 &&
        (orderGodown != "" ? item.godownId === orderGodown : true)
      );
    });
  };

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  });

  const getFilteredOrders = () => {
    const filteredOrder = orders?.filter((order) => {
      return (
        (dateValue > 0 ? order.deliveryDate >= dateValue : true) &&
        (orderGodown != "" ? order.godownId === orderGodown : true)
      );
    });
    return filteredOrder;
  };

  const getCustomerName = (customerId: string) => {
    const item = customersDB.find(({ id }) => {
      return id === customerId;
    });
    return item?.customerName;
  };

  const getOrderNumber = (orderID: string) => {
    // let orderIDString = "";
    return orderID;
    // if (orderID < 9) {
    //   orderIDString = `#00${orderID}`;
    // } else if (orderID > 9 && orderID < 99) {
    //   orderIDString = `#0${orderID}`;
    // } else orderIDString = `#${orderID}`;
    // return orderIDString;
  };

  const tableHead = () => {
    return (
      <thead className="text-xs text-gray-700 uppercase ">
        <tr>
          <th scope="col" className="w-1/3 px-2 py-2">
            Customer
          </th>
          <th scope="col" className="w-1/3 px-2 py-2">
            Date
          </th>
          <th scope="col" className="w-1/3 px-2 py-2">
            Amount
          </th>
        </tr>
      </thead>
    );
  };

  return !(typeof orders === "undefined") ? (
    <div className="w-full p-4 border-2 border-gray-700 border-solid rounded-lg">
      <div className="flex items-center ">
        <div className="flex w-full max-w-xs gap-4 ml-2 mr-2 text-left md:mb-0">
          Date
          <DropDown
            data={getDates()}
            callback={(value) => {
              setDateValue(Number(value));
            }}
          />
          Godown
          <DropDown
            data={[{ text: "All", value: "" }, ...godowns]}
            callback={(value) => {
              setOrderGodown(value);
            }}
          />
        </div>
      </div>

      <div className="flex flex-row w-full gap-2 text-md">
        <div className="flex flex-col w-full gap-4 mt-4 md:flex-row">
          <div className=" flex-col px-2.5 py-0.5 rounded bg-green-900 text-green-300 md:w-1/4 h-20 flex items-center justify-center">
            Total Orders
            <div className="pl-2 text-lg font-bold">
              {getTotalOrders().totalOrder}
            </div>
          </div>
          <div className="flex-col px-2.5 py-0.5 rounded bg-blue-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Delivered Orders{" "}
            <span className="pl-2 text-lg font-bold">
              {getTotalOrders().derliveredOrder}
            </span>
          </div>
          <div className="flex-col px-2.5 py-0.5 rounded bg-yellow-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Orders To Deliver{" "}
            <span className="pl-2 text-lg font-bold">
              {getTotalOrders().newOrder}
            </span>
          </div>
          <div className="flex-col px-2.5 py-0.5 rounded bg-purple-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Total Order{" "}
            <span className="pl-2 text-lg font-bold">
              {formatter.format(getTotalOrders().orderTotal)}
            </span>
          </div>
        </div>

        <div className="flex flex-col w-full gap-4 mt-4 md:flex-row">
          <div className="hidden flex-col px-2.5 py-0.5 rounded bg-green-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Total Order Inc Credit{" "}
            <span className="pl-2 text-lg font-bold">
              {formatter.format(getTotalOrders().subTotal)}
            </span>
          </div>
          <div className="hidden flex-col px-2.5 py-0.5 rounded bg-blue-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Cash Payment{" "}
            <span className="pl-2 text-lg font-bold">
              {formatter.format(getTotalOrders().cashPayment)}
            </span>
          </div>
          <div className="hidden flex-col px-2.5 py-0.5 rounded bg-yellow-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Online Payment{" "}
            <span className="pl-2 text-lg font-bold">
              {formatter.format(getTotalOrders().onlinePayment)}
            </span>
          </div>
          <div className="hidden flex-col px-2.5 py-0.5 rounded bg-purple-900 text-green-300 md:w-1/4 h-20 flex  items-center justify-center">
            Credit Balance{" "}
            <span className="pl-2 text-lg font-bold">
              {formatter.format(getTotalOrders().orderBalance)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col hidden w-full gap-4 mt-4 font-bold text-left text-gray-900 md:flex-row ">
        <div className="w-full md:w-1/3 ">
          <div className="mt-4 text-white">Cash Collection</div>
          <div className="flex flex-col w-full mt-4 bg-red-400 rounded-lg ">
            <table className="w-full text-sm text-left ">
              {tableHead()}
              <tbody>
                {getFilteredOrders()
                  ?.filter((order) => order.cashPayment > 0)
                  ?.map((item) => {
                    return (
                      <tr>
                        <td className="px-2 py-2">
                          {getCustomerName(item.customerId)} -{" "}
                          {getOrderNumber(item.id)}
                        </td>
                        <td className="px-2 py-2">
                          {new Date(item.deliveryDate).toLocaleDateString()}
                        </td>
                        <td className="px-2 py-2">
                          {formatter.format(item.cashPayment || 0)}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="w-full md:w-1/3 ">
          <div className="mt-4 text-white">Online Collection</div>
          <div className="flex flex-col w-full mt-4 bg-red-400 rounded-lg ">
            <table className="w-full text-sm text-left ">
              {tableHead()}
              <tbody>
                {getFilteredOrders()
                  ?.filter((order) => order.onlinePayment > 0)
                  ?.map((item) => {
                    return (
                      <tr>
                        <td className="px-2 py-2">
                          {getCustomerName(item.customerId)} -{" "}
                          {getOrderNumber(item.id)}
                        </td>
                        <td className="px-2 py-2">
                          {new Date(item.deliveryDate).toLocaleDateString()}
                        </td>
                        <td className="px-2 py-2">
                          {formatter.format(item.onlinePayment || 0)}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="w-full md:w-1/3 ">
          <div className="mt-4 text-white">Customer Credit</div>
          <div className="flex flex-col w-full mt-4 bg-red-400 rounded-lg ">
            <table className="w-full text-sm text-left ">
              {tableHead()}
              <tbody>
                {getFilteredOrders()
                  ?.filter((order) => order.orderBalance > 0)
                  ?.map((item) => {
                    return (
                      <tr key={item.id}>
                        <td className="px-2 py-2">
                          {getCustomerName(item.customerId)} -{" "}
                          {getOrderNumber(item.id)}
                        </td>
                        <td className="px-2 py-2">
                          {new Date(item.deliveryDate).toLocaleDateString()}
                        </td>
                        <td className="px-2 py-2">
                          {formatter.format(item.orderBalance || 0)}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {getStock()?.length ? (
        <>
          <div className="mt-4 font-bold text-left">Stock Warnning</div>
          <div className="flex flex-col hidden w-full mt-4 text-gray-500 bg-red-400 rounded-lg">
            <table className="w-full text-sm text-left ">
              <thead className="text-xs text-gray-700 uppercase ">
                <tr>
                  <th scope="col" className="w-1/3 px-2 py-2">
                    Godown
                  </th>
                  <th scope="col" className="w-1/3 px-2 py-2">
                    Item Name
                  </th>
                  <th scope="col" className="w-1/3 px-2 py-2">
                    Quantity
                  </th>
                </tr>
              </thead>
              <tbody>
                {getStock()?.map((item) => {
                  return (
                    <React.Fragment key={item.id}>
                      <tr className={`last:border-b-0 cursor-pointer`}>
                        <td className="w-1/3 px-2 py-2 font-medium text-gray-900 whitespace-nowrap">
                          {getGodownName(item.godownId)}
                        </td>
                        <td className="w-1/3 px-2 py-2 font-medium text-gray-900 whitespace-nowrap">
                          {getItemName(item.itemId)}
                        </td>
                        <td className="w-1/3 px-2 py-2 font-medium text-gray-900 whitespace-nowrap">
                          {item.quantity} {getItemQuantityType(item.itemId)}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </div>
  ) : (
    <Loader />
  );
};
export default Home;
