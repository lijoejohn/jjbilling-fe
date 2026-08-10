import React, { useState } from "react";
import axios from "axios";
import { Loader, DropDown, Input, SecondaryButton, Icon } from "../components";
import { BaseURL } from "../constants";
import { useAppDataState } from "../global-state/AppDataContext";

import { getSortOptions, compareByOrder } from "../helpers/common";

const Items = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const [itemName, setItemName] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("");
  const [order, setOrder] = useState<string>("");
  const [basePrice, setBasePrice] = useState<string>("");

  const [editMode, setEditMode] = useState<string>("");
  const [editName, setEditName] = useState<string>("");
  const [editID, setEditID] = useState<string>("");

  const [editPriceMode, setEditPriceMode] = useState<string>("");
  const [editPrice, setEditPrice] = useState<number>();
  const [editPriceID, setEditPriceID] = useState<string>("");

  const { appDataState } = useAppDataState();

  const { items, loggedUser, customers } = appDataState;

  const config = {
    headers: { Authorization: `Bearer ${loggedUser.token}` },
  };

  const getOptions = (type: string) => {
    return type.toLocaleLowerCase() === "kg"
      ? [
          { text: "KG", value: "KG" },
          { text: "Nos", value: "Nos" },
        ]
      : [
          { text: "Nos", value: "Nos" },
          { text: "KG", value: "KG" },
        ];
  };

  const updateType = (type: string, id: string) => {
    setLoading(true);
    axios
      .patch(`${BaseURL}/items/${id}`, { quantity: type }, config)
      .then(async () => {
        location.reload();
      });
  };

  const updateOrder = (order: number, id: string) => {
    setLoading(true);
    axios
      .patch(`${BaseURL}/items/${id}`, { order: order }, config)
      .then(async () => {
        location.reload();
      });
  };

  const saveItem = () => {
    if (
      itemName !== "" &&
      quantity !== "" &&
      order !== "" &&
      basePrice !== ""
    ) {
      setLoading(true);
      const dataSet = {
        itemName: itemName,
        quantity: quantity,
        basePrice: Number(basePrice),
        order: Number(order),
      };
      axios.post(`${BaseURL}/items`, dataSet, config).then(async (response) => {
        const customerItemPriceDataSet: any = [];
        customers?.forEach(async (customer) => {
          const customerItemPriceData = {
            customerId: customer.id,
            itemId: response.data.id,
            id: `${customer.id}-${response.data.id}`,
            price: Number(basePrice),
          };
          customerItemPriceDataSet.push(customerItemPriceData);
        });

        axios
          .post(
            `${BaseURL}/addCustomerItemPrice`,
            customerItemPriceDataSet,
            config
          )
          .then(() => {
            location.reload();
            setLoading(false);
          });
      });
    }
  };

  // const deleteItem = (itemId: number) => {
  //   setLoading(true);
  //   axios.delete(`${BaseURL}/items/${itemId}`, config).then(async () => {
  //     setTimeout(() => location.reload(), 1000);
  //   });
  // };

  const saveName = () => {
    setLoading(true);
    const data = {
      itemName: editName,
    };
    axios.patch(`${BaseURL}/items/${editID}`, data, config).then(async () => {
      location.reload();
    });
  };

  const savePrice = () => {
    setLoading(true);
    axios
      .get(
        `${BaseURL}/reset/price?key=billing_app_2024&itemid=${editPriceID}&price=${editPrice}`
      )
      .then(async () => {
        const data = {
          basePrice: editPrice,
        };
        axios
          .patch(`${BaseURL}/items/${editPriceID}`, data, config)
          .then(async () => {
            location.reload();
          });
      });
  };

  return (
    <div className="w-full border-2 border-gray-700 border-solid rounded-lg ">
      <div className="flex items-start m-4 ">
        <div>Items</div>

        {loading && <Loader />}
      </div>

      <div className="flex-col m-4 md:flex md:flex-row ">
        <div className="m-0 mr-2 text-left">
          <label htmlFor="ItemName" className="text-sm font-medium text-white ">
            Name
          </label>
          <Input
            id="ItemName"
            placeholder=""
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
          />
        </div>
        <div className="m-0 mr-2 text-left">
          <label htmlFor="Quantity" className="text-sm font-medium text-white ">
            Type
          </label>
          <DropDown
            data={[
              { text: "Select", value: "" },
              { text: "KG", value: "KG" },
              { text: "Nos", value: "Nos" },
            ]}
            callback={(value) => {
              setQuantity(value);
            }}
          />
        </div>
        <div className="m-0 mr-2 text-left">
          <label htmlFor="Quantity" className="text-sm font-medium text-white ">
            Order
          </label>
          <DropDown
            data={getSortOptions(0)}
            callback={(value) => {
              setOrder(value);
            }}
          />
        </div>
        <div className="m-0 text-left ">
          <label
            htmlFor="basePrice"
            className="block mb-2 text-sm font-medium text-white"
          >
            Price
          </label>
          <Input
            id="basePrice"
            placeholder=""
            type="number"
            value={basePrice}
            onChange={(e) => setBasePrice(e.target.value)}
          />
        </div>
        <div className="m-0 mt-4 text-left">
          <SecondaryButton
            onClick={() => {
              saveItem();
            }}
          >
            Add Item
          </SecondaryButton>
        </div>
      </div>

      <div className="flex flex-col items-start m-4 text-gray-500 bg-white rounded-lg md:flex-row">
        <div className="relative w-full overflow-x-auto">
          <table className="w-full text-sm text-left ">
            <thead className="text-xs text-gray-700 uppercase ">
              <tr>
                <th scope="col" className="w-1/4 px-6 py-3">
                  Item Name
                </th>
                <th scope="col" className="w-1/4 px-6 py-3">
                  Order
                </th>
                <th scope="col" className="w-1/4 px-6 py-3">
                  Quantity
                </th>
                <th scope="col" className="w-1/4 px-6 py-3">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {items.sort(compareByOrder)?.map((item) => {
                return (
                  <React.Fragment key={item.id}>
                    <tr className={`border- last:border-b-0 `}>
                      <td className="w-1/4 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        <div className="flex">
                          <div className="mr-2 cursor-pointer">
                            {editMode != item.id && (
                              <div
                                onClick={() => {
                                  setEditMode(item.id);
                                  setEditName(item.itemName);
                                  setEditID(item.id);
                                }}
                              >
                                <Icon icon="edit" />
                              </div>
                            )}
                            {editMode === item.id && (
                              <div onClick={() => saveName()}>
                                <Icon icon="save" />
                              </div>
                            )}
                          </div>
                          {editMode === item.id && (
                            <Input
                              value={editName}
                              onChange={(e) =>
                                setEditName(e.target.value || "")
                              }
                            />
                          )}
                          {editMode != item.id && item.itemName}
                        </div>
                      </td>
                      <td className="w-1/4 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        <DropDown
                          data={getSortOptions(item.order)}
                          callback={(value) => {
                            updateOrder(Number(value), item.id);
                          }}
                        />
                      </td>
                      <td className="w-1/4 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        <DropDown
                          data={getOptions(item.quantity)}
                          callback={(value) => {
                            updateType(value, item.id);
                          }}
                        />
                      </td>
                      <td
                        // onClick={() => deleteItem(item.id)}
                        className="w-1/4 px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                      >
                        <div className="flex">
                          <div className="mr-2 cursor-pointer">
                            {editPriceMode != item.id && (
                              <div
                                onClick={() => {
                                  setEditPriceMode(item.id);
                                  setEditPrice(item.basePrice);
                                  setEditPriceID(item.id);
                                }}
                              >
                                <Icon icon="edit" />
                              </div>
                            )}
                          </div>
                          {editPriceMode === item.id && (
                            <Input
                              value={editPrice}
                              onChange={(e) =>
                                setEditPrice(Number(e.target.value) || 0)
                              }
                            />
                          )}
                          {editPriceMode === item.id && (
                            <div onClick={() => savePrice()}>
                              <Icon icon="save" />
                            </div>
                          )}
                          {editPriceMode != item.id && item.basePrice}
                        </div>
                        {/* <Icon icon="delete" /> */}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default Items;
