/*let marks=[25,48,65,91,78];
let sum=0;
for(let val of marks){
sum+=val;
console.log(sum);
}
let average=sum / marks.lenght;
console.log('average marks of the class=',average)

let heroes=["hulk","ironman","spiderman","thor","thanos"];
for(let idx=0; idx<heroes.length; idx++){
console.log(heroes[idx]);}

let heroes=["hulk","ironman","spiderman","thor"];
for(let val of heroes){
    console.log(val);
}

          //toUppercase
let city=["Delhi","rajsthan","patna","bangoleru","haidrabad","chenai","kolkata"];
       for(name1 of city){
        console.log(name1.toUpperCase());
       }  */
                 
              // Quetion 1.- For agiven array with marks of students [85,57,64,89,97,34,65] find the average marks of the entire class.

let marks=[85,97,44,37,76,60];
let sum=0;
for(val of marks){
   // console.log(val);
    sum+=val;
}
let avg=sum/marks.length;
console.log('avg marks of the class = ' + avg);     
 
             /* Q.2 -> For a given array with price of 5 items -> [250, 645,300,900,50] all items have an offer of 10% off on them. change the array to store final price after appling offer. 

             let items=[250,645,300,900,50];

             for(let i=0; i<items.length;i++){
                let offer=items[i]/10;
                items[i]=items[i]-offer;
                
             }
             console.log(items);


                               // * ARRAY METHODE *
                          //  push(): add to end  
                          //  pop():delet from end and return
                          //  toString(): conver ts array to string
                                    // push()
                          let foodItems=["apple","maggie","graps","chiken","icecream"];
                          foodItems.push("kaju","biscute");
                          console.log(foodItems);

                                     // pop()
                          let studentName=["chitranjan", "rahul", "karan","kamani"];
                         // studentName.pop();
                         // console.log(studentName);
                          let deletedName= studentName.pop();
                          console.log(deletedName);
                          
                          
                                    // toString()
                          let marksOfStudent=[97,63,46,89,73];
                          
                          console.log(marksOfStudent.toString());  
                          
                                     // Slice methode
                          let product=["kurkure", "mixture","biskit","water","kaju"];
                           console.log(product.slice(0,3));        
                            
                                     // Splice array
                           let userName1=["chitranjan", "aryan","kunti","kundan","ashok"];
                              userName1.splice(1,2);
                              
                                     // add element
                             let userId=[1,2,5,8,9,6];
                             userId.splice(2,0,102);
                                      // delet elements
                              // userId.splice(3,1);      
                                 
                                      // replace element
                                  userId.splice(4,1,100); */    
                                  
  /* Q.1-> Create an array to store companies-> "bloomberg","microsoft","uber","Google","IBM","Netflix"
             (a.) Remove fist company from the array (b.) Remove Uber and add ola in its place 
             (c.) Add Amazon at the end */

   let arr=["bloomberg","microsoft","uber","google","IBM","netflix"];
   //arr.shift();  // remove fist compny
  // console.log(arr);    
// arr.splice(2,1,"ola");  // remove uber and add ola

  arr.splice(6,0,"amazon"); // or arr.push("amazon"); // add amazon at the end
  console.log(arr);

