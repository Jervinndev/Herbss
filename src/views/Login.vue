<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const Username = ref('')
const password = ref('')

const handlelogin = () => {
    if (Username.value === 'admin' && password.value === 'password') {
        router.push('/dashboard')
    } else {
        alert('Invalid username or password')
    }
}
</script>

<template>
    <section class="flex flex-col items-center justify-center h-screen bg-gray-100">
        <div class="bg-white p-6 w-96 rounded-xl">
            <form action="" class="flex flex-col space-y-4">
                <div class="flex flex-col items-center justify-center gap-2">
                    <img src="/src/assets/logo - Copy.png" alt="Logo" class="w-15 h-15 mb-2 rounded-2xl" />
                    <h1 class="font-bold text-xl text-green-900">Herb And Angel MotorShop</h1>
                    <p class="text-gray-600">Please enter your credentials to login</p>
                </div>
                <div class="flex flex-col gap-1 pt-10">
                    <label for="username">Username</label>
                    <input v-model="Username" type="text" id="username" placeholder="Username"
                        class="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div class="flex flex-col gap-1">
                    <label for="password">Password</label>
                    <input v-model="password" type="password" id="password" placeholder="Password"
                        class="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <button type="submit" @click="handlelogin"
                    class="bg-green-700 text-white py-2 px-4 rounded hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500">Login</button>
                <p class="text-gray-600 text-sm text-center pt-4">Forgot your password?</p>
            </form>
        </div>
    </section>
</template>