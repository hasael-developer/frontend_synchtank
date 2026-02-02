import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const useTrackStore = defineStore('track', () => {
  const tracks = ref([])
  const selectedTrack = ref(null)

  const fetchTracks = async () => {
    const res = await axios.get('http://localhost:8000/api/tracks')
    tracks.value = res.data
  }

  const createTrack = async (track) => {
    await axios.post('http://localhost:8000/api/tracks', track)
    await fetchTracks()
  }

  const updateTrack = async (track) => {
    await axios.put(`http://localhost:8000/api/tracks/${track.id}`, track)
    await fetchTracks()
  }

  return { tracks, selectedTrack, fetchTracks, createTrack, updateTrack }
})