# 🛒 Shopee Cart - Simulador de Carrinho de Compras

Este projeto é um **simulador simples de carrinho de compras**, desenvolvido em **JavaScript** utilizando **Node.js**.  
Ele permite **adicionar, remover, deletar itens e calcular o valor total** de uma lista de compras, simulando as funcionalidades básicas de um e-commerce, como o Shopee.

---

## 🚀 Funcionalidades

- **Criar itens** com nome, preço e quantidade.
- **Adicionar itens ao carrinho**.
- **Remover uma unidade** de um item do carrinho.
- **Deletar um item completamente** do carrinho.
- **Exibir o carrinho** com todos os produtos e subtotais.
- **Calcular o valor total** da compra.

---

## 📂 Estrutura do Projeto

```
06-shopee-cart/
│
├── src/
│   ├── index.js         # Arquivo principal (execução do programa)
│   └── services/
│       ├── cart.js      # Funções relacionadas ao carrinho de compras
│       └── item.js      # Função para criação de itens
│
└── package.json         # Configurações do Node.js
```

---

## ⚙️ Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [NPM](https://www.npmjs.com/) (instalado junto com o Node.js)

---

## ▶️ Como executar

1. **Clonar o repositório**:

   ```bash
   git clone https://github.com/seu-usuario/06-shopee-cart.git
   ```

2. **Acessar a pasta do projeto**:

   ```bash
   cd 06-shopee-cart
   ```

3. **Executar o projeto**:

   ```bash
   node src/index.js
   ```

---

## 💻 Exemplo de saída no terminal

```
Welcome to the your Shopee Cart!

Shopee Cart list:
1. hotweheels ferrari - R$ 20.99 | 1x | Subtotal 20.99
2. Hotwheels Lamborghini - R$ 39.99 | 1x | Subtotal 39.99

Shopee Cart TOTAL IS!
🎁 Total: 60.98
```

---

## 📝 Código em ação

### **Criando itens**

Arquivo: `services/item.js`

```js
async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    subtotal: () => price * quantity,
  };
}
```

---

### **Adicionando itens ao carrinho**

Arquivo: `services/cart.js`

```js
async function addItem(userCart, item) {
  userCart.push(item);
}
```

---

### **Removendo um item (quantidade -1)**

```js
async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound === -1) {
    console.log("Item não encontrado");
    return;
  }

  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }

  if (userCart[indexFound].quantity === 1) {
    userCart.splice(indexFound, 1);
  }
}
```

---

### **Calculando total**

```js
async function calculateTotal(userCart) {
  console.log("\nShopee Cart TOTAL IS!");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`🎁 Total: ${result}`);
}
```

---

## 🧾 Licença

Este projeto está licenciado sob a [ISC License](https://opensource.org/licenses/ISC).
