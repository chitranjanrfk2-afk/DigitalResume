 // condition
/*  let age=4; 
  if(age>=5){
    console.log("Anshika will not toilet in pant");
  }
  else{
    console.log("anshika will toilet in pant");
  }*/

//Q
let items=[250,645,300,900,50];
/* let idx=0;
for(let value of items){
    console.log('value at index' + idx +' = ' + value);
    let offer=value/10;
    items[i]=items[i]-offer;
    console.log('value of total offer= ' + items[i]);
    idx++;
} */

    // for loop
    for(let i=0; i<items.length; i++){
        let offer=items[i]/10 ; 
         items[i]-=offer;
    }
    console.log(items);


