<template>
  <table>
    <thead>
      <tr><th>Title</th><th>Artist</th><th>ISRC</th><th>Duration</th><th>Actions</th></tr>
    </thead>
    <tbody>
      <tr v-for="track in store.tracks" :key="track.id">
        <td>{{ track.title }}</td>
        <td>{{ track.artist }}</td>
        <td>{{ track.isrc }}</td>
        <td>{{ formatDuration(track.duration) }}</td>
        <td><button @click="store.selectedTrack = track">Edit</button></td>
      </tr>
    </tbody>
  </table>

  <h1 class="text-red-500">
    hola desde tracktable
    </h1>
</template>

<script setup>
import { useTrackStore } from '../stores/trackStore'
const store = useTrackStore()

const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
</script>