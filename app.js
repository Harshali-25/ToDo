let btn=document.querySelector("#addTaskBtn");
let ul=document.querySelector("#taskList");
let inp=document.querySelector("#taskInput");


btn.addEventListener("click" ,function(){
    let item= document.createElement("li");
    item.innerText= inp.value;
    
    let delBtn=document.createElement("button");
    delBtn.innerText="Delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="" ;
});

ul.addEventListener("click", function(event){
    if(event.target.classList.contains("delete")){
        event.target.parentElement.remove();
        console.log("deleted");
        
    }
});