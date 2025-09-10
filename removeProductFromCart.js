import { getCartProductFromLs } from "./src/getCartProductFromLs";
import { showToast } from "./src/showToast";
import { update_Add_to_cart_button } from "./src/update_Add_to_cart_button";

export const removeProductFromCart=(id)=>{

 let cartProducts=getCartProductFromLs();

 cartProducts=cartProducts.filter((curprod)=>curprod.id !=id)  //retun those whose id not match it means those products that are not click 
 
 
localStorage.setItem("cartProductsLs",JSON.stringify(cartProducts));


let removdiv=document.querySelector(`#card${id}`)

if(removdiv){
  removdiv.remove()

}
 update_Add_to_cart_button(cartProducts)

  showToast("delete",id)
}