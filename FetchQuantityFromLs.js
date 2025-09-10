import { getCartProductFromLs } from "./src/getCartProductFromLs";

export const FetchQuantityFromLs=(id,price)=>{
let cartProducts=getCartProductFromLs();
let existingproduct=cartProducts.find((curprod)=>curprod.id===id)
let quantity=1;
if(existingproduct){
quantity=existingproduct.quantity;
price=existingproduct.price;

}

return{quantity,price}

}
