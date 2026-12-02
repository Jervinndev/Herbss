<script setup>
import Sidebar from '../../components/sidebar.vue'
</script>


<template>
    <section class="flex flex-row h-screen bg-gray-100">
        <div class="p-4 h-full">
            <Sidebar />
        </div>
        <div class="flex-1 p-4 pl-0 h-full overflow-y-auto">
            <router-view />
        </div>
    </section>
</template>