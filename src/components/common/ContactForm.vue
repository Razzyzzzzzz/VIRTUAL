<script setup lang="ts">
import { reactive, ref } from 'vue'

type FieldKey = 'name' | 'email' | 'subject'

const initialForm = () => ({
  name: '',
  email: '',
  subject: '',
  type: 'Business',
  message: '',
})

const form = reactive(initialForm())
const errors = reactive<Record<string, string>>({})
const state = ref<'idle' | 'loading' | 'success'>('idle')

const fields: {
  key: FieldKey
  label: string
  type: string
  autocomplete: string
  placeholder: string
}[] = [
  { key: 'name', label: 'Full name', type: 'text', autocomplete: 'name', placeholder: 'Juan Dela Cruz' },
  { key: 'email', label: 'Email address', type: 'email', autocomplete: 'email', placeholder: 'you@company.com' },
  { key: 'subject', label: 'Subject', type: 'text', autocomplete: 'off', placeholder: 'How can we help?' },
]

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-200 bg-mist px-4 py-3 transition focus:border-teal focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal/15'

function validate() {
  for (const key of Object.keys(errors)) delete errors[key]

  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
    errors.email = 'Enter a valid email address.'
  if (!form.subject.trim()) errors.subject = 'Subject is required.'
  if (form.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.'

  return Object.keys(errors).length === 0
}

// Demo only: replace the timeout with a real API call once there is a backend
async function submit() {
  if (!validate()) return
  state.value = 'loading'
  await new Promise((resolve) => setTimeout(resolve, 900))
  state.value = 'success'
}

function reset() {
  Object.assign(form, initialForm())
  state.value = 'idle'
}
</script>

<template>
  <div v-if="state === 'success'" class="rounded-lg border border-teal/40 bg-teal/5 p-8" role="status">
    <h3 class="text-2xl font-bold">Demo submission complete</h3>
    <p class="mt-2 text-slate-600">
      This form is not connected to a backend, so no message was sent. Please email
      <a href="mailto:support@apprenticesync.com" class="break-all text-teal underline">
        support@apprenticesync.com
      </a>
      directly.
    </p>
    <button type="button" class="btn btn-o mt-5" @click="reset">Reset</button>
  </div>

  <form v-else novalidate class="grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
    <fieldset class="sm:col-span-2">
      <legend class="mb-2 text-sm font-semibold text-navy">I am a</legend>
      <div class="grid grid-cols-2 gap-2 rounded-xl bg-mist p-1.5">
        <label v-for="option in ['Business', 'Apprentice']" :key="option" class="cursor-pointer">
          <input v-model="form.type" type="radio" name="type" :value="option" class="peer sr-only" />
          <span
            class="block rounded-lg py-2.5 text-center text-sm font-semibold text-slate-500 transition peer-checked:bg-white peer-checked:text-teal peer-checked:shadow peer-focus-visible:ring-2 peer-focus-visible:ring-teal"
          >
            {{ option }}
          </span>
        </label>
      </div>
    </fieldset>

    <div v-for="field in fields" :key="field.key" :class="field.key === 'subject' ? 'sm:col-span-2' : ''">
      <label :for="field.key" class="text-sm font-semibold text-navy">{{ field.label }}</label>
      <input
        :id="field.key"
        v-model="form[field.key]"
        :type="field.type"
        :autocomplete="field.autocomplete"
        :placeholder="field.placeholder"
        :aria-invalid="!!errors[field.key]"
        :class="inputClass"
      />
      <p v-if="errors[field.key]" class="mt-1 text-sm text-red-600">{{ errors[field.key] }}</p>
    </div>

    <div class="sm:col-span-2">
      <label for="message" class="text-sm font-semibold text-navy">Message</label>
      <textarea
        id="message"
        v-model="form.message"
        rows="5"
        placeholder="Tell us about your goals..."
        :aria-invalid="!!errors.message"
        :class="inputClass"
      />
      <p v-if="errors.message" class="mt-1 text-sm text-red-600">{{ errors.message }}</p>
    </div>

    <button
      type="submit"
      class="btn btn-p cursor-pointer justify-center disabled:opacity-60 sm:col-span-2"
      :disabled="state === 'loading'"
    >
      {{ state === 'loading' ? 'Sending…' : 'Send message' }}
    </button>
  </form>
</template>