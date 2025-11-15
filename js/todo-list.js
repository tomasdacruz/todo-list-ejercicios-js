const TODOS = [
  {
    title: "Comprar Pan",
    date: "2025-04-19",
    completed: false,
  },
  {
    title: "Estudiar JavaScript",
    date: "2025-10-20",
    completed: true,
  },
  {
    title: "Hacer ejercicio",
    date: "2025-03-06",
    completed: false,
  },
  {
    title: "Leer un libro",
    date: "2025-05-23",
    completed: true,
  },
  {
    title: "Llamar a mamá",
    date: "2025-12-08",
    completed: false,
  },
];

const listaTodoHTML = document.getElementById("lista-todo");

console.dir(listaTodoHTML);

for(let todo of TODOS) {
    listaTodoHTML.innerHTML += `<div class="todo-item">
                            <div class="todo-check">
                                <input class="form-check-input" type="checkbox">
                                <label class="form-check-label" for="checkDefault">
                            </div>
                            <div class="todo-info">
                                <div class="todo-title">${todo.title}</div>
                                <div class="todo-date">${todo.date}</div>
                            </div>
                            <div class="todo-actions">
                                <button class="btn btn-sm btn-primary"><i class="fa-solid fa-pen text-white"></i></button>
                                <button class="btn btn-sm btn-danger"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>`;
}