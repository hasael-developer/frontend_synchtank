<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="form.title" placeholder="Title" required />
    <input v-model="form.artist" placeholder="Artist" required />
    <input v-model="form.isrc" placeholder="ISRC" required />
    <input v-model="form.duration" placeholder="Duration (mm:ss)" required />

    <button type="submit">{{ isEditing ? 'Update' : 'Create' }}</button>
  </form>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useTrackStore } from '../stores/trackStore'

const store = useTrackStore()
const form = ref({ title: '', artist: '', isrc: '', duration: '' })

const isEditing = computed(() => store.selectedTrack !== null)

watch(() => store.selectedTrack, (track) => {
  if (track) form.value = { ...track, duration: formatDuration(track.duration) }
})

const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

const parseDuration = (mmss) => {
  const [m, s] = mmss.split(':').map(Number)
  return m * 60 + s
}

const handleSubmit = async () => {
  const payload = { ...form.value, duration: parseDuration(form.value.duration) }

  if (isEditing.value) {
    await store.updateTrack({ ...store.selectedTrack, ...payload })
  } else {
    await store.createTrack(payload)
  }

  form.value = { title: '', artist: '', isrc: '', duration: '' }
  store.selectedTrack = null
}
</script>