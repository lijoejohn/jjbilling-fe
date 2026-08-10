import React, { useEffect, useState } from "react";
import axios from "axios";
import { SecondaryButton, Input, Loader, DropDown } from "../components";
import { BaseURL } from "../constants";
import { useAppDataState } from "../global-state/AppDataContext";
import { compare } from "../helpers/common";

const Stock = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedGodown, setSelectedGodown] = useState<string>("");
  const [godowns, setGodowns] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [selectedItem, setSelectedItem] = useState<string>("");
  const [items, setItems] = useState<
    {
      text: string;
      value: string;
    }[]
  >([]);

  const [quantity, setQuantity] = useState<string>("");

  const [selectedGodownMoveFrom, setSelectedGodownMoveFrom] =
    useState<string>("");
  const [selectedGodownMoveTo, setSelectedGodownMoveTo] = useState<string>("");
  const [selectedItemMove, setSelectedItemMove] = useState<string>("");
  const [quantityMove, setQuantityMove] = useState<string>("");

  const [listGodown, setListGodown] = useState<string>("");

  const { appDataState, setappDataState } = useAppDataState();

  const { godown, items: itemsDB, stock, loggedUser } = appDataState;

  const config = {
    headers: { Authorization: `Bearer ${loggedUser.token}` },
  };

  useEffect(() => {
    const itemsData: {
      text: string;
      value: string;
    }[] = [];
    itemsDB.forEach(({ itemName, id, quantity }) => {
      itemsData.push({ text: `${itemName} - ${quantity}`, value: `${id}` });
    });
    const sorted = itemsData.sort(compare);
    setItems(sorted);

    const godownsData: {
      text: string;
      value: string;
    }[] = [];
    godown.forEach(({ name, id }) => {
      godownsData.push({ text: name, value: `${id}` });
    });
    setGodowns(godownsData);
    setListGodown(godown[0].id);

    setLoading(true);
    axios.get(`${BaseURL}/stock`, config).then((response) => {
      setappDataState({ ...appDataState, stock: response.data });
      setLoading(false);
    });
  }, []);

  const setcallAPI = () => {
    if (selectedGodown !== "" && selectedItem !== "" && quantity !== "") {
      setLoading(true);
      const stockItem = stock?.find(({ godownId, itemId }) => {
        return godownId === selectedGodown && itemId === selectedItem;
      });
      if (stockItem && stockItem.id) {
        const newQuantity = stockItem.quantity + Number(quantity);
        axios
          .patch(
            `${BaseURL}/stock/${stockItem.id}`,
            { quantity: newQuantity },
            config
          )
          .then(async () => {
            axios.get(`${BaseURL}/stock/`, config).then(async (response) => {
              setappDataState({ ...appDataState, stock: response.data });
              setLoading(false);
            });
          });
      } else {
        const dataSet = {
          godownId: selectedGodown,
          itemId: selectedItem,
          quantity: Number(quantity),
        };
        axios.post(`${BaseURL}/stock`, dataSet, config).then(() => {
          axios.get(`${BaseURL}/stock/`, config).then(async (response) => {
            setappDataState({ ...appDataState, stock: response.data });
            setLoading(false);
          });
        });
      }
    }
  };

  const setcallAPIMove = () => {
    if (
      selectedGodownMoveTo !== "" &&
      selectedGodownMoveFrom !== "" &&
      selectedItemMove !== "" &&
      quantityMove !== ""
    ) {
      let stockItem = stock?.find(({ godownId, itemId }) => {
        return (
          godownId === selectedGodownMoveFrom && itemId === selectedItemMove
        );
      });
      if (stockItem && stockItem.id) {
        setLoading(true);
        const newQuantity = stockItem.quantity - Number(quantityMove);
        axios
          .patch(
            `${BaseURL}/stock/${stockItem.id}`,
            { quantity: newQuantity },
            config
          )
          .then(async () => {
            axios.get(`${BaseURL}/stock/`, config).then(async (response) => {
              setappDataState({ ...appDataState, stock: response.data });
              setLoading(false);
            });
          });
      } else return;

      setLoading(true);
      stockItem = stock?.find(({ godownId, itemId }) => {
        return godownId === selectedGodownMoveTo && itemId === selectedItemMove;
      });
      if (stockItem && stockItem.id) {
        const newQuantity = stockItem.quantity + Number(quantityMove);
        axios
          .patch(
            `${BaseURL}/stock/${stockItem.id}`,
            { quantity: newQuantity },
            config
          )
          .then(async () => {
            axios.get(`${BaseURL}/stock/`, config).then(async (response) => {
              setappDataState({ ...appDataState, stock: response.data });
              setLoading(false);
            });
          });
      } else {
        const dataSet = {
          godownId: selectedGodownMoveTo,
          itemId: selectedItemMove,
          quantity: Number(quantityMove),
        };
        axios.post(`${BaseURL}/stock`, dataSet, config).then(() => {
          axios.get(`${BaseURL}/stock/`, config).then(async (response) => {
            setappDataState({ ...appDataState, stock: response.data });
            setLoading(false);
          });
        });
      }
    }
  };

  const getStockList = () => {
    return stock?.filter(({ godownId }) => {
      return godownId === listGodown;
    });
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

  return (
    <div className="w-full border-2 border-gray-700 border-solid rounded-lg ">
      {loading && <Loader />}

      <div className="flex flex-col items-start md:flex-row ">
        <div className="w-full p-4">
          <div className="text-left ">
            <label
              htmlFor="Godown"
              className="block mb-2 text-sm font-medium text-white"
            >
              Godown
            </label>
            <DropDown
              data={[{ text: "Select", value: "" }, ...godowns]}
              callback={(value) => {
                setSelectedGodown(value);
              }}
            />
          </div>
          <div className="text-left ">
            <label
              htmlFor="phone"
              className="block mb-2 text-sm font-medium text-white"
            >
              Item
            </label>
            <DropDown
              data={[{ text: "Select", value: "" }, ...items]}
              callback={(value) => {
                setSelectedItem(value);
              }}
            />
          </div>
          <div className="text-left ">
            <label
              htmlFor="Quantity"
              className="block mb-2 text-sm font-medium text-white"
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
          <div className="text-center ">
            <SecondaryButton
              disabled={false}
              type="submit"
              onClick={() => setcallAPI()}
            >
              Add Stock
            </SecondaryButton>
          </div>
        </div>
        <div className="w-full p-4 ">
          <div className="text-left ">
            <label
              htmlFor="Godown"
              className="block mb-2 text-sm font-medium text-white"
            >
              From
            </label>
            <DropDown
              data={[{ text: "Select", value: "" }, ...godowns]}
              callback={(value) => {
                setSelectedGodownMoveFrom(value);
              }}
            />
          </div>
          <div className="text-left ">
            <label
              htmlFor="Godown"
              className="block mb-2 text-sm font-medium text-white"
            >
              To
            </label>
            <DropDown
              data={[{ text: "Select", value: "" }, ...godowns]}
              callback={(value) => {
                setSelectedGodownMoveTo(value);
              }}
            />
          </div>
          <div className="text-left ">
            <label
              htmlFor="phone"
              className="block mb-2 text-sm font-medium text-white"
            >
              Item
            </label>
            <DropDown
              data={[{ text: "Select", value: "" }, ...items]}
              callback={(value) => {
                setSelectedItemMove(value);
              }}
            />
          </div>
          <div className="text-left ">
            <label
              htmlFor="Quantity"
              className="block mb-2 text-sm font-medium text-white"
            >
              Quantity
            </label>
            <Input
              id="Quantity"
              placeholder=""
              type="number"
              value={quantityMove}
              onChange={(e) => setQuantityMove(e.target.value)}
            />
          </div>
          <div className="text-center">
            <SecondaryButton
              disabled={false}
              type="submit"
              onClick={() => setcallAPIMove()}
            >
              Move Stock
            </SecondaryButton>
          </div>
        </div>
      </div>

      <div className="flex items-center m-4">
        <div>Stock List</div>
        <div className="ml-4 ">
          <DropDown
            data={godowns}
            callback={(value) => {
              setListGodown(value);
            }}
          />
        </div>
      </div>

      {listGodown ? (
        <div className="flex flex-col items-start m-4 text-gray-500 bg-white rounded-lg md:flex-row">
          <div className="relative w-full overflow-x-auto">
            <table className="w-full text-sm text-left ">
              <thead className="text-xs text-gray-700 uppercase ">
                <tr>
                  <th scope="col" className="w-1/5 px-6 py-3">
                    Item Name
                  </th>
                  <th scope="col" className="w-1/5 px-6 py-3">
                    Instock
                  </th>
                  <th scope="col" className="w-1/5 px-6 py-3">
                    Quantity Type
                  </th>
                </tr>
              </thead>
              <tbody>
                {getStockList()?.map((item) => {
                  return (
                    <React.Fragment key={item.id}>
                      <tr
                        className={`border- last:border-b-0 cursor-pointer ${
                          item.quantity < 10 ? "bg-red-400" : ""
                        } `}
                      >
                        <td className="w-1/5 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                          {getItemName(item.itemId)}
                        </td>
                        <td className="w-1/5 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                          {item.quantity}
                        </td>
                        <td className="w-1/5 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                          {getItemQuantityType(item.itemId)}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
};
export default Stock;
