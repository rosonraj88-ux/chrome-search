
let mylead=[]
const inputEl=document.getElementById("input-el")
const inputbtn=document.getElementById("input-btn")
const ulEl=document.getElementById("ul-el")
const Deletebtn=document.getElementById("delete-btn")
const Savebtn=document.getElementById("tab-btn")


let leadlocalStorage=JSON.parse(localStorage.getItem("mylead"))
console.log(leadlocalStorage)
if(leadlocalStorage){
    mylead = leadlocalStorage
    renderled()
}

// const tabs=[
//   {url :"chrome://chrome-urls/"}
// ]

Savebtn.addEventListener("click",function(){
  chrome.tabs.query({active:true,currentwindow:true}, function(){
    mylead.push(tabs[0].url)
    renderled()
    inputEl.value = ""
    localStorage.setItem("mylead" ,JSON.stringify(mylead))
    console.log(localStorage.getItem("mylead"))
  })
  // console.log(tabs[0].url)
})


function renderled(){
  let listitem = "";
  for (let i = 0; i < mylead.length; i++) {
    listitem += `<li><a target="_blank" href="${mylead[i]}">${mylead[i]}</a></li>`;
  }
  ulEl.innerHTML = listitem;  
}



Deletebtn.addEventListener("dblclick" , function(){
    localStorage.clear()
    mylead = []
    renderled()
})



inputbtn.addEventListener("click" , function (){
    mylead.push(inputEl.value)
    renderled()
    inputEl.value = ""
    localStorage.setItem("mylead" ,JSON.stringify(mylead))
    console.log(localStorage.getItem("mylead"))
})








// const fullname="roshan"
// const email=`hey ${fullname} how are you`
// console.log(email)
// const Cointainer=document.getElementById("cointainer")
// Cointainer.innerHTML="<button onclick='buy()'>buy</button>"

// function buy(){
//     Cointainer.innerHTML += "<p> thanks </p>"
// }
// function add(num1,num2){
//   return num1+num2
// }
//  let sum=(4,6)
//  console.log(add)

