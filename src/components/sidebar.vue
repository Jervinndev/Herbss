<script setup>
import { ref } from 'vue'
import { Columns2, Bolt, LogOut, LayoutGrid, Package, ReceiptText, CalendarCheck, LayersPlus, DiagramFlowVertical, BriefcaseBusiness, MessageCircleExclamationPoint, UserRound, Users, CircleQuestionMark } from '@lucide/vue'

const Iscollapsed = ref(false)

const toggleSidebar = () => {
    Iscollapsed.value = !Iscollapsed.value
}
</script>

<template>
    <section class="flex flex-row h-full">
        <aside class="h-full bg-white text-white top-0 left-0 rounded-2xl transition-all duration-100"
            :class="Iscollapsed ? 'w-20' : 'w-80'">
            <div class="p-4">
                <div class="flex items-start justify-between gap-2"
                    :class="Iscollapsed ? 'grid grid-cols-1 gap-0' : 'flex'">
                    <div class="flex items-center gap-2 mb-4">
                        <img src="/src/assets/logo - Copy.png" alt="Logo" class="w-12 h-12 mb-2 rounded-lg" />
                        <div v-if="!Iscollapsed">
                            <h1 class="text-md font-semibold text-green-900">Herb & Angel</h1>
                            <p class="text-sm text-gray-400">Dalig Main</p>
                        </div>
                    </div>
                    <div class="flex items-center justify-center gap-2 p-2 bg-gray-100 rounded-lg">
                        <Columns2 class="text-black/50" @click="toggleSidebar" />
                    </div>
                </div>
                <div class="grid gap-2 font-Poppins text-sm text-green-950"
                    :class="Iscollapsed ? 'grid-cols-1' : 'grid-cols-2'">
                    <router-link to="/settings" class="flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
                        <Bolt />
                        <h1 v-if="!Iscollapsed">Settings</h1>
                    </router-link>
                    <button class="flex items-center gap-2 p-2 bg-red-100 text-red-700 rounded-lg">
                        <LogOut />
                        <h1 v-if="!Iscollapsed">Logout</h1>
                    </button>
                </div>
                <ul class="pt-4 grid gap-2 font-Poppins text-sm">
                    <div>
                        <router-link to="/dashboard"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <LayoutGrid />
                            <h1 v-if="!Iscollapsed">Dashboard</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/inventory"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <Package />
                            <h1 v-if="!Iscollapsed">Inventory</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/pos"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <ReceiptText />
                            <h1 v-if="!Iscollapsed">POS</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/mechanic-schedule"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <CalendarCheck />
                            <h1 v-if="!Iscollapsed">Mechanic Schedule</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/stock-transfer"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <LayersPlus />
                            <h1 v-if="!Iscollapsed">Stock Transfer</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/branches"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <DiagramFlowVertical />
                            <h1 v-if="!Iscollapsed">Branches</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/job-orders"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <BriefcaseBusiness />
                            <h1 v-if="!Iscollapsed">Job Orders</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/reports"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <MessageCircleExclamationPoint />
                            <h1 v-if="!Iscollapsed">Reports</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/users"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <UserRound />
                            <h1 v-if="!Iscollapsed">Users</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/customers"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <Users />
                            <h1 v-if="!Iscollapsed">Customers</h1>
                        </router-link>
                    </div>
                    <div>
                        <router-link to="/help"
                            class="flex items-center gap-2 p-2.5 text-green-950 rounded-md hover:bg-green-50 hover:text-green-900"
                            active-class="bg-green-700 !text-green-50 hover:bg-green-700">
                            <CircleQuestionMark />
                            <h1 v-if="!Iscollapsed">Help</h1>
                        </router-link>
                    </div>
                </ul>
            </div>
            <div>

            </div>
        </aside>
    </section>
</template>