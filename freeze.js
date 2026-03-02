const product = {
  name: "Iphone",
  price: 800,
  brand: "Apple",
};
Object.freeze(product);
delete product.name;
console.log(product);
