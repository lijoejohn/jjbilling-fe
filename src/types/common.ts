export type LoggedUser = {
  id: string;
  name: string;
  userType: string;
  userName: string;
  time: string;
  token: string;
};

export type User = {
  id: string;
  name: string;
  userType: string;
};

export type Item = {
  id: string;
  itemName: string;
  quantity: string;
  basePrice: number;
  order: number;
};

export type Customer = {
  id: string;
  customerName: string;
  userId: string;
  customerPhone: string;
  creditBalance: number;
};

export type CustomerItemPrice = {
  id: string;
  customerId: string;
  itemId: string;
  price: number;
};

export type OrderItem = {
  id: string;
  itemId: string;
  quantity: number;
  itemName: string;
  price: number;
  total: number;
  itemStatus: string;
};

export type Order = {
  id: string;
  orderDate: number;
  deliveryDate: number;
  orderQuantity: number;
  orderStatus: string;
  godownId: string;
  customerId: string;
  items: OrderItem[];
  orderTotal: number;
  creditBalance: number;
  subTotal: number;
  cashPayment: number;
  onlinePayment: number;
  orderBalance: number;
  orderNumber: string;
  customerNote?: string;
  orderNote?: string;
};

export type Godown = {
  id: string;
  name: string;
};

export type Stock = {
  id: string;
  godownId: string;
  itemId: string;
  quantity: number;
};

export type AppDataType = {
  loggedUser: LoggedUser;
  users: User[];
  items: Item[];
  customers: Customer[];
  customerItemPrice: CustomerItemPrice[];
  orders: Order[];
  orderItem: OrderItem[];
  godown: Godown[];
  stock: Stock[];
};
