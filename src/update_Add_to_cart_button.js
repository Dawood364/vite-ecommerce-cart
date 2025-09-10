
const CartCalue=document.querySelector('#cartValue');
export const update_Add_to_cart_button=(cart_product)=>{

return CartCalue.innerHTML=`<i class="fa-solid fa-cart-shopping"></i> ${cart_product.length}</a`   


}