// Ambil elemen
const todoInput = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const todoList = document.getElementById('todo-list')
const errorMsg = document.getElementById('error-msg')

// State
let todos =
JSON.parse(localStorage.getItem('todos')) || []

let currentFilter = 'all'


// ======================
// SIMPAN DATA
// ======================
function saveToLocalStorage() {

    localStorage.setItem(
        'todos',
        JSON.stringify(todos)
    )

}


// ======================
// RENDER TODO
// ======================
function renderTodos() {

    todoList.innerHTML = ''

    // FILTER
    const filteredTodos =
    todos.filter(todo => {

        if (currentFilter === 'active') {
            return !todo.completed
        }

        if (currentFilter === 'completed') {
            return todo.completed
        }

        return true

    })


    // LOOP TODO
    filteredTodos.forEach((todo) => {

        const li =
        document.createElement('li')

        li.className =
        'flex justify-between items-center p-4 border border-pink-200 bg-pink-50 rounded-2xl shadow-sm'


        li.innerHTML = `

        <span
        onclick="toggleTodo(${todo.id})"
        style="
        cursor:pointer;
        ${
            todo.completed
            ?
            'text-decoration: line-through; color: gray;'
            :
            'color: #ec4899;'
        }
        ">

        ${todo.text}

        </span>


        <div class="flex gap-3">

            <button
            onclick="editTodo(${todo.id})"
            class="text-pink-500 hover:text-pink-700">

            ✏️

            </button>


            <button
            onclick="deleteTodo(${todo.id})"
            class="text-rose-500 hover:text-rose-700">

            🗑️

            </button>

        </div>

        `

        todoList.appendChild(li)

    })

    saveToLocalStorage()

}


// ======================
// TAMBAH TODO
// ======================
function addTodo() {

    const value =
    todoInput.value.trim()

    // VALIDASI
    if (value === '') {

        todoInput.classList.add('error')

        errorMsg.classList.remove('hidden')

        return

    }

    // TODO BARU
    const todoBaru = {

        id: Date.now(),

        text: value,

        completed: false

    }

    todos.push(todoBaru)

    renderTodos()

    todoInput.value = ''

}


// ======================
// HILANGKAN ERROR
// ======================
todoInput.addEventListener(
'input',
() => {

    todoInput.classList.remove('error')

    errorMsg.classList.add('hidden')

}
)


// ======================
// TOMBOL ADD
// ======================
addBtn.addEventListener(
'click',
addTodo
)


// ======================
// ENTER
// ======================
todoInput.addEventListener(
'keypress',
(e) => {

    if (e.key === 'Enter') {

        addTodo()

    }

}
)


// ======================
// TOGGLE TODO
// ======================
window.toggleTodo =
(id) => {

    todos =
    todos.map(todo => {

        if (todo.id === id) {

            return {

                ...todo,

                completed: !todo.completed

            }

        }

        return todo

    })

    renderTodos()

}


// ======================
// HAPUS TODO
// ======================
window.deleteTodo =
(id) => {

    todos =
    todos.filter(
    todo => todo.id !== id
    )

    renderTodos()

}


// ======================
// EDIT TODO
// ======================
window.editTodo =
(id) => {

    const todo =
    todos.find(
    t => t.id === id
    )

    const newText =
    prompt(
        'Edit tugas:',
        todo.text
    )

    if (
        newText &&
        newText.trim()
    ) {

        todos =
        todos.map(t => {

            if (t.id === id) {

                return {

                    ...t,

                    text: newText.trim()

                }

            }

            return t

        })

        renderTodos()

    }

}


// ======================
// FILTER
// ======================
function setFilter(type) {

    currentFilter = type

    renderTodos()

}


// ======================
// TOMBOL FILTER
// ======================
document
.getElementById('all-btn')
.onclick =
() => setFilter('all')


document
.getElementById('active-btn')
.onclick =
() => setFilter('active')


document
.getElementById('completed-btn')
.onclick =
() => setFilter('completed')


// ======================
// RENDER AWAL
// ======================
renderTodos()