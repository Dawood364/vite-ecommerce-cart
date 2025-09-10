 
  let quantity=1;
 export const  homeQuantityToggle=(event, id, stock)=>{

const current_Eelement=document.querySelector(`#card${id}`);
const productQuantity=current_Eelement.querySelector('.productQuantity');



if(event.target.className=='cartIncrement')
 if(quantity<stock){
  quantity++;
 }else if(quantity==stock){
  quantity=stock;
 }
if(event.target.className=='cartDecrement')
 if(quantity>1){
  quantity--;
 }
productQuantity.innerHTML=quantity;

//2nd metod 

// let quantity=productQuantity.getAttribute('data-quantity') || 1


// if(event.target.className=='cartIncrement')
//  if(quantity<stock){
//   quantity++;
//  }else if(quantity==stock){
//   quantity=stock;
//  }
// if(event.target.className=='cartDecrement')
//  if(quantity>1){
//   quantity--;
//  }
// productQuantity.innerHTML=quantity;
// productQuantity.setAttribute('data-quantity',quantity)
}





