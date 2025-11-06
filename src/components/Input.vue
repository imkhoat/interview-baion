<template>
  <input
    :value="value"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="inputClasses"
    @input="handleInput"
    @focus="handleFocus"
    @blur="handleBlur"
  />
</template>

<script setup>
import { computed, useAttrs, ref } from 'vue'
import { twMerge } from 'tailwind-merge'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'error', 'success'].includes(value)
  }
})

const value = ref(props.modelValue)
const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

const attrs = useAttrs()

const inputClasses = computed(() => {
  const baseClasses = 'px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors'
  
  const variantClasses = {
    default: 'border-gray-300 focus:ring-blue-500 focus:border-blue-500',
    error: 'border-red-500 focus:ring-red-500 focus:border-red-500',
    success: 'border-green-500 focus:ring-green-500 focus:border-green-500'
  }
  
  const disabledClasses = props.disabled ? 'bg-gray-100 cursor-not-allowed opacity-50' : ''
  
  // Use twMerge to intelligently merge classes, resolving conflicts
  return twMerge(
    baseClasses,
    variantClasses[props.variant],
    disabledClasses,
    attrs.class
  )
})

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
}

const handleFocus = (event) => {
  emit('focus', event)
}

const handleBlur = (event) => {
  emit('blur', event)
}
</script>

