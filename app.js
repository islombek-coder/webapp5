const a = [1, 2, 3];
const b = [4, 5];
const birlashgan = [...a, ...b];
console.log(birlashgan);   // [1, 2, 3, 4, 5]

const odam = { ism: "Ali", yosh: 20 };
const yangi = { ...odam, shahar: "Toshkent" };
console.log(yangi);   // { ism: "Ali", yosh: 20, shahar: "Toshkent" }