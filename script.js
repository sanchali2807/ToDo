
const input = document.getElementById("toInput");
const btn = document.getElementById("inputBtn");
const taskList = document.getElementById("taskList");

btn.addEventListener("click",function(){
    const task = input.value;
    if(task === "")return;
    const newTask = document.createElement("li");
    newTask.textContent = task;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent =" X ";
    deleteBtn.classList.add("delete"); // a class to the button 
    newTask.appendChild(deleteBtn);
    taskList.appendChild(newTask);
    input.value = " ";
})

taskList.addEventListener("click" , function(e){
    if(e.target.classList.contains("delete")){
        e.target.parentElement.remove();
    }
})