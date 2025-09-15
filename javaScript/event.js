/* let btn=document.querySelector("button");
btn.onclick=()=>{
    console.log("Successful " , alert('thank you'));
    let a=25;
    let b=30;
    let c=a+b;
    c++;
    
    console.log(c);
} */ 

 /* let btn=document.querySelector("button");
btn.onclick=(evnt)=>{
  console.log(evnt);
  console.log(evnt.type);
  console.log(evnt.target); 
   let a=24;
  console.log(a);
  a++;
} */

/* let div=document.querySelector("div");
div.onmouseover=()=>{
    console.log("clickable button");
}  */

   /* let btn=document.querySelector("button");
    btn.addEventListener("click",()=>{
      console.log("successfuly submited your form");
    });
     btn.addEventListener("click",()=>{
      console.log(" Thank you, submited your form ");               //addEventListener(event,function);
    });
btn.addEventListener("click",()=>{
  console.log("Wellcome to my website");
}); */

/*  let btn=document.querySelector("button");
btn.addEventListener("click",()=>{
  console.log("handler1");
})
btn.addEventListener("click",()=>{
  console.log("handler2");
})
btn.addEventListener("click",removeA);

let removeA=()=>{
  console.log("handler3");
}

btn.removeEventListener("click",()=>{                  // removeEventListener(event,function)
  console.log("handler3");
});  */


/* QS. Create a toggle button that changes the screen to dark-mode when clicked & light-mode when clicked again. */

let modebtn = document.querySelector("#mode");
let currMode="light"
let body=document.querySelector("body");

modebtn.addEventListener("click",()=>{
  if(currMode==="light"){
    currMode="dark";
    body.classList.add("dark");
    body.classList.remove("light");
    /* document.querySelector("body").style.backgroundColor="black";
    document.querySelector("body").style.color="white" */

  }
  else {
    currMode="light";
    /* document.querySelector("body").style.backgroundColor="white";
    document.querySelector("body").style.color='black' */
    body.classList.add("light");
    body.classList.remove("dark");
  }
  console.log(currMode);
});
  //console.log("change the dark mode");
/* });
currmode.addEventListener("click",()=>{
  
  //console.log("change the light mode");
}) */





  