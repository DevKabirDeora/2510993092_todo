const inputbox = document.getElementById("input");
const addtask = document.getElementById("button");
const list = document.getElementById("ul");
let todo = [];
function addtodo(){
    const task = inputbox.value.trim();
    if(task === ""){
        return;
    }
    todo.push(task);
    inputbox.value = "";
    rendertodo();
}
function creattodo(item,index){
    const li = document.createElement("li");
    li.textContent = item;
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";

    deletebtn.addEventListener("click",()=>{
        deleteItem(index);
    });
    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";

    editbtn.addEventListener("click",()=>{
        editList(index);
    });
    li.appendChild(deletebtn);
    li.appendChild(editbtn);
    return li;
}
function editList(index){
    const newtask=prompt("Enter new task");
    if(newtask.trim() == ""){
        return;
    }
    todo[index]=newtask
    rendertodo()
}
function deleteItem(index){
    todo.splice(index,1);
    rendertodo();
}
function rendertodo(){
    list.innerHTML = "";
    todo.forEach((item,index)=>{
        const li = creattodo(item,index);
        list.appendChild(li);
    });
}
addtask.addEventListener("click",addtodo);