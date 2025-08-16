const todoInput=document.querySelector(  ".todo-input");
const todoButton=document.querySelector( ".todo-button");
const todoList=document.querySelector(".todo-list");
const filteroption=document.querySelector(".filter-todo");

document.addEventListener("DOMContentLoaded", getlocalTodos);
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
filteroption.addEventListener("change", filterTodo);

function addTodo(event) {
    event.preventDefault();
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");
    const newTodo = document.createElement("li");
    newTodo.classList.add("todo-item");
    todoDiv.append(newTodo);
    savelocalTodo(todoInput.value);


    const completedButoon=document.createElementNS("button" );
    completedButoon.innerHTML=<i class="fas fa-check-circle"></i>;
    completedButoon.classList.add("compele-btn");
    todoButton.appendChild(completedButoon) 

        const trashButton=document.createElement("button");
        trashButton.innerHTML='<i class="fas fa-trash"></li>';
        trashButton.classList.add("teash-bnt");
        todoDiv.appendChild(trashButton);

       todoList.appendChild(todoDiv);
       todoInput.value="";
}
 function deleteCheck(e) {
    const iteme=target;
    
    if(iteme.classList(0)==="trash-btn") {
        const todo =item .parentElemnt;
        todo.classList.add("slide");

            removelocalTodos(todo);
            todo.addEventListener("transitionend",function(){
                todo.remove
            }) ; 
    }

    if(item.classList(0)==="compelete-bnt"){
        const todo=item.parentElemnt;
        todo.classList.toggle("comleted");

    }

 }

function filterTodo(e){
    const todos=todoList.childNodes;
    todos.forEach(function(todo){
        switch(e.target.value){
            case "all":
               todo.style.display ="flex";
               break;
               case "completed":
                if(todo.classList.containes("completed")){
                    todo.style.display = "flex";
                } else {
                    todo.style.display ="none";
                }
                break;
                case "incomplete":
                    if(!todo.classList.contains("compeleted")){
                        todo.style.display ="flex";
                    } else {
                        todo.style.display=none;
                    }
                    break;
        }
    }); 
}

function savelocalTodos(todo){
    let todos;
    if(localStorage.getItem("todos") === null){
        todos =[];
    } else{
        todos =JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo);
    localStorage.setItem("todos",JSON.stringify(todos));
}

function getlocalTodos(){
    if(localStorage.getItem("todos")===null){
        todos =[];
    } else {
        todos =JSON.parse(localStorage.getItem("todos"));
    }
    todos.forEach(function(todo){
        const todoDiv =document.createElement("div");
        todoDiv.classList.add("todo");
        const newTodo = document.createElement("li");
        newTodo.innerHTML = todo;
        newTodo.classList.add("todo-item");
        todoDiv.appendChild(newTodo)

        const completedButton =document.createElement("button");
        completedButoon.innerHTML = '<i class="fas fa-trash"></li>';
        completedButton.classList.add("complete-bnt");
        todoDiv.appendChild(completedButton);




        const trashButton =document.createElement("button");
        trashButton.innerHTML ='<i class="fas fa-trash"></li>';
        trashButton.appendChild.add("compelet-bnt");
        todoDiv.appendChild(trashButton);
        todoList.appendChild(todoDiv);
    
    });
}

function removelocalTodos(todo){
    let todos;
    if( localStorage.getItem("todos")===null){
        todo =[];
    } else {
        todo =JSON.parse(localStorage.getItem("todos"));
    }
    
}