export const compare = (a: any, b: any) => {
  if (a.text < b.text) {
    return -1;
  }
  if (a.text > b.text) {
    return 1;
  }
  return 0;
};
export const compareByOrder = (a: any, b: any) => {
  if (a.order < b.order) {
    return -1;
  }
  if (a.order > b.order) {
    return 1;
  }
  return 0;
};

export const getSortOptions = (
  order: number
): { text: string; value: string }[] => {
  let mockData = [];
  if (order > 0) {
    mockData.push({
      text: order.toString(),
      value: order.toString(),
    });
  }
  for (let i = 1; i < 51; i++) {
    if (i !== order)
      mockData.push({
        text: i.toString(),
        value: i.toString(),
      });
  }
  return mockData;
};
