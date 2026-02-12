export const cart = []; //Can now be used outside of cart.js
// Steps to get a variable out of a module: 1. Add type = "module" attribute 2. export it 3. import it

export function addToCart (productId) {
  let matchingItem;

      //Variable cart cannot be used unless you import from cart.js

      cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;

        }

      });

      if (matchingItem) {
        matchingItem.quantity += 1;
      } else {
        cart.push({
        productId: productId,
        quantity: 1
      });

      }
}