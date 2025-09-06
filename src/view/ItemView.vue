<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'

const store = useTodoStore()

const newName = ref('')
const newDeadlineDate = ref('')
const newPriority = ref<'Important' | 'To do' | 'Optional'>('To do')
const hideCompleted = ref(false)
const limit = ref(5)

const totalCount = computed(() => store.todos.length)
const completedCount = computed(() => store.completedTodos.length)
const search = ref('')
const sortBy = ref<'priority' | 'deadlineDate'>('deadlineDate')

const filteredTasks = computed(() => {
    return store.onGoingTodos
        .filter(t => t.name.toLowerCase().includes(search.value.toLowerCase()))
        .sort((a, b) => {
            if (sortBy.value === 'priority') {
                const order = { Important: 1, 'To do': 2, Optional: 3 }
                return order[a.priority] - order[b.priority]
            } else {
                return new Date(a.deadlineDate).getTime() - new Date(b.deadlineDate).getTime()
            }
        })
})

const getTodos = computed(() => {
    const list = hideCompleted.value ? store.onGoingTodos : store.todos
    return list.slice(0, limit.value)
})

function addTodo() {
    if (!newName.value || !newDeadlineDate.value || !newPriority.value) return
    store.addTodo(newName.value, new Date(newDeadlineDate.value), newPriority.value)
    newName.value = ''
    newDeadlineDate.value = ''
    newPriority.value = 'To do'
}

function removeTodo(id: string) {
    store.deleteTodo(id)
}

function showMore() {
    limit.value += 5
}

function showLess() {
    limit.value = 5
}

function priorityCategory(priority: string) {
    return {
        Important: 'text-danger',
        'To do': 'text-warning',
        Optional: 'text-muted'
    }[priority]
}
</script>


<template>
    <div class="card">
        <form @submit.prevent="addTodo">
            <input class="m-2 rounded" v-model="newName" placeholder="Task name" required />
            <input class="m-2 rounded" v-model="newDeadlineDate" type="date" required />
            <select class="m-2 rounded" v-model="newPriority">
                <option value="Important">Important</option>
                <option value="To do">To do</option>
                <option value="Optional">Optional</option>
            </select>
            <label class="m-2">
                <input type="checkbox" v-model="hideCompleted" />
                Hide completed
            </label>
            <button class="m-2" type="submit">Add Task</button>
        </form>

        <div>{{ completedCount }} / {{ totalCount }} completed</div>

        <ul>
            <li class="d-flex justify-content-between mt-4 border rounded p-4" v-for="note in getTodos" :key="note.id">
                <input type="checkbox" v-model="note.completed" />
                <span :class="{ done: note.completed }">{{ note.name }}</span>
                <span>{{ note.deadlineDate.toLocaleDateString() }}</span>
                <span :class="priorityCategory(note.priority)">{{ note.priority }}</span>
                <button @click="removeTodo(note.id)">Delete</button>
            </li>
        </ul>

        <button @click="showLess" v-if="limit >= store.todos.length">Show less</button>
        <button @click="showMore" v-else>Show more</button>
    </div>
</template>


<style scoped>
ul {
    list-style-type: none;
}

select {
    padding: 8px 15px;
    margin: 5px 0px;
    box-sizing: border-box;
    border: 1px solid #ccc;
    font-size: 18px !important;
    font-weight: 300;
}

button[type="submit"]:hover {
    background: #fff !important;
}

.card {
    padding: 30px 40px;
    margin-top: 60px;
    margin-bottom: 60px;
}

.done {
    text-decoration: line-through;
    color: #6c757d;
}

input,
textarea,
button {
    padding: 8px 15px;
    border-radius: 5px !important;
    box-sizing: border-box;
    border: 1px solid #ccc;
    font-size: 18px !important;
    font-weight: 300
}

input:focus,
textarea:focus {
    border: 1px solid #000000;
    font-weight: 200
}

li div:hover {
    background-color: #6c757d;
    color: white;
}

.btn:hover {
    border-color: red;
    color: red;
}

span {
    margin-top: 15px;
}
</style>