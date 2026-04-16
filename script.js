import { Analytics } from '@vercel/analytics/react';

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const totalTasks = document.getElementById('total-tasks');
const doneTasks = document.getElementById('done-tasks');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Page load pe purane tasks dikhao
document.addEventListener('DOMContentLoaded', renderTodos);

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') return;

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);
    saveTodos();
    renderTodos();
    todoInput.value = '';
}

function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? {...todo, completed: !todo.completed} : todo
    );
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = '';
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span onclick="toggleTodo(${todo.id})" style="cursor:pointer; flex:1;">
                ${todo.completed ? '✅' : '⬜'} ${todo.text}
            </span>
            <button onclick="deleteTodo(${todo.id})" style="background:red; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">X</button>
        `;
        if (todo.completed) li.classList.add('completed');
        todoList.appendChild(li);
    });

    totalTasks.textContent = todos.length;
    doneTasks.textContent = todos.filter(t => t.completed).length;
}
<Analytics/>