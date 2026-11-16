const products = [
  { id: 1, name: "노트", price: 3000, category: "문구" },
  { id: 2, name: "볼펜", price: 1500, category: "문구" },
  { id: 3, name: "가이드북", price: 12000, category: "도서" },
  { id: 4, name: "텀블러", price: 15000, category: "생활" },
  { id: 5, name: "지우개", price: 800, category: "문구" },
];

//addItem
function addItem(cart, product, qty = 1) {
  //객체 구조분해 할당
  const { id, name, price, category } = product;

  //스프레드 문법으로 복사본
  let newCart = [...cart];
  let isAlreadyInCart = false;

  for (let i = 0; i < newCart.length; i++) {
    if (newCart[i].id === id) {
      //스프레드 문법
      newCart[i] = {
        ...newCart[i],
        qty: newCart[i].qty + qty,
      };
      isAlreadyInCart = true;
      break;
    }
  }

  if (isAlreadyInCart === false) {
    //스프레드 문법
    const newItem = {
      ...product,
      qty: qty,
    };
    newCart = [...newCart, newItem];
  }

  return newCart;
}

//changeQty
function changeQty(cart, targetId, newQty) {
  if (newQty <= 0) {
    return removeItem(cart, targetId);
  }

  const newCart = [];

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    if (item.id === targetId) {
      //스프레드 문법
      const updatedItem = {
        ...item,
        qty: newQty,
      };
      newCart.push(updatedItem);
    } else {
      newCart.push(item);
    }
  }

  return newCart;
}

//removeItem
function removeItem(cart, targetId) {
  const newCart = [];

  for (let i = 0; i < cart.length; i++) {
    // 객체 구조분해 할당
    const { id } = cart[i];

    if (id !== targetId) {
      newCart.push(cart[i]);
    }
  }

  return newCart;
}
