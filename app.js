const title = document.querySelector("titre");
const category  = document.querySelector("#categorie");
const description = document.querySelector("#description");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todo-list");


let todos = []
Form.addEventListerner("submit", function(e)) {
    e.preventDefault();

    const title = document.querySelector("#titre").value;
    const category = document.querySelector("#categorie").value;
    const description = document.querySelector("#description").value;
    
    const tache = {
        id: Date.now(),
        title: titre,
        category: categorie,
        description: description,

    };
    todos.push(newTodo);
    saveTodos();
    displayTodos();
    
 }


 function saveTodos() {
    localStorage.setItem("todos", JSON,stringify(todos));
 }
function loadTodos() { const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
        todos = JSON.parse(storedTodos)
    }}

function deleteTodo(id, element) {
    if (!confirm("voulez-vous vraiment supprimer cette tache ?")) return;

}
element.classList.add("removing");
    
 
 function displayTodos() {
    todoList.innerHTML = "";

    todos.forEach(todo => {
        const div = document.createElement("div");
        div.classList.add("todo");
        
        if (["affiche","modifier","supprimer"]).includes(tache.category) {
            div.classList.add(tache.category);
        } else{
            div.classList.add("other");
        }
        div.innerHTML = <h2></h2>
    })

    }

 











function save() {
    localStorage.setItem("todos", JSON.stringify(todos))
}