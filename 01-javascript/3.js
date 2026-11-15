const products = [
  { id: 1, name: "노트", price: 3000, category: "문구" },
  { id: 2, name: "볼펜", price: 1500, category: "문구" },
  { id: 3, name: "가이드북", price: 12000, category: "도서" },
  { id: 4, name: "텀블러", price: 15000, category: "생활" },
  { id: 5, name: "지우개", price: 800, category: "문구" },
];

//총합
const totalPrice = products.reduce((acc, item) => acc + item.price, 0);
console.log("총합:", totalPrice); // 32300

//카테고리별 개수 객체
const categoryCount = products.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});
console.log("카테고리별 개수:", categoryCount);

//가격 내림차순(복사 후)
const sortedByPriceDesc = [...products].sort((a, b) => b.price - a.price);
console.log("가격 내림차순:", sortedByPriceDesc);

//전부 0원 이상인지
const isAllPositive = products.every((item) => item.price >= 0);
console.log("전부 0원 이상인가?:", isAllPositive); // true

//마지막에 map·filter를 안 보고 다시 작성
const productsName = products.map((item) => item.name);
console.log(productsName);

const priceProducts = products.filter((item) => item.price <= 10000);
console.log(priceProducts);
