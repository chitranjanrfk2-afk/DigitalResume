/*  let a =document.querySelector("div")
console.log(a);
a.innerHTML="hello"
a.innerText="My name is chitranjan"
a.style.color="red"

  //eventLisener

  let b=document.querySelector("div")
  b.addEventListener("click",function(){
    b.innerHTML="Hello Guese, my name is chitranjan kumar "
    b.style.color="blue"
    
  }) */

           // Bulb on and of 
  /* let circle=document.querySelector("#circle")
  let btn=document.querySelector("button")
  let b=document.querySelector("#b")

  btn.addEventListener("click",function(){
    circle.style.backgroundColor="yellow"
  })
  b.addEventListener("click",function(){
   circle.style.backgroundColor="white"
  }) */

   
   let circle=document.querySelector("#circle")
   let btn =document.querySelector("button")

   let flag=0;
   btn.addEventListener("click",function(){
    if(flag===0){
    circle.style.backgroundColor="yellow"
    console.log("clicked");
    flag=1;
   }
else{
circle.style.backgroundColor="transparent"
console.log("again clicked");
flag=0;
}
})

