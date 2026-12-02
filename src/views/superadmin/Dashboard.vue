<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Chart from 'chart.js/auto'
import { DollarSign, Layers } from '@lucide/vue'

const salesChartCanvas = ref(null)
const salesTrendCanvas = ref(null)
let salesChart
let salesTrendChart
const salesLabels = ['January', 'February', 'March', 'April', 'May', 'June']
const salesData = [40, 20, 12, 30, 25, 45]

onMounted(() => {
    salesChart = new Chart(salesChartCanvas.value, {
        type: 'bar',
        data: {
            labels: salesLabels,
            datasets: [
                {
                    label: 'Sales',
                    data: salesData,
                    backgroundColor: '#008000',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    })

    salesTrendChart = new Chart(salesTrendCanvas.value, {
        type: 'line',
        data: {
            labels: salesLabels,
            datasets: [
                {
                    label: 'Sales trend',
                    data: salesData,
                    borderColor: '#008000',
                    backgroundColor: 'rgba(0, 128, 0, 0.15)',
                    borderWidth: 3,
                    pointBackgroundColor: '#008000',
                    pointRadius: 4,
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    })
})

onBeforeUnmount(() => {
    salesChart?.destroy()
    salesTrendChart?.destroy()
})
</script>

<template>
    <section class="w-full h-full">
        <div class="flex flex-row items-center justify-between gap-2">
            <div>
                <h1 class="text-lg font-bold">Dashboard</h1>
                <p class="text-gray-600 font-Poppins text-sm">Welcome to the Dashboard</p>
            </div>
            <div>
                <div class="px-4 py-2 rounded-4xl bg-green-200">
                    <span>A</span>
                </div>
            </div>
        </div>
        <div class="mt-2">
            <div class="grid grid-cols-5 gap-4 mt-4">
                <div class="flex justify-between bg-white p-4 rounded-lg">
                    <div>
                        <h1 class="text-sm text-gray-500">Total Sales</h1>
                        <p class="text-2xl font-bold">3,000</p>
                        <p class="text-xs text-gray-500 mt-2">Complete sales today</p>
                    </div>
                    <DollarSign class="w-6 h-6 text-green-500" />
                </div>
                <div class="flex justify-between bg-white p-4 rounded-lg">
                    <div>
                        <h1 class="text-sm text-gray-500">Low-stock Items</h1>
                        <p class="text-2xl font-bold">100</p>
                        <p class="text-xs text-gray-500 mt-2">At or below reorder level</p>
                    </div>
                    <Layers class="w-6 h-6 text-green-500" />
                </div>
                <div class="bg-white p-4 rounded-lg">
                    <h1 class="text-sm text-gray-500">Pending Transfer</h1>
                    <p class="text-2xl font-bold">50</p>
                    <p class="text-xs text-gray-500 mt-2">Awaiting review</p>
                </div>
                <div class="bg-white p-4 rounded-lg">
                    <h1 class="text-sm text-gray-500">Active Job Orders</h1>
                    <p class="text-2xl font-bold">10</p>
                    <p class="text-xs text-gray-500 mt-2">Pending or in progress</p>
                </div>
                <div class="bg-white p-4 rounded-lg">
                    <h1 class="text-sm text-gray-500">Overdue Credits</h1>
                    <p class="text-2xl font-bold">200</p>
                    <p class="text-xs text-gray-500 mt-2">Past their due date</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
            <div class="mt-4 rounded-lg bg-white p-4">
                <h2 class="mb-4 text-sm font-semibold text-gray-700">Sales Overview</h2>
                <div class="h-72">
                    <canvas ref="salesChartCanvas" aria-label="Monthly sales bar chart" role="img"></canvas>
                </div>
            </div>
            <div class="mt-4 rounded-lg bg-white p-4">
                <h2 class="mb-4 text-sm font-semibold text-gray-700">Sales Trend</h2>
                <div class="h-72">
                    <canvas ref="salesTrendCanvas" aria-label="Monthly sales line chart" role="img"></canvas>
                </div>
            </div>
        </div>
    </section>
</template>