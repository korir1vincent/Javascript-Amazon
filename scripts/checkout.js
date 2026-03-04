import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";

// Promise.all([
//   new Promise((resolve) => {
//   loadProducts(() => {
//     resolve('value1');
//   });
// }).then((value) => {
//   renderOrderSummary();
//   renderPaymentSummary();
// }) //Promise 

// ]);       We can give it an array of promises and it can run them all at the same time

// import '../data/cart-class.js';
// import '../data/backend-practise.js';
new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });
}).then((value) => {
  renderOrderSummary();
  renderPaymentSummary();
}); //Promise 




/*
loadProducts(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/

//Promise.all();   Waits fpr one promise to finish so tat another can start

