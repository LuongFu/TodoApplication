<script setup>
import SidebarView from './view/SidebarView.vue'
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
const previewOngoing = todoStore.onGoingTodos.slice(0, 5)
const previewCompleted = todoStore.completedTodos.slice(0, 5)

</script>

<template>
  <div class="row">
    <div class="row d-flex">
      <div class="d-inline text-center w-25">
        <SidebarView />
      </div>
      <div class="d-inline text-center w-50">
        <main>
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
