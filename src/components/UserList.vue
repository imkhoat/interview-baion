<template>
  <div class="w-full min-h-[calc(100vh-4rem)] flex flex-col p-6">
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">User List</h1>
      <div class="flex items-center gap-4 flex-wrap">
        <Input
          v-model="searchQuery"
          type="text"
          placeholder="Search by name, email, or role..."
          class="flex-1 max-w-md"
        />
        <div class="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg border border-gray-200">
          Showing: <span class="font-semibold text-gray-900">{{ filteredUsers.length }}</span> / <span class="font-semibold text-gray-900">{{ users.length }}</span> users
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-auto">
      <div class="grid grid-cols-1 gap-4 p-4">
        <UserListItem
          v-for="user in filteredUsers"
          :key="user.id"
          :user="user"
        />
      </div>
      <div v-if="filteredUsers.length === 0" class="p-8 text-center text-gray-500">
        <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-lg font-medium text-gray-900 mb-1">No users found</p>
        <p class="text-sm text-gray-500">Try adjusting your search query</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import UserListItem from './UserListItem.vue'
import Input from '../Input.vue'
import { USERS } from '../constants/users.js'

// Refs
const searchQuery = ref('')
const users = ref(USERS)

// Filtered users - optimized
const filteredUsers = computed(() => {
  if (!searchQuery.value.trim()) {
    return users.value
  }
  
  const query = searchQuery.value.toLowerCase().trim()
  
  return users.value.filter(user => 
    user.name.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query) ||
    user.role.toLowerCase().includes(query)
  )
})
</script>
