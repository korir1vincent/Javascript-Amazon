class Cart{
  cartItems;
  #localStorageKey;   //Cannot be accessed outside the class

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();

// const cart = {
//   cartItems: undefined,
//   loadFromStorage() {
//   this.cartItems = JSON.parse(localStorage.getItem('cart-oop'));

//     if (!this.cartItems) {
//       this.cartItems = [{
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 1,
//       deliveryOptionId: '1'
//     }, {
//       productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
//       quantity: 1,
//       deliveryOptionId: '2'

//       }]; //Can now be used outside of cart.js
//   // Steps to get a variable out of a module: 1. Add type = "module" attribute 2. export it 3. import it
//     }
//   },
//   saveToStorage() {
//     localStorage.setItem('cart-oop', JSON.stringify(this.cartItems));
// },
//   addToCart(productId) {
//     let matchingItem;

//         //Variable cart cannot be used unless you import from cart.js

//         this.cartItems.forEach((cartItem) => {
//           if (productId === cartItem.productId) {
//             matchingItem = cartItem;

//           }

//         });

//         if (matchingItem) {
//           matchingItem.quantity += 1;
//         } else {
//           this.cartItems.push({
//           productId: productId,
//           quantity: 1,
//           deliveryOptionId: '1'
//         });

//         }

//         this.saveToStorage();
//   },
//   removeFromCart(productId) {
//   const newCart = [];

//   this.cartItems.forEach((cartItem) => {
//     if (cartItem.productId !== productId) {
//       newCart.push(cartItem);
//     }

//   });
//   this.cartItems = newCart;

//   this.saveToStorage();
//   },
//   // updateCartQuantity () {
//   //   let cartQuantity = 0;

//   //       this.cartItems.forEach((cartItem) => {
//   //         cartQuantity += cartItem.quantity;

//   //       });

//   //       document.querySelector('.js-cart-quantity')
//   //         .innerHTML = cartQuantity;
//   //       console.log(cartQuantity);
//   // },
//   updateDeliveryOption(productId, deliveryOptionId) {
//     let matchingItem;

//         //Variable cart cannot be used unless you import from cart.js

//         this.cartItems.forEach((cartItem) => {
//           if (productId === cartItem.productId) {
//             matchingItem = cartItem;

//           }
        
//         });

//         matchingItem.deliveryOptionId = deliveryOptionId;

//         this.saveToStorage();

//   }
    


// };


// cart.loadFromStorage();

// export function loadFromStorage() {
//   cart = JSON.parse(localStorage.getItem('cart'));
// if (!cart) {
//   cart = [{
//   productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//   quantity: 1,
//   deliveryOptionId: '1'
// }, {
//   productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
//   quantity: 1,
//   deliveryOptionId: '2'
// }]; //Can now be used outside of cart.js
// // Steps to get a variable out of a module: 1. Add type = "module" attribute 2. export it 3. import it
// }
// }


// function saveToStorage() {
//   localStorage.setItem('cart', JSON.stringify(cart));
// }



// export function addToCart (productId) {
//   let matchingItem;

//       //Variable cart cannot be used unless you import from cart.js

//       cart.forEach((cartItem) => {
//         if (productId === cartItem.productId) {
//           matchingItem = cartItem;

//         }

//       });

//       if (matchingItem) {
//         matchingItem.quantity += 1;
//       } else {
//         cart.push({
//         productId: productId,
//         quantity: 1,
//         deliveryOptionId: '1'
//       });

//       }

//       saveToStorage();
// }

// export function removeFromCart(productId) {
//   const newCart = [];

//   cart.forEach((cartItem) => {
//     if (cartItem.productId !== productId) {
//       newCart.push(cartItem);
//     }

//   });
//   cart = newCart;

//   saveToStorage();
// }
// export function updateCartQuantity () {
//   let cartQuantity = 0;

//       cart.forEach((cartItem) => {
//         cartQuantity += cartItem.quantity;

//       });

//       document.querySelector('.js-cart-quantity')
//         .innerHTML = cartQuantity;
//       console.log(cartQuantity);
// }



// export function updateDeliveryOption(productId, deliveryOptionId) {
//   let matchingItem;

//       //Variable cart cannot be used unless you import from cart.js

//       cart.forEach((cartItem) => {
//         if (productId === cartItem.productId) {
//           matchingItem = cartItem;

//         }
      
//       });

//       matchingItem.deliveryOptionId = deliveryOptionId;

//       saveToStorage();

// }
      
    
  }

  #loadFromStorage() {
  this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));

    if (!this.cartItems) {
      this.cartItems = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'

      }]; //Can now be used outside of cart.js
  // Steps to get a variable out of a module: 1. Add type = "module" attribute 2. export it 3. import it
    }
  }
  saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
}
addToCart(productId) {
    let matchingItem;

        //Variable cart cannot be used unless you import from cart.js

        this.cartItems.forEach((cartItem) => {
          if (productId === cartItem.productId) {
            matchingItem = cartItem;

          }

        });

        if (matchingItem) {
          matchingItem.quantity += 1;
        } else {
          this.cartItems.push({
          productId: productId,
          quantity: 1,
          deliveryOptionId: '1'
        });

        }

        this.saveToStorage();
  }
   removeFromCart(productId) {
  const newCart = [];

  this.cartItems.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }

  });
  this.cartItems = newCart;

  this.saveToStorage();
  }
  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;

        //Variable cart cannot be used unless you import from cart.js

        this.cartItems.forEach((cartItem) => {
          if (productId === cartItem.productId) {
            matchingItem = cartItem;

          }
        
        });

        matchingItem.deliveryOptionId = deliveryOptionId;

        this.saveToStorage();

  }

}
const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

// function Cart(localStorageKey) {
  // const cart = {
  // cartItems: undefined,
  // loadFromStorage() {
  // this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));

  //   if (!this.cartItems) {
  //     this.cartItems = [{
  //     productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  //     quantity: 1,
  //     deliveryOptionId: '1'
  //   }, {
  //     productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  //     quantity: 1,
  //     deliveryOptionId: '2'

  //     }]; //Can now be used outside of cart.js
  // // Steps to get a variable out of a module: 1. Add type = "module" attribute 2. export it 3. import it
  //   }
  // },
//   saveToStorage() {
//     localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
// },
  // addToCart(productId) {
  //   let matchingItem;

  //       //Variable cart cannot be used unless you import from cart.js

  //       this.cartItems.forEach((cartItem) => {
  //         if (productId === cartItem.productId) {
  //           matchingItem = cartItem;

  //         }

  //       });

  //       if (matchingItem) {
  //         matchingItem.quantity += 1;
  //       } else {
  //         this.cartItems.push({
  //         productId: productId,
  //         quantity: 1,
  //         deliveryOptionId: '1'
  //       });

  //       }

  //       this.saveToStorage();
  // },
  // removeFromCart(productId) {
  // const newCart = [];

  // this.cartItems.forEach((cartItem) => {
  //   if (cartItem.productId !== productId) {
  //     newCart.push(cartItem);
  //   }

  // });
  // this.cartItems = newCart;

  // this.saveToStorage();
  // },
  // updateCartQuantity () {
  //   let cartQuantity = 0;

  //       this.cartItems.forEach((cartItem) => {
  //         cartQuantity += cartItem.quantity;

  //       });

  //       document.querySelector('.js-cart-quantity')
  //         .innerHTML = cartQuantity;
  //       console.log(cartQuantity);
  // },
  // updateDeliveryOption(productId, deliveryOptionId) {
  //   let matchingItem;

  //       //Variable cart cannot be used unless you import from cart.js

  //       this.cartItems.forEach((cartItem) => {
  //         if (productId === cartItem.productId) {
  //           matchingItem = cartItem;

  //         }
        
  //       });

  //       matchingItem.deliveryOptionId = deliveryOptionId;

  //       this.saveToStorage();

  // }
    


// };
// return cart;




// }



console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);