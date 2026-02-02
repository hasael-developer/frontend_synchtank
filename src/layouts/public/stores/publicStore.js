//consumo del publicService , aqui va la logica de programaciòn, es decir, como va a ser el proceso

import { defineStore } from "pinia";
import publicService from '../services/publicService'
import { computed, ref } from "vue";

export const usePublicStore = defineStore('public', () => {

    // STATE
    const tracks = ref([])
    const title = ref(localStorage.getItem('title') || null)

    // GETTERS
    const isLoadedTrack = computed(() => tracks.value.length > 0)

    // ACTIONS
    async function getAllTracks() {
        try {
            const response = await publicService.getTracks()

            //tracks.value = response
            tracks.value = Array.isArray(response) ? response : []

            // ejemplo: guardar el título del primer track
            if (response.length > 0) {
                title.value = response[0].title
                localStorage.setItem('title', title.value)
            }

        } catch (error) {
            throw error
        }
    }

    return {
        tracks,
        title,
        isLoadedTrack,
        getAllTracks
    }
});