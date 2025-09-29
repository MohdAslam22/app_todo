// first
// let div=document.querySelector("div");
// let ul=document.querySelector("ul");
// let li=document.querySelectorAll("li");

// div.addEventListener("click",function(){
//     console.log("click parent tage");
// })

// ul.addEventListener("click",function(event){
//     event.
//     console.log("click children tage");
// })

// for(li of li){
//     li.addEventListener("click",function(){
//         console.log("click sibling tage");
//     })
// }


//  second
// let but=document.querySelector("button");
// let inpu=document.querySelector("input");
// let ul=document.querySelector("ul");

//  but.addEventListener("click",function(){
//     console.log(inpu.value);
    
// let li=document.createElement("li");
// li.innerText=inpu.value;
// ul.appendChild(li);
// inpu.value="";

// })


let but=document.querySelector("button");
let inpu=document.querySelector("input");
let ul=document.querySelector("ul");

 but.addEventListener("click",function(){
    console.log(inpu.value);
    
let li=document.createElement("li");
li.innerText=inpu.value;
let detbtn=document.createElement("button");
detbtn.innerText="delete";
detbtn.classList.add("delete");
li.appendChild(detbtn);

ul.appendChild(li);

inpu.value="";

})

//   not good method 
// let dtns=document.querySelectorAll(".delete");
// for(bt of dtns){
//     bt.addEventListener("click",function(){
//         let par=this.parentElement;
//         par.remove();
//     })
// }


ul.addEventListener("click",function(event){
    console.log("clicked button");
    console.log(event.target);
    if(event.target.nodeName=="BUTTON"){
        console.log("button click")
        let list=event.target.parentElement;
        console.log(list);
        list.remove();
    }
    else{
        console.log("button dont click")
    }
   
})