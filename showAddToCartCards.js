import { FetchQuantityFromLs } from "./FetchQuantityFromLs";
import { removeProductFromCart } from "./removeProductFromCart";
import products from "./src/api/products.json";
import { getCartProductFromLs } from "./src/getCartProductFromLs";
import { incrementDecrement } from "./src/incrementDecrement";
import { update_Add_to_cart_button } from "./src/update_Add_to_cart_button";
import { updateCartProductTotal } from "./src/updateCartProductTotal";

 let cartProducts=getCartProductFromLs();

 let filter_products=products.filter((curprod)=>{

return cartProducts.some((curelem)=>{
return curelem.id===curprod.id


})


 })
const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");

const show_cartprooducts=()=>{



  filter_products.forEach((curprod)=>{
const {id,name,category,brand,price,stock,image,description}=curprod;
 const productClone = document.importNode( templateContainer.content, true);

 const localActualData= FetchQuantityFromLs(id,price)
productClone.querySelector('#cardValue').setAttribute('id',`card${id}`)

 productClone.querySelector('.category').textContent=category;
 productClone.querySelector('.productImage').src=image
 productClone.querySelector('.productName').textcontent=name;
 productClone.querySelector('.productPrice').textContent=localActualData.price;
 productClone.querySelector('.productQuantity').textContent=localActualData.quantity;


 productClone.querySelector(".stockElement").addEventListener('click',(event)=>{

 incrementDecrement(event, id, stock, price);
 })

productClone.querySelector('.remove-to-cart-button').addEventListener('click', () => {
  removeProductFromCart(id);


});





cartElement.appendChild(productClone)
  })
}
show_cartprooducts();
 updateCartProductTotal();




















