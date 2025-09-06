<script setup lang="ts">
import { useTodoStore } from '@/stores/todoStore'
import { computed, ref } from 'vue'
import ItemView from './ItemView.vue'


</script>

<template>
    <h1 class="text-center">Ongoing View</h1>
    <ItemView />
    <!-- <h1 class="text-center">Ongoing View</h1>
    

        <div class="border rounded d-flex" v-for="task in filteredTasks" :key="task.id"
            :class="{ expired: new Date(task.deadlineDate) < new Date() }">
            <p>{{ task.name }} - {{ task.deadlineDate.toLocaleDateString() }}</p>
        </div>
    </div> -->
</template>

<style scoped>
.expired {
    color: red;
    font-weight: bold;
}
</style>