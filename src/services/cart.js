// quais ações meu carrinho pode fazer
// casos de uso

// - adicionar item
async function addItem(userCart, item) {
  userCart.push(item);
}
// - deletar item do carrinho
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index !== -1) {
    userCart.splice(index, 1);
  }
}
// - remover um item
async function removeItem(userCart, item) {
  //encontrar o indice do item
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  // caso n encontre o item
  if (indexFound == -1) {
    console.log("item não encontrado");
    return;
  }

  // caso seja maior que 1, subtrair um item, se for =1 deletar um item
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }

  if (userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);
  }
}
// - calcular total
async function calculateTotal(userCart) {
  console.log("\nShopee Cart TOTAL IS!");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`🎁 Total: ${result}`);
}

async function displayCart(userCart) {
  console.log("\nShopee Cart list:");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${
        item.quantity
      }x | Subtotal ${item.subtotal()}`
    );
  });
}

export { addItem, calculateTotal, deleteItem, removeItem, displayCart };
