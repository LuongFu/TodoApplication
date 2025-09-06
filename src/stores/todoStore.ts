import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
export type Priority = 'Important' | 'To do' | 'Optional'

export interface Todo {
    id: string
    name: string
    createdDate: Date
    deadlineDate: Date
    priority: Priority
    completed: boolean
}

export const useTodoStore = defineStore('task', {
    state: () => ({
        todos: [
            { name: 'text 1', createdDate: new Date(), deadlineDate: new Date('10/12/2025'), priority: 'To do', completed: false },
            { name: 'text 2', createdDate: new Date(), deadlineDate: new Date('13/12/2024'), priority: 'Important', completed: false },
            { name: 'text 3', createdDate: new Date(), deadlineDate: new Date('10/12/2024'), priority: 'To do', completed: false },
            { name: 'text 4', createdDate: new Date(), deadlineDate: new Date('10/11/2025'), priority: 'Optional', completed: false },
            { name: 'text 5', createdDate: new Date(), deadlineDate: new Date('10/12/2024'), priority: 'Optional', completed: false },
            { name: 'text 6', createdDate: new Date(), deadlineDate: new Date('10/12/2025'), priority: 'To do', completed: false },
            { name: 'text 7', createdDate: new Date(), deadlineDate: new Date('10/09/2025'), priority: 'Important', completed: false },
            { name: 'text 8', createdDate: new Date(), deadlineDate: new Date('10/12/2024'), priority: 'To do', completed: false },
            { name: 'text 9', createdDate: new Date(), deadlineDate: new Date('10/12/2026'), priority: 'Optional', completed: false },
        ] as Todo[]
    }),

    getters: {
        onGoingTodos: (state) =>
            state.todos.filter((t) => !t.completed),

        completedTodos: (state) =>
            state.todos.filter((t) => t.completed),

        expiredTodos: (state) =>
            state.todos.filter((t) => !t.completed && new Date(t.deadlineDate) < new Date())
    },

    actions: {
        addTodo(name: string, deadlineDate: Date, priority: Priority) {
            const newTodo: Todo = {
                id: uuidv4(),
                name,
                createdDate: new Date(),
                deadlineDate,
                priority,
                completed: false
            }
            this.todos.push(newTodo)
        },

        markCompleted(id: string) {
            const todo = this.todos.find((t) => t.id === id)
            if (todo) todo.completed = true
        },

        deleteTodo(id: string) {
            this.todos = this.todos.filter((t) => t.id !== id)
        }
    }
})