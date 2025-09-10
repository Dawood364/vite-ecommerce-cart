import { getCartProductFromLs } from "./getCartProductFromLs";

export const updateCartProductTotal=()=>{

  let productSubTotal = document.querySelector(".productSubTotal");
let productFinalTotal = document.querySelector(".productFinalTotal");


let initail_value=0;

  let cartProducts=getCartProductFromLs();

  let initialValue = 0;

let totalProductPrice = cartProducts.reduce((accum, curElem) => {
 let productPrice=parseInt(curElem.price)  ||  0;

 return accum+productPrice
}, initialValue);
console.log(totalProductPrice);


productSubTotal.textContent=totalProductPrice;
productFinalTotal.textContent=totalProductPrice+10
}