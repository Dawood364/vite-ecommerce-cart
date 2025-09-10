import { update_Add_to_cart_button } from "./update_Add_to_cart_button";

export const getCartProductFromLs=()=>{
let cartProdeucts=localStorage.getItem("cartProductsLs");

if(!cartProdeucts){

  return [];
}else{


cartProdeucts=JSON.parse(cartProdeucts);

update_Add_to_cart_button(cartProdeucts)



return cartProdeucts;


}



}

