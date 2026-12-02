import { createWebHistory, createRouter } from 'vue-router'
import Main from '../components/layout/mainlayout.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/superadmin/Dashboard.vue'
import Inventory from '../views/superadmin/inventory.vue'
import PointOfSale from '../views/superadmin/Pointofsale.vue'
import Branches from '../views/superadmin/Branches.vue'
import Stocktransfer from '../views/superadmin/Stocktransfer.vue'
import MechanicScheduke from '../views/superadmin/MechanicScheduke.vue'
import Reports from '../views/superadmin/Reports.vue'
import Users from '../views/superadmin/Users.vue'
import Customers from '../views/superadmin/Customers.vue'
import Help from '../views/superadmin/Help.vue'
import Jobs from '../views/superadmin/JobOrders.vue'

const routes = [
    { path: '/', component: Login },
    {
        path: '/main',
        component: Main,
        redirect: '/dashboard',
        children: [
            {
                path: '/dashboard',
                component: Dashboard
            },
            {
                path: '/inventory',
                component: Inventory
            },
            {
                path: '/pos',
                component: PointOfSale
            },
            {
                path: '/branches',
                component: Branches
            },
            {
                path: '/stock-transfer',
                component: Stocktransfer
            },
            {
                path: '/mechanic-schedule',
                component: MechanicScheduke
            },
            {
                path: '/reports',
                component: Reports
            },
            {
                path: '/users',
                component: Users
            },
            {
                path: '/customers',
                component: Customers
            },
            {
                path: '/help',
                component: Help
            },
            {
                path: '/job-orders',
                component: Jobs
            }
        ]
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})