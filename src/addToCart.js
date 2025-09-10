import { getCartProductFromLs } from "./getCartProductFromLs";
import { showToast } from "./showToast";
import { update_Add_to_cart_button } from "./update_Add_to_cart_button";
getCartProductFromLs();

export const  addToCart=(event, id, stock)=>{

let arrLocalStorageProduct=getCartProductFromLs();
const current_product_Element=document.querySelector(`#card${id}`)

let quantity=current_product_Element.querySelector('.productQuantity').innerText
let price=current_product_Element.querySelector('.productPrice').innerText


price=price.replace("₹","")

 let existing = arrLocalStorageProduct.find((curprod) => {
  return curprod.id === id;
});
if(existing && quantity>1){
quantity=Number(existing.quantity)+Number(quantity)
price=Number(price*quantity);
let update_cart={id,quantity,price}
 update_cart=arrLocalStorageProduct.map((curprod)=>{
return (curprod.id===id) ? update_cart :curprod; 




});
localStorage.setItem("cartProductsLs",JSON.stringify(update_cart));
 showToast("add",id)

}
 if(existing){
  console.log(quantity)

  return false;
  
 }
price=Number(price*quantity);
quantity=Number(quantity)
console.log(price)
// arrLocalStorageProduct

arrLocalStorageProduct.push({id,quantity,price});

localStorage.setItem("cartProductsLs",JSON.stringify(arrLocalStorageProduct));
 showToast("add",id)


update_Add_to_cart_button(arrLocalStorageProduct)



}