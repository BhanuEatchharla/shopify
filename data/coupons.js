export const coupons = [
  { code: "WELCOME10", description: "10% off your first order", discountType: "percent", value: 10, minOrder: 50, expires: "2027-03-31" },
  { code: "SAVE20", description: "$20 off orders over $150", discountType: "fixed", value: 20, minOrder: 150, expires: "2027-01-31" },
  { code: "FREESHIP", description: "Free standard shipping", discountType: "shipping", value: 0, minOrder: 40, expires: "2027-02-28" }
];
