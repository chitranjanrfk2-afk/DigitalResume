/*let heading=document.getElementById("heading");
console.log(heading); */

/*let myclass=document.getElementsByClassName("myclass");
console.dir(myclass);
console.log(myclass);

let paragraph=document.getElementsByTagName("p");
console.log(paragraph);*/

      // Selection of an element

/*let firstElements=document.querySelector("#heading");  // firstElements
console.log(firstElements);
let allElem=document.querySelectorAll(".myclass");
console.dir(allElem);*/

/*let butt=document.querySelector("p");
console.dir(butt);*/

/*let myclass=document.getElementsByClassName("myclass");
console.dir(myclass);*/

/*let button=document.querySelector("#myid");
console.log(button);*/

/*let d=document.querySelector("#dive");
console.log(d);*/

/*let list=document.querySelector("div");
console.log(list);*/

         // Changing of HTML

/*let learn=document.querySelector("div");
console.log(learn.innerText);
learn.innerText=learn.innerText +"hello"*/

/*let h1=document.querySelector("h1");
console.log(h1.innerText);

let add=h1.innerText + " my name is chitranjan bharti";
console.dir(add);

let add2=h1.innerHTML + "<div>innerElements</dive>"
console.log(add2);  */

/*let myclass=document.querySelector(".myclass");
//console.dir(myclass.children);
console.dir(myclass.tagName); */

/* let divs=document.querySelector(".box");
console.log(divs);                                   
divs.getAttribute("class"); */                          // getAttribute

 /* let setAtt=document.querySelector(".box");
console.log(setAtt);
setAtt.setAttribute("class","mySetClass"); */           //setAttribute

           // node.style
/* let style=document.querySelector("div");
 console.log(style); 
 let div=document.querySelector("div");
 console.log(div); */

/* let boxStyle=document.querySelector("#boxStyle");
 console.log(boxStyle.style);*/

/* let div=document.querySelector("div");
 console.dir(div);
 
 
 //document.querySelector("") */


/* let div=document.querySelector("div");
console.dir(div);
//div.style.backgroundColor="green";
//div.style.fontsize="125px";
let div2=document.querySelector("div");
console.log(div2.innerText="hello");
//div2.style.fontSize="cover";
div2.style.backgroundImage="url(chitranjan.jpg)";
div2.style.backgroundSize="cover";
// div2.style.visibility="hidden";    */     // Hidden


/* let btn=document.createElement("button");
btn.innerText="click me!";
console.log(btn);
let div3=document.querySelector("div");
div3.append(btn);
btn.style.color="white";
btn.style.backgroundColor="blue"; */

/*let newEl=document.createElement("h1");
newEl.innerHTML="<i>hello </i>"
newEl.innerText="Hello my name is chitranjan bharti"
console.log(newEl);
let div4=document.querySelector("div");
div4.append(newEl);
newEl.style.color="red"
newEl.style.backgroundColor="pink" */

/* let FORM=document.createElement("h1");                  // createElement
FORM.innerHTML="Resitration"
console.log(FORM);                            
let formAppend=document.querySelector("form");
formAppend.prepend(FORM);

let btn=document.createElement("button");
btn.innerHTML="Registery"
let btn2=document.querySelector("form"); 
btn2.append(btn); */

/* let delate=document.querySelector("button");
delate.remove(); */

/* let h=document.querySelector("h3");         // remove()
h.remove(); */  



/* QS. Create a new button element. Give it a Text"click mi!", background color of red & Text color of white. */


/* let newbtn=document.createElement("button");
newbtn.innerHTML="Click me!"
newbtn.style.color="red"
newbtn.style.backgroundColor="green"
 let btn=document.querySelector("body").append(newbtn); */ 


 /* QS.2 -> Create a <p> tag in html give it a class & some styling. Now create a new class in css and try to append this class to the <p> element. 
 Did you notice, how you overwrite the class name when you add a new one ? solve this problem using class list. */


 

let access=document.querySelector("p");
console.log(access);
// access.getAttribute("class");
access.setAttribute("class","newclass");
access.classList.add("newclass");














