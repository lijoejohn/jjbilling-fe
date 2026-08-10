import React, { useEffect, useState } from "react";
import axios from "axios";
import dateFormat from "dateformat";
import { compare } from "../helpers/common";
import { useAppDataState } from "../global-state/AppDataContext";
import {
  SecondaryButton,
  Loader,
  DropDown,
  Icon,
  Notification,
} from "../components";
import { BaseURL } from "../constants";

const Delivery = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const [orderStatus, setOrderStatus] = useState<string>("New");

  const [orderGodown, setOrderGodown] = useState<string>("");

  const [orderCust, setOrderCust] = useState<string>("");

  const [orderState, setOrderState] = useState<any>({});

  const [showOrder, setShowOrder] = useState<boolean>(false);

  const [itemsPricked, setItemsPricked] = useState<boolean>(true);

  const [godowns, setGodowns] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [customers, setCustomers] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const { appDataState, setappDataState } = useAppDataState();
  const {
    customers: customersDB,
    stock,
    godown,
    loggedUser,
    orders,
  } = appDataState;

  const config = {
    headers: { Authorization: `Bearer ${loggedUser.token}` },
  };

  useEffect(() => {
    const godownsData: {
      text: string;
      value: string;
    }[] = [];
    godown.forEach(({ name, id }) => {
      godownsData.push({ text: name, value: `${id}` });
    });
    setGodowns(godownsData);

    const customersData: {
      text: string;
      value: string;
    }[] = [];
    customersDB.forEach(({ customerName, id }) => {
      customersData.push({ text: customerName, value: `${id}` });
    });
    const sorted = customersData.sort(compare);
    setCustomers(sorted);
    setLoading(true);
    axios.get(`${BaseURL}/orders/latest`, config).then((response) => {
      setappDataState({ ...appDataState, orders: response.data });
      setLoading(false);
    });
  }, []);

  const getGodownName = (godownId: string) => {
    const item = godown.find(({ id }) => {
      return id === godownId;
    });
    return item?.name;
  };

  const getCustomerName = (customerId: string) => {
    const item = customersDB.find(({ id }) => {
      return id === customerId;
    });
    return item?.customerName;
  };

  const getOrderTotal = () => {
    let totalAmount = 0;
    orderState?.items?.forEach(({ total }: { total: number }) => {
      totalAmount = totalAmount + total;
    });
    return totalAmount;
  };

  const getOrderNumber = (deliveryDate: number = 0) => {
    console.log(deliveryDate);
    return deliveryDate ? dateFormat(new Date(deliveryDate), "dmyy-hMss") : "";
    // let orderIDString = "";
    // if (orderID < 9) {
    //   orderIDString = `#00${orderID}`;
    // } else if (orderID > 9 && orderID < 99) {
    //   orderIDString = `#0${orderID}`;
    // } else orderIDString = `#${orderID}`;
    // return orderIDString;
  };

  const staticOrder = {
    _id: {
      $oid: "69f838787de7125ac104ebdf",
    },
    orderDate: 1777873972272,
    deliveryDate: 1777879251755,
    orderStatus: "Delivered",
    orderTotal: 2110,
    godownId: "66f71dfc5761b311d61e1b0e",
    customerId: "66f71dfc5761b311d61e1ac3",
    creditBalance: 0,
    subTotal: 2110,
    cashPayment: 0,
    onlinePayment: 0,
    orderBalance: 2110,
    orderNote: "No podi",
    customerNote: "",
    orderNumber: "4526-112252",
    items: [
      {
        itemName: "BB",
        sku: "BB",
        quantity: "1",
        basePrice: 240,
        id: "66f71dfc5761b311d61e1ac3-66f71dfc5761b311d61e1a99",
        order: 5,
        customerId: "66f71dfc5761b311d61e1ac3",
        itemId: "66f71dfc5761b311d61e1a99",
        price: 220,
        total: 220,
        quantityType: "Nos",
        itemStatus: "Picked",
        _id: {
          $oid: "66f71e265761b311d61e4072",
        },
      },
      {
        itemName: "SW 13",
        quantity: "2",
        basePrice: 240,
        id: "66f71dfc5761b311d61e1ac3-66f71dfc5761b311d61e1ab3",
        order: 34,
        customerId: "66f71dfc5761b311d61e1ac3",
        itemId: "66f71dfc5761b311d61e1ab3",
        price: 240,
        total: 480,
        quantityType: "Nos",
        itemStatus: "Picked",
        _id: {
          $oid: "66f71e275761b311d61e4ec8",
        },
      },
      {
        itemName: "Vs",
        sku: "Vs",
        quantity: "1",
        basePrice: 160,
        id: "66f71dfc5761b311d61e1ac3-66f71dfc5761b311d61e1a9d",
        order: 29,
        customerId: "66f71dfc5761b311d61e1ac3",
        itemId: "66f71dfc5761b311d61e1a9d",
        price: 160,
        total: 160,
        quantityType: "Nos",
        itemStatus: "Picked",
        _id: {
          $oid: "66f71e265761b311d61e4076",
        },
      },
      {
        itemName: "Si",
        quantity: "5",
        basePrice: 150,
        id: "66f71dfc5761b311d61e1ac3-66f71dfc5761b311d61e1ab0",
        order: 31,
        customerId: "66f71dfc5761b311d61e1ac3",
        itemId: "66f71dfc5761b311d61e1ab0",
        price: 150,
        total: 750,
        quantityType: "Nos",
        itemStatus: "Picked",
        _id: {
          $oid: "66f71e265761b311d61e4d13",
        },
      },
      {
        itemName: "Adakka Cut",
        sku: "adakkacut",
        quantity: "1",
        basePrice: 500,
        id: "66f71dfc5761b311d61e1ac3-66f71dfc5761b311d61e1a81",
        order: 1,
        customerId: "66f71dfc5761b311d61e1ac3",
        itemId: "66f71dfc5761b311d61e1a81",
        price: 500,
        total: 500,
        quantityType: "KG",
        itemStatus: "Picked",
        _id: {
          $oid: "66f71e265761b311d61e405a",
        },
      },
    ],
    __v: 0,
  };

  const getOrders = () => {
    return [staticOrder];
    return orders.filter((order) => {
      return (
        (orderGodown && orderGodown != ""
          ? order.godownId === orderGodown
          : true) &&
        (orderCust && orderCust != ""
          ? order.customerId === orderCust
          : true) &&
        order.orderStatus === orderStatus
      );
    });
  };

  const deleteOrder = (orderId: string) => {
    setLoading(true);
    axios
      .patch(`${BaseURL}/orders/${orderId}`, { orderStatus: "Deleted" }, config)
      .then(async () => {
        location.reload();
      });
  };

  const updateItemStatus = (status: boolean, itemId: any, orderId: number) => {
    setLoading(true);

    const items: any[] = [];
    let quanitityVal = 0;
    orderState?.items?.forEach((item: any) => {
      if (item.itemId === itemId) {
        items.push({ ...item, itemStatus: status ? "Picked" : "" });
        quanitityVal = Number(item.quantity);
      } else {
        items.push(item);
      }
    });
    axios
      .patch(`${BaseURL}/orders/${orderId}`, { items: items }, config)
      .then(async () => {
        const stockDataSeat = stock?.find((stockItem) => {
          return (
            stockItem.godownId === orderState.godownId &&
            stockItem.itemId === itemId
          );
        });
        if (stockDataSeat?.id && stockDataSeat?.itemId === itemId) {
          axios
            .patch(
              `${BaseURL}/stock/${stockDataSeat.id}`,
              {
                quantity: status
                  ? stockDataSeat.quantity - quanitityVal
                  : stockDataSeat.quantity + quanitityVal,
              },
              config,
            )
            .then(async () => {
              setOrderState({ ...orderState, items: items });
              axios.get(`${BaseURL}/stock`, config).then((response) => {
                setappDataState({ ...appDataState, stock: response.data });
                setLoading(false);
              });
            });
        } else {
          setOrderState({ ...orderState, items: items });
          setLoading(false);
        }
      });
  };

  const updateOrderStatus = () => {
    let status = true;
    orderState?.items?.forEach((item: any) => {
      if (item.itemStatus !== "Picked") status = false;
    });
    if (status) {
      setItemsPricked(true);
      setLoading(true);
      axios
        .patch(
          `${BaseURL}/orders/${orderState.id}`,
          { orderStatus: "Delivered", deliveryDate: Date.now() },
          config,
        )
        .then(async () => {
          orderState?.items?.forEach((item: any) => {
            if (item.itemStatus !== "Picked") status = false;
          });
          setOrderState({
            ...orderState,
            orderStatus: "Delivered",
            deliveryDate: Date.now(),
          });
          axios.get(`${BaseURL}/orders/latest`, config).then((response) => {
            setappDataState({ ...appDataState, orders: response.data });
            setLoading(false);
          });
        });
    } else {
      setItemsPricked(false);
    }
  };

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  });

  return (
    <div className="w-full border-2 border-gray-700 border-solid rounded-lg ">
      <div className="flex items-start m-4">
        <div>{!showOrder ? `Orders` : `Details`}</div>
        {!showOrder && (
          <div className="flex w-3/6 max-w-xs gap-4 ml-2 mr-2 text-left md:mb-0">
            <DropDown
              data={[
                { text: "New", value: "New" },
                { text: "Delivered", value: "Delivered" },
                { text: "Deleted", value: "Deleted" },
              ]}
              callback={(value) => {
                setOrderStatus(value);
              }}
            />
            <DropDown
              data={[{ text: "All", value: "" }, ...godowns]}
              callback={(value) => {
                setOrderGodown(value);
              }}
            />
            <DropDown
              data={[{ text: "All", value: "" }, ...customers]}
              callback={(value) => {
                setOrderCust(value);
              }}
            />
          </div>
        )}
        {loading && <Loader />}

        {showOrder && (
          <div className="ml-auto ">
            <SecondaryButton
              disabled={orderState.orderStatus === "Delivered"}
              onClick={() => updateOrderStatus()}
            >
              {orderState.orderStatus === "Delivered"
                ? "Delivered"
                : "Mark Delivered"}
            </SecondaryButton>
            <SecondaryButton
              onClick={() => {
                setLoading(true);
                axios
                  .get(`${BaseURL}/orders/latest`, config)
                  .then((response) => {
                    setappDataState({ ...appDataState, orders: response.data });
                    setLoading(false);
                  });
                setShowOrder(!showOrder);
              }}
            >
              Back to Listing
            </SecondaryButton>
          </div>
        )}
      </div>

      {!itemsPricked && (
        <Notification
          text="Items not picked"
          onClose={() => {
            setItemsPricked(!itemsPricked);
          }}
        />
      )}

      {showOrder && (
        <div className="flex flex-col items-start p-0 m-4 text-xs font-bold text-black bg-white ">
          <div className="w-full p-2 bg-white">
            Order Details -{" "}
            {orderState.orderNumber || getOrderNumber(orderState.orderDate)}
          </div>
          <div className="flex flex-col w-full">
            <div className="flex">
              <div className="w-full p-1 text-left">
                Customer : {getCustomerName(orderState.customerId)}
              </div>
              <div className="w-full p-1 text-left">
                Godwon : {getGodownName(orderState.godownId)}
              </div>
            </div>
            <div className="flex">
              <div className="w-full p-1 text-left">
                Ordered :{" "}
                {dateFormat(new Date(orderState.orderDate), "mmm dS h:MM TT")}
              </div>
              <div className="w-full p-1 text-left">
                Delivery :{" "}
                {orderState.deliveryDate &&
                  orderState.orderStatus === "Delivered" &&
                  dateFormat(
                    new Date(orderState.deliveryDate),
                    "mmm dS h:MM TT",
                  )}
              </div>
            </div>
            <div className="flex">
              <div className="w-full p-1 text-left">
                Total : {formatter.format(getOrderTotal())}
              </div>
              <div className="w-full p-1 text-left">
                Items :
                {orderState && orderState.items && orderState?.items?.length}
              </div>
            </div>
            {(orderState.orderNote !== "" &&
              typeof orderState.orderNote !== "undefined") ||
            (orderState.customerNote !== "" &&
              typeof orderState.customerNote !== "undefined") ? (
              <div className="flex">
                {orderState.orderNote !== "" &&
                  typeof orderState.orderNote !== "undefined" && (
                    <div className="w-full p-1 text-lg font-bold text-left text-red-600">
                      Order Note : {orderState.orderNote}
                    </div>
                  )}
                {orderState.customerNote !== "" &&
                  typeof orderState.customerNote !== "undefined" && (
                    <div className="w-full p-1 text-lg font-bold text-left text-red-600">
                      Customer Note :{orderState.customerNote}
                    </div>
                  )}
              </div>
            ) : null}
          </div>
          <div className="relative w-full overflow-x-auto bg-white">
            <table className="w-full text-left ">
              <thead className="text-xs text-gray-700 uppercase ">
                <tr>
                  <th scope="col" className="px-2 py-2 ">
                    #
                  </th>
                  <th scope="col" className="px-2 py-2 ">
                    Item
                  </th>
                  <th scope="col" className="px-2 py-2 ">
                    Quantity
                  </th>
                  <th scope="col" className="px-2 py-2 ">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {orderState?.items?.map((item: any, index: number) => {
                  return (
                    <tr key={index} className="border-b-[1px] border-black">
                      <th scope="col" className="w-2 px-2 py-2 ">
                        <input
                          id="default-checkbox"
                          type="checkbox"
                          disabled={orderState.orderStatus === "Delivered"}
                          checked={item.itemStatus === "Picked"}
                          onChange={(e) => {
                            updateItemStatus(
                              e.target.checked,
                              item.itemId,
                              orderState.id,
                            );
                          }}
                          className="h-4 m-0 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        />
                      </th>
                      <th scope="col" className="px-2 py-2 w-28">
                        {item.itemName}
                      </th>
                      <th scope="col" className="w-4 px-2 py-2 ">
                        {item.quantity} {item.quantityType}
                      </th>
                      <th scope="col" className="px-2 py-2 ">
                        {formatter.format(item.total)}
                      </th>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {!showOrder && (
        <div className="flex flex-col items-start m-4 text-gray-500 bg-white rounded-lg">
          <div className="relative w-full overflow-x-auto">
            <table className="w-full text-sm text-left ">
              <thead className="text-xs text-gray-700 uppercase ">
                <tr>
                  <th scope="col" className="w-1/12 px-6 py-3 w-">
                    ID
                  </th>
                  <th scope="col" className="w-3/12 px-6 py-3">
                    Customer
                  </th>
                  <th scope="col" className="w-3/12 px-6 py-3">
                    C Note
                  </th>
                  <th scope="col" className="w-3/12 px-6 py-3">
                    O Note
                  </th>
                  <th scope="col" className="w-3/12 px-6 py-3">
                    Total
                  </th>
                  <th scope="col" className="w-3/12 px-6 py-3">
                    Delivery
                  </th>
                  <th scope="col" className="w-1/12 px-6 py-3">
                    Items
                  </th>
                  <th scope="col" className="w-1/12 px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {getOrders()?.map((order) => {
                  return (
                    <React.Fragment key={order.id}>
                      <tr className="cursor-pointer">
                        <td
                          scope="col"
                          className="w-1/12 px-6 py-3"
                          onClick={() => {
                            setOrderState(order);
                            setShowOrder(true);
                          }}
                        >
                          {order.orderNumber || getOrderNumber(order.orderDate)}
                        </td>
                        <td
                          scope="col"
                          className="w-3/12 px-6 py-3"
                          onClick={() => {
                            setOrderState(order);
                            setShowOrder(true);
                          }}
                        >
                          {getCustomerName(order.customerId)}
                        </td>
                        <td
                          scope="col"
                          className="w-3/12 px-6 py-3"
                          onClick={() => {
                            setOrderState(order);
                            setShowOrder(true);
                          }}
                        >
                          {order.customerNote}
                        </td>
                        <td
                          scope="col"
                          className="w-3/12 px-6 py-3"
                          onClick={() => {
                            setOrderState(order);
                            setShowOrder(true);
                          }}
                        >
                          {order.orderNote}
                        </td>
                        <td
                          scope="col"
                          className="w-3/12 px-6 py-3"
                          onClick={() => {
                            setOrderState(order);
                            setShowOrder(true);
                          }}
                        >
                          {formatter.format(order.orderTotal)}
                        </td>
                        <td
                          scope="col"
                          className="w-3/12 px-6 py-3"
                          onClick={() => {
                            setOrderState(order);
                            setShowOrder(true);
                          }}
                        >
                          <span>
                            {order.deliveryDate
                              ? dateFormat(
                                  new Date(order.deliveryDate),
                                  "dd-mm-yy",
                                )
                              : null}
                          </span>
                        </td>
                        <td scope="col" className="w-1/12 px-6 py-3">
                          {order && order.items && order?.items?.length}
                        </td>
                        {loggedUser.userType === "admin" && (
                          <td
                            scope="col"
                            className="w-1/12 px-6 py-3 text-left"
                            onClick={() =>
                              order.orderStatus !== "Delivered" &&
                              deleteOrder(order.id)
                            }
                          >
                            {order.orderStatus !== "Delivered" && (
                              <Icon icon="delete" />
                            )}
                          </td>
                        )}
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
export default Delivery;
