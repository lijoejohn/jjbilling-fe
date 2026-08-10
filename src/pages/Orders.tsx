import { useEffect, useState } from "react";
import axios from "axios";
import dateFormat from "dateformat";
import {
  SecondaryButton,
  Input,
  InputNote,
  Loader,
  DropDown,
  Notification,
} from "../components";
import { BaseURL } from "../constants";
import { useAppDataState } from "../global-state/AppDataContext";
import { compare, compareByOrder } from "../helpers/common";

const Orders = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [noStock, setNoStock] = useState<boolean>(false);

  const [customers, setCustomers] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [items, setItems] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [godowns, setGodowns] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [cashPayment, setCashPayment] = useState<string>("");
  const [onlinePayment, setOnlinePayment] = useState<string>("");
  const [orderNote, setOrderNote] = useState<string>("");
  const [customerNote, setCustomerNote] = useState<string>("");

  // const [quantity, setQuantity] = useState<string>("");
  // const [selectedItem, setSelectedItem] = useState<string>("");
  const { appDataState } = useAppDataState();
  const {
    customers: customersDB,
    items: itemsDB,
    stock,
    customerItemPrice,
    godown,
    loggedUser,
    orders,
  } = appDataState;

  const [orderState, setOrderState] = useState<any>({
    orderDate: Date.now(),
    deliveryDate: Date.now(),
    orderStatus: "New",
    orderTotal: 0,
    customerId: "",
    godownId: godown[0].id || "",
    orderNumber: dateFormat(new Date(Date.now()), "dmyy-hMss"),
  });

  const config = {
    headers: { Authorization: `Bearer ${loggedUser.token}` },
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
    const dataSet = [
      // { text: "Select", value: "" },
      { text: "Today", value: timestamp.toString() },
      { text: "Tomorrow", value: (timestamp + oneDay).toString() },
      {
        text: new Date(timestamp + oneDay * 2).toLocaleDateString(),
        value: (timestamp + oneDay * 2).toString(),
      },
      { text: "Yesterday", value: (timestamp - oneDay).toString() },
      {
        text: new Date(timestamp - oneDay * 2).toLocaleDateString(),
        value: (timestamp - oneDay * 2).toString(),
      },
    ];
    return dataSet;
  };

  useEffect(() => {
    const itemsData: {
      text: string;
      value: string;
      order: number;
    }[] = [];
    itemsDB.forEach(({ itemName, id, order }) => {
      itemsData.push({ text: `${itemName}`, value: `${id}`, order });
    });
    let sorted = itemsData.sort(compareByOrder);
    setItems(sorted);

    const customersData: {
      text: string;
      value: string;
    }[] = [];
    customersDB.forEach(({ customerName, id }) => {
      customersData.push({ text: customerName, value: `${id}` });
    });
    const sortedaa = customersData.sort(compare);
    setCustomers(sortedaa);

    const godownsData: {
      text: string;
      value: string;
    }[] = [];
    godown.forEach(({ name, id }) => {
      godownsData.push({ text: name, value: `${id}` });
    });
    setGodowns(godownsData);
    setCashPayment("");
    setOnlinePayment("");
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

  const getCustomerBalance = (customerId: string) => {
    return 0;
    const item = customersDB.find(({ id }) => {
      return id === customerId;
    });
    return item?.creditBalance || 0;
  };

  const getOrderTotal = () => {
    let totalAmount = 0;
    orderState?.items?.forEach(({ total }: { total: number }) => {
      totalAmount = totalAmount + total;
    });
    return totalAmount;
  };

  const getBalanceAmount = (customerId: string) => {
    const orderTotal = getOrderTotal();
    const customerBalance = getCustomerBalance(customerId);
    const balance =
      orderTotal +
      customerBalance -
      (Number(cashPayment) + Number(onlinePayment));
    return balance;
  };

  const checkStock = (
    temId: string,
    gId: string,
    qty: number,
    qtyUpdate = false
  ) => {
    const stockData = stock.find(({ itemId, godownId }) => {
      return itemId === temId && godownId === gId;
    });
    let currentQuantity = qty;
    if (!qtyUpdate) {
      orderState?.items?.forEach(
        ({ itemId, quantity }: { itemId: string; quantity: number }) => {
          if (itemId === temId) currentQuantity = currentQuantity + quantity;
        }
      );
    }
    orders?.forEach((order) => {
      order?.items?.forEach(({ itemId, quantity, itemStatus }) => {
        if (
          itemId === temId &&
          order.godownId === gId &&
          itemStatus !== "Picked" &&
          order.orderStatus === "New"
        ) {
          console.log("adding quantity", itemId, quantity, order.id);
          currentQuantity = currentQuantity + quantity;
        }
      });
    });
    console.log("currentQuantity", currentQuantity, stockData);
    const status =
      stockData && stockData.quantity
        ? stockData?.quantity >= currentQuantity
        : true;

    if (!status) {
      setNoStock(true);
    } else setNoStock(false);
    return status;
  };

  const addOrderITem = (itemIdVar: string, quantity: number) => {
    if (
      itemIdVar !== "" &&
      quantity > 0 &&
      orderState?.customerId !== "" &&
      orderState?.godownId !== "" &&
      orderState?.deliveryDate > 0
    ) {
      console.log("adding item", orderState);
      checkStock(itemIdVar, orderState?.godownId, quantity);

      const item = itemsDB.find(({ id }) => {
        return id === itemIdVar;
      });

      const itemPrice = customerItemPrice.find(({ itemId, customerId }) => {
        return itemId === itemIdVar && customerId === orderState.customerId;
      });
      const itemData = {
        ...item,
        ...itemPrice,
        total: itemPrice ? quantity * itemPrice?.price : 0,
        quantity: quantity,
        quantityType: item?.quantity,
      };
      const currentOrderTotal =
        Number(orderState.orderTotal) +
        (itemPrice ? quantity * itemPrice?.price : 0);
      const existingItems = orderState.items || [];
      setOrderState({
        ...orderState,
        orderTotal: currentOrderTotal,
        items: [itemData, ...existingItems],
      });
    }
  };

  const saveOrder = () => {
    if (
      orderState?.items?.length &&
      orderState?.customerId !== "" &&
      orderState?.godownId !== "" &&
      orderState?.deliveryDate > 0
    ) {
      const customerBalance = getCustomerBalance(orderState.customerId);
      const balance =
        orderState.orderTotal +
        customerBalance -
        (Number(cashPayment) + Number(onlinePayment));

      setLoading(true);
      axios
        .post(
          `${BaseURL}/orders`,
          {
            ...orderState,
            creditBalance: customerBalance,
            subTotal: orderState.orderTotal + customerBalance,
            cashPayment: Number(cashPayment),
            onlinePayment: Number(onlinePayment),
            orderBalance: balance,
            orderNote,
            customerNote,
          },
          config
        )
        .then(() => {
          axios
            .patch(
              `${BaseURL}/customers/${orderState.customerId}`,
              { creditBalance: balance },
              config
            )
            .then(async () => {
              axios.get(`${BaseURL}/orders/latest`, config).then(() => {
                window.location.reload();
              });
            });
        });
    }
  };

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  });

  const setQuantityInline = (quantity: any, id: any) => {
    const currentItems = orderState.items.map((itemTemp: any) => {
      return itemTemp.itemId === id
        ? { ...itemTemp, quantity: quantity, total: quantity * itemTemp.price }
        : itemTemp;
    });
    let orderTotal: number = 0;
    currentItems.forEach(({ total }: { total: number }) => {
      orderTotal = orderTotal + total;
    });
    setOrderState({
      ...orderState,
      orderTotal: orderTotal,
      items: currentItems,
    });
    checkStock(id, orderState?.godownId, Number(quantity), true);
  };

  const removeItem = (indexValue: number) => {
    const currentItems = orderState.items.filter(
      (_itemTemp: any, index: number) => {
        return indexValue !== index;
      }
    );

    let orderTotal: number = 0;
    currentItems.forEach(({ total }: { total: number }) => {
      orderTotal = orderTotal + total;
    });

    setOrderState({
      ...orderState,
      orderTotal: orderTotal,
      items: currentItems,
    });
  };

  return (
    <div className="w-full border-2 border-gray-700 border-solid rounded-lg ">
      <div className="flex items-start m-2 ">
        <div>Create</div>

        {loading && <Loader />}

        <div className="ml-auto ">
          <SecondaryButton
            onClick={() => {
              setOrderState({
                ...orderState,
                orderTotal: 0,
                items: [],
              });
            }}
          >
            Clear
          </SecondaryButton>
          <SecondaryButton
            onClick={() => {
              saveOrder();
            }}
          >
            Save Order
          </SecondaryButton>
        </div>
      </div>

      <div className="flex flex-col items-start w-full m-2 md:flex-row">
        <div className="flex flex-col md:flex-row">
          <div className="max-w-sm mb-2 text-left md:mb-0 md:mr-4">
            <label
              htmlFor="Customer"
              className="text-sm font-medium text-white "
            >
              Customer
            </label>
            <DropDown
              data={[{ text: "Select", value: "" }, ...customers]}
              callback={(value) => {
                setOrderState({ ...orderState, customerId: value });
              }}
            />
          </div>
          <div className="max-w-sm mb-2 text-left md:mb-0 md:mr-4">
            <label htmlFor="Godown" className="text-sm font-medium text-white ">
              Godwon
            </label>
            <DropDown
              data={godowns}
              callback={(value) => {
                setOrderState({
                  ...orderState,
                  godownId: value,
                  items: [],
                });
              }}
            />
          </div>
          <div className="max-w-sm mb-4 text-left md:mb-0 md:mr-4">
            <label htmlFor="Godown" className="text-sm font-medium text-white ">
              Delivery Date
            </label>
            <DropDown
              data={getDates()}
              callback={(value) => {
                setOrderState({ ...orderState, deliveryDate: Number(value) });
              }}
            />
          </div>

          {/* <div className="flex flex-row w-full max-w-sm mb-4 text-left md:mb-0 md:mr-4">
            <div className="w-3/6 max-w-xs mr-4 text-left md:mb-0">
              <label htmlFor="Item" className="text-sm font-medium text-white ">
                Item
              </label>
              <DropDown
                data={[{ text: "Select", value: "" }, ...items]}
                callback={(value) => {
                  setSelectedItem(value);
                }}
              />
            </div>
            <div className="w-1/6 text-left md:mb-0 md:mr-4">
              <label
                htmlFor="Quantity"
                className="text-sm font-medium text-white"
              >
                Quantity
              </label>
              <Input
                id="Quantity"
                placeholder=""
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-center w-2/6 mt-4 text-left align-middle md:mb-0 md:mr-4">
              <SecondaryButton
                className="min-w-0"
                onClick={() =>
                  addOrderITem(Number(selectedItem), Number(quantity))
                }
              >
                Add
              </SecondaryButton>
            </div>
          </div> */}
        </div>
        <div className="w-full max-w-sm mb-4 text-left md:mb-0 md:mr-4 md:flex-row">
          {items.map((item) => {
            return (
              <span
                key={item.value}
                onClick={() => addOrderITem(item.value, 1)}
                className="inline-flex items-center px-2 py-1 m-2 text-xs font-medium text-yellow-800 rounded-md cursor-pointer bg-yellow-50 ring-1 ring-inset ring-yellow-600/20"
              >
                {item.text}
              </span>
            );
          })}
        </div>
      </div>

      {noStock && (
        <Notification
          text="Stock not available"
          onClose={() => {
            setNoStock(!noStock);
          }}
        />
      )}

      <div className="flex flex-col items-start p-0 m-4 text-xs font-bold text-black bg-white ">
        <div className="w-full p-2 bg-white">Order Details</div>
        <div className="flex flex-col w-full ">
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
              Date : {new Date().toISOString().split("T")[0]}
            </div>
            <div className="w-full p-1 text-left">
              Delivery :{" "}
              {orderState.deliveryDate &&
                new Date(orderState.deliveryDate).toISOString().split("T")[0]}
            </div>
          </div>
        </div>
        <div className="relative w-full overflow-x-auto bg-white">
          <table className="w-full text-left ">
            <thead className="text-xs text-gray-700 uppercase ">
              <tr>
                {/* <th scope="col" className="w-2 ">
                  #
                </th> */}
                <th scope="col" className="w-4/12 pl-2 ">
                  Item
                </th>
                <th scope="col" className="w-4/12 px-1 py-1">
                  Quantity
                </th>
                <th scope="col" className="w-3/12 px-1 py-1">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {orderState?.items?.map((item: any, index: number) => {
                return (
                  <tr key={index} className="border-b-[1px] border-black">
                    {/* <th
                      scope="col"
                      className="w-2 "
                      onClick={() => removeItem(index)}
                    >
                      {index + 1}
                    </th> */}
                    <th
                      scope="col"
                      className="w-4/12 pl-2"
                      onClick={() => removeItem(index)}
                    >
                      {item.itemName}
                    </th>
                    <th scope="col" className="w-4/12 px-2">
                      <div className="flex ">
                        <div className="w-20 mr-1">
                          <Input
                            id="Quantity"
                            placeholder=""
                            type="number"
                            value={item.quantity}
                            onChange={(e) =>
                              setQuantityInline(e.target.value, item.itemId)
                            }
                          />
                        </div>
                        {item.quantityType}
                      </div>
                    </th>
                    <th scope="col" className="w-3/12 px-2 ">
                      {formatter.format(item.total)}
                    </th>
                  </tr>
                );
              })}
              <tr>
                <th
                  scope="col"
                  // colSpan={3}
                  className="w-1/4 px-2 py-2 font-bold text-left "
                >
                  Order Total
                </th>
                <th scope="col" className="w-1/4 px-2 py-2 text-sm left">
                  {formatter.format(getOrderTotal())}
                </th>
              </tr>
              {getCustomerBalance(orderState.customerId) > 0 ? (
                <tr>
                  <th
                    scope="col"
                    // colSpan={3}
                    className="w-1/4 px-2 py-2 font-bold text-left "
                  >
                    Customer Balance
                  </th>
                  <th scope="col" className="w-1/4 px-2 py-2 text-sm">
                    {formatter.format(
                      getCustomerBalance(orderState.customerId) || 0
                    )}
                  </th>
                </tr>
              ) : null}
              <tr className="border-b-[1px] border-black">
                <th
                  scope="col"
                  // colSpan={3}
                  className="w-1/4 px-2 py-2 font-bold text-left "
                >
                  Net Amount
                </th>
                <th scope="col" className="w-1/4 px-2 py-2 text-lg ">
                  {formatter.format(
                    getOrderTotal() +
                      (getCustomerBalance(orderState.customerId) || 0)
                  )}
                </th>
              </tr>
            </tbody>
          </table>
          <div className="flex flex-col gap-2 p-2 ">
            <div className="w-full text-left md:mb-0 md:mr-4">
              <label htmlFor="cashPayment" className="text-sm font-bold">
                Order Note
              </label>
              <InputNote
                id="cashPayment"
                placeholder=""
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
              />

              {/* <label htmlFor="cashPayment" className="text-sm font-bold">
                Cash
              </label>
              <Input
                id="cashPayment"
                placeholder=""
                type="number"
                value={cashPayment}
                onChange={(e) => setCashPayment(e.target.value)}
              /> */}
            </div>
            <div className="w-full text-left md:mb-0 md:mr-4">
              <label htmlFor="onlinePayment" className="text-sm font-bold">
                Customer Note
              </label>
              <InputNote
                id="onlinePayment"
                placeholder=""
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
              />
            </div>
            <div className="hidden w-2/4 mr-4 text-lg text-right md:mb-0 md:mr-4">
              <div className="text-sm font-bold">Balance</div>
              {formatter.format(getBalanceAmount(orderState.customerId))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Orders;
