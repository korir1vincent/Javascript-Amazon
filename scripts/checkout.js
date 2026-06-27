import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";

// Promise.all([
//   new Promise((resolve) => {
//   loadProducts(() => {
//     resolve('value1');
//   });
// }).then((value) => {
//   renderOrderSummary();
//   renderPaymentSummary();
// }) //Promise 

// ]);       We can give it an array of promises and it can run the,m all at the

// import '../data/cart-class.js';
// import '../data/backend-practise.js';

async function loadPage() {


  await loadProductsFetch();
  
  renderOrderSummary();
  renderPaymentSummary();


}
loadPage()
 

// new Promise((resolve) => {
//   loadProducts(() => {
//     resolve('value1');
//   });
// }).then((value) => {
//   renderOrderSummary();
//   renderPaymentSummary();
// }); //Promise 




// /*
// loadProducts(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// });
// */

// //Promise.all();   Waits fpr one promise to finish so tat another can start




