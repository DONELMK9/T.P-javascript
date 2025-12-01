const title = document.querySelector("titre");
const category  = document.querySelector("#categorie");
const description = document.querySelector("#description");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todo-list");
const dialog = document.getElementById("todoDialog");
const showButton = document.getElementById("showButton");
const closeButton = document.getElementById("closeButton");



let todos = []

function affichePopup() {
    dialog.showMOdal();
}
function fermePopup() {
    dialog.closest();
}
showButton.addEventListener('click', affichePopup);
closeButton.addEventListener('click', fermePopup);


 function saveTodos() {
    const todostring = JSON.stringify(todos);
    localStorage.setItem('todos', todostring);
 }
function loadTodos() {
    const todostring = localStorage.getItem('todos');
    if (!todostring) return;
}

function displayTodos() {
    todoList.innerHTML = '';
    todos.forEach((todos, index) => {
        const li = document.createElement('li');
        li.innerHTML = 
          <strong>${title}</strong> [${category}]<br>
          $[{description}]<br>
          <button onclick="deleteTodo(${index})">supprimer</button>;
          todoList.appendChild(li);

    });
}
function addBtn(title, category, description){
    if (title.trim() === '') return;
    todos.push({title,category,description});
    saveTodos();
    displayTodos();
}

function deleteTodo(index) {
    todos.splice(index,1);
    saveTodos();
    displayTodos();
}


Form.addEventListerner("submit", function(e)) {
    e.preventDefault();

    const title = document.querySelector("#titre").value;
    const category = document.querySelector("#categorie").value;
    const description = document.querySelector("#description").value;
    
addBtn(title,category,description);
from.rest();
fermePopup();
}
loadTodos();