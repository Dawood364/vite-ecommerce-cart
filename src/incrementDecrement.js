import { getCartProductFromLs } from "./getCartProductFromLs";
import { update_Add_to_cart_button } from "./update_Add_to_cart_button";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const incrementDecrement=(event,id,stock,price)=>{

  const currentCardElement = document.querySelector(`#card${id}`);











 const productQuantity =   currentCardElement.querySelector(".productQuantity");
  const productPrice =  currentCardElement.querySelector(".productPrice");
let quantity=1
let localstorageprice=0
 let arrLocalStorageProduct=getCartProductFromLs();

 let existing=arrLocalStorageProduct.find((curprod)=>curprod.id===id)

if(existing){
  quantity=existing.quantity;
  localstorageprice=existing.price;
}else{
  localstorageprice=price
  price=price
}

if(event.target.className=='cartIncrement')
 if(quantity<stock){
  quantity++;
 }else if(quantity==stock){
  quantity=stock;
  localstorageprice=price*stock;
 }
if(event.target.className=='cartDecrement')
 if(quantity>1){
  quantity--;
 }
// productQuantity.innerHTML=quantity;



localstorageprice=(price*quantity)
 localstorageprice= Number(localstorageprice.toFixed(2));



let update_cart={id,quantity,price:localstorageprice}
 update_cart=arrLocalStorageProduct.map((curprod)=>{
return (curprod.id===id) ? update_cart :curprod; 




});
localStorage.setItem("cartProductsLs",JSON.stringify(update_cart));


  productQuantity.innerText = Number(quantity);
  productPrice.innerText = Number(localstorageprice);


update_Add_to_cart_button(update_cart);

updateCartProductTotal();

}

