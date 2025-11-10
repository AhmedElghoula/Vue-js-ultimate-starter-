<template>
  <div class="mb-4">
    <label v-if="label" class="block mb-1 text-sm font-medium">{{ label }}</label>

    <Field :name="name" v-slot="{ field, errors }">
      <slot v-bind="field" />

      <small v-if="errors[0]" class="text-red-500">{{ errors[0] }}</small>
    </Field>
  </div>
</template>

<script setup lang="ts">
import { Field } from 'vee-validate'

defineProps<{
  name: string
  label?: string
}>()
</script>
