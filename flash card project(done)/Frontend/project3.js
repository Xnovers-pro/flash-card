//practice  modules , (functions ,operators and return ),( prototypes and prototypal inheretance ) ,Date(),Map(),set(),map() , typeof, Symbol(), ,null ,filter(), JSON ,setInterval(), setTimeout, ( console.error() ,throw , isNaN() ,try{} ,catch{} and finally{} )
// (DOM) practice , prepend() , append() , document.createElement() , parentElement,children , remove()
// css scrollbar-color , ::after , ::before , transparent
for(let i = 1  ; i < document.getElementsByClassName("question").length ; i++){
    document.getElementsByClassName("question")[i].style.display = "none";
}
for(let i = 0  ; i < document.getElementsByClassName("answer").length ; i++){
    document.getElementsByClassName("answer")[i].style.display = "none";
}

let clickposi = 0;
let newheight = 0 ;
let perc = 0 ;
for(let i = 0 ; i < document.getElementsByClassName("imp-btn").length ; i++){
document.getElementsByClassName("imp-btn")[i].addEventListener("click" , function () { 
    this.parentElement.children[1].textContent = "Show Answer"
    document.getElementsByClassName("imp-btn")[1].setAttribute("data-lim" , document.getElementsByClassName("question").length-1)
 if(clickposi !== Number(this.getAttribute("data-lim"))){

   clickposi += Number(this.getAttribute("data-value"))
   newheight += (600/document.querySelectorAll(".question").length)*Number(this.getAttribute("data-value"))
    for(let i = 0 ; i < document.getElementsByClassName("question").length ; i++){
        document.getElementsByClassName("question")[i].style.display = "none";
        document.getElementsByClassName("answer")[i].style.display = "none";
    }

  perc += (100/(document.querySelectorAll(".question").length-1))*this.getAttribute("data-value")

    document.querySelector(".progress-bar div").style.width = newheight+"px"
    document.querySelector(".progress-bar div h4").textContent = perc + "%"
    document.querySelector(".progress-bar").children[1].textContent = clickposi + " of "+ (document.getElementsByClassName("question").length-1)
  
    document.getElementsByClassName("question")[clickposi].style.display = "block";
  }

})
}

let interchange = "question"
document.querySelector(".control-div").children[1].addEventListener("click" , function () {
    for(let i = 0 ; i < document.getElementsByClassName("question").length ; i++){
        document.getElementsByClassName("question")[i].style.display = "none";
        document.getElementsByClassName("answer")[i].style.display = "none";
    }
    if(interchange.includes("answer")){
        interchange = "question";
        this.textContent = "Show Answer"  
    }else{
        interchange = "answer"
        this.textContent = "Hide Answer"
    }
    document.getElementsByClassName(interchange)[clickposi].style.display = "block";
})