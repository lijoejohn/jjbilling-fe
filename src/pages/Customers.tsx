import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  SecondaryButton,
  Input,
  Loader,
  Icon,
  InputSmall,
} from "../components";
import { useAppDataState } from "../global-state/AppDataContext";
import { BaseURL } from "../constants";
import { compareByOrder } from "../helpers/common";

const Customers = () => {
  const { appDataState } = useAppDataState();
  const {
    items: itemsDB,
    loggedUser,
    customers,
    customerItemPrice,
  } = appDataState;

  const items = itemsDB.sort(compareByOrder);

  const config = {
    headers: { Authorization: `Bearer ${loggedUser.token}` },
  };

  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [editPriceId, setEditPriceId] = useState<string>("");
  const [itemPrice, setItemPrice] = useState<number>(0);
  const [showPriceTable, setShowPriceTable] = useState<string>();
  const [editMode, setEditMode] = useState<string>("");
  const [editName, setEditName] = useState<string>("");
  const [editID, setEditID] = useState<string>("");

  useEffect(() => {}, [showPriceTable]);
  const formChange = (key: string, value: string) => {
    var obj = { [key]: value };
    setFormData({ ...formData, ...obj });
  };

  const setcallAPI = async () => {
    if (
      formData.name !== "" &&
      formData.phone !== "" &&
      typeof formData.name !== "undefined"
    ) {
      setLoading(true);
      const customerData = {
        customerName: formData.name,
        customerPhone: formData.phone,
      };

      axios
        .post(`${BaseURL}/customers`, customerData, config)
        .then(async (response) => {
          const customerItemPriceDataSet: any = [];
          items?.forEach(async (item) => {
            const customerItemPriceData = {
              customerId: response.data.id,
              itemId: item.id,
              id: `${response.data.id}-${item.id}`,
              price: Number(formData[`customerItemPrice-${item.id}`]),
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

  const getPrice = (id: string) => {
    let basePrice = "";
    for (const [key, value] of Object.entries(formData)) {
      if (key === `customerItemPrice-${id}`) basePrice = value;
    }
    return basePrice;
  };

  useEffect(() => {
    var basePriceDataSet: { [key: string]: string } = {};
    items?.forEach((item) => {
      basePriceDataSet[`customerItemPrice-${item.id}`] = `${item.basePrice}`;
    });
    setFormData({ ...basePriceDataSet });
  }, []);

  const getCustomerItemPrice = (customerId: string, itemId: string) => {
    const data = customerItemPrice.find((item) => {
      return item.customerId === customerId && item.itemId === itemId;
    });
    if (data && data.price) {
      return data;
    }
  };

  const savePrice = () => {
    setLoading(true);
    const customerItemPriceData = {
      price: Number(itemPrice),
    };
    axios
      .patch(
        `${BaseURL}/customerItemPrice/${editPriceId}`,
        customerItemPriceData,
        config
      )
      .then(async () => {
        location.reload();
      });
  };

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  });

  const deleteCustomer = (customerId: string) => {
    axios
      .delete(`${BaseURL}/customers/${customerId}`, config)
      .then(async () => {
        location.reload();
      });
  };

  const saveName = () => {
    setLoading(true);
    const data = {
      customerName: editName,
    };
    axios
      .patch(`${BaseURL}/customers/${editID}`, data, config)
      .then(async () => {
        location.reload();
      });
  };

  return (
    <div className="w-full border-2 border-gray-700 border-solid rounded-lg ">
      <div className="flex items-start m-4">
        <div>Customers</div>

        {loading && <Loader />}

        <div className="ml-auto ">
          <SecondaryButton onClick={() => setShowAddForm(!showAddForm)}>
            Add Customer
          </SecondaryButton>
        </div>
      </div>

      {showAddForm && (
        <div className="flex flex-col items-start m-4 md:flex-row">
          <div className="w-full space-y-4 md:w-1/2 md:space-y-6">
            <div className="text-left ">
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-white"
              >
                Name
              </label>
              <Input
                id="name"
                placeholder=""
                autoComplete="off"
                onChange={(e) => {
                  formChange("name", e.target.value);
                }}
              />
            </div>
            <div className="text-left ">
              <label
                htmlFor="phone"
                className="block mb-2 text-sm font-medium text-white"
              >
                Phone
              </label>
              <Input
                id="phone"
                placeholder=""
                onChange={(e) => {
                  formChange("phone", e.target.value);
                }}
              />
            </div>
          </div>
          <div className="flex flex-col w-full mt-4 space-y-4 md:ml-6 md:w-1/2 md:space-y-6">
            {items?.map((item) => {
              return (
                <div className="flex flex-row" key={item.id}>
                  <div className="w-1/3 p-0 m-0 ml-4 text-left">
                    {item.itemName}
                  </div>
                  <div className="w-1/3 p-0 m-0 ml-4 text-left">
                    {item.quantity}
                  </div>
                  <div className="w-1/3 p-0 m-0 ml-4 text-left">
                    <Input
                      id={`item-price${item.id}`}
                      placeholder=""
                      value={getPrice(`${item.id}`)}
                      onChange={(e) => {
                        formChange(
                          `customerItemPrice-${item.id}`,
                          e.target.value
                        );
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <SecondaryButton
              disabled={false}
              type="submit"
              onClick={() => setcallAPI()}
            >
              Save
            </SecondaryButton>
          </div>
        </div>
      )}

      <div className="flex flex-col items-start m-4 text-gray-500 bg-white rounded-lg md:flex-row">
        <div className="relative w-full overflow-x-auto">
          <table className="w-full text-sm text-left ">
            <thead className="text-xs text-gray-700 uppercase ">
              <tr>
                <th scope="col" className="w-1/5 px-6 py-3">
                  Name
                </th>
                <th scope="col" className="w-1/5 px-6 py-3">
                  Phone
                </th>
                <th scope="col" className="w-1/5 px-6 py-3">
                  Balance
                </th>
                <th scope="col" className="w-1/5 px-6 py-3">
                  Item Price
                </th>
              </tr>
            </thead>
            <tbody>
              {customers?.map((customer) => {
                return (
                  <React.Fragment key={customer.id}>
                    <tr
                      className={`border- last:border-b-0 ${
                        showPriceTable === customer.id && "bg-yellow-100"
                      }`}
                    >
                      <td className="w-1/5 px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        <div className="flex">
                          <div className="mr-2 cursor-pointer">
                            {editMode != customer.id && (
                              <div
                                onClick={() => {
                                  setEditMode(customer.id);
                                  setEditName(customer.customerName);
                                  setEditID(customer.id);
                                }}
                              >
                                <Icon icon="edit" />
                              </div>
                            )}
                            {editMode === customer.id && (
                              <div onClick={() => saveName()}>
                                <Icon icon="save" />
                              </div>
                            )}
                          </div>
                          {editMode === customer.id && (
                            <Input
                              value={editName}
                              onChange={(e) =>
                                setEditName(e.target.value || "")
                              }
                            />
                          )}
                          {editMode != customer.id && customer.customerName}
                        </div>
                      </td>
                      <td className="w-1/5 px-6 font-medium text-gray-900 whitespace-nowrap">
                        {customer.customerPhone}
                      </td>
                      <td className="w-1/5 px-6 font-medium text-gray-900 whitespace-nowrap">
                        {formatter.format(customer.creditBalance || 0)}
                      </td>
                      <td className="w-1/5 px-6 font-medium text-gray-900 whitespace-nowrap">
                        <SecondaryButton
                          onClick={() =>
                            setShowPriceTable(
                              showPriceTable === customer.id ? "" : customer.id
                            )
                          }
                        >
                          Item Price
                        </SecondaryButton>

                        <SecondaryButton
                          onClick={() => deleteCustomer(customer.id)}
                        >
                          Delete
                        </SecondaryButton>
                      </td>
                    </tr>
                    {showPriceTable === customer.id && (
                      <tr className="border-b ">
                        <td colSpan={5} className="">
                          <table className="w-full text-sm text-left ">
                            <tbody>
                              <tr className="">
                                {items?.map((item) => {
                                  return (
                                    <td className={`px-1 py-1`} key={item.id}>
                                      {item.itemName}
                                    </td>
                                  );
                                })}
                              </tr>
                              <tr className="">
                                {items?.map((item) => {
                                  const data = getCustomerItemPrice(
                                    customer.id,
                                    item.id
                                  );
                                  return (
                                    <td className="px-1 py-1" key={item.id}>
                                      <div className="flex min-w-[100px] ">
                                        {!(editPriceId === data?.id) &&
                                          data?.price}
                                        {editPriceId === data?.id && (
                                          <InputSmall
                                            id={`item-price${item.id}`}
                                            placeholder=""
                                            value={itemPrice}
                                            onChange={(e) =>
                                              setItemPrice(
                                                Number(e.target.value) || 0
                                              )
                                            }
                                          />
                                        )}
                                        <div
                                          className="ml-4 cursor-pointer"
                                          onClick={() =>
                                            setEditPriceId(
                                              editPriceId === data?.id
                                                ? ""
                                                : data?.id || ""
                                            )
                                          }
                                        >
                                          {!(editPriceId === data?.id) && (
                                            <div
                                              onClick={() =>
                                                setItemPrice(data?.price || 0)
                                              }
                                            >
                                              <Icon icon="edit" />
                                            </div>
                                          )}
                                          {editPriceId === data?.id && (
                                            <div onClick={() => savePrice()}>
                                              <Icon icon="save" />
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    </td>
                                  );
                                })}
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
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
export default Customers;
