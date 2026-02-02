<script setup>
import { ref, reactive, computed, onBeforeUnmount } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import {  MusicalNoteIcon } from '@heroicons/vue/24/outline'
import axios from 'axios'
import { usePublicStore } from '../layouts/public/stores/publicStore'
import Alert from './Alert.vue'


const alert = reactive({
    tipo: '', 
    mensaje: '',
    otroMensaje: ''
})

const publicStore = usePublicStore()

onBeforeUnmount( async () => {
    try {
        await publicStore.getAllTracks()
    } catch (error) {
        console.error('The error was: ', error)
    }
})

const emit = defineEmits(['ocultar-modal'])

const open = ref(true)

/* state del formulario */
const form = reactive({
  title: '',
  artist: '',
  duration: '', // mm:ss
  isrc: ''
})

/* convertir mm:ss → segundos */
function durationToSeconds(value) {
  if (!value) return null

  // mm:ss
  if (value.includes(':')) {
    const [mm, ss] = value.split(':').map(Number)

    if (isNaN(mm) || isNaN(ss)) return null

    return (mm * 60) + ss
  }

  // segundos directos
  const seconds = Number(value)
  return isNaN(seconds) ? null : seconds
}

const isValidIsrc = (value) =>
  /^[A-Z]{2}-[A-Z0-9]{3}-\d{2}-\d{5}$/.test(value)

const isFormValid = computed(() => {
  return (
    form.title.trim() !== '' &&
    form.artist.trim() !== '' &&
    Number(form.duration) > 0 &&
    isValidIsrc(form.isrc)
  )
})

/* submit */
async function saveTrack() {
  try {
    const payload = {
      title: form.title.trim(),
      artist: form.artist.trim(),
      duration: Number(form.duration),
      isrc: form.isrc.trim()
    }

    console.log('Payload enviado:', payload)

    await axios.post(
      'http://localhost/backend_synchtank/public/api/tracks',
      payload,
      { headers: { 'Content-Type': 'application/json' } }
    )

    open.value = false
    emit('ocultar-modal')
  } catch (error) {
    console.error('Error saving track:', error.response?.data || error)
  }
}

const toValidate = () => {

    //validando el formulario 
    if(Object.values(form).includes('')) {
        alert.mensaje = 'All the fields are mandatory'
        alert.otroMensaje = 'note: The ISRC must follow the format CC-XXX-YY-NNNNN Example: MX-XYZ-25-54321 Use uppercase letters and include hyphens.'
        alert.type = 'error'
        return
    }

    console.log("agregando a la bd despude la validacion")

    if(!isFormValid.value) return 
    saveTrack()
}

</script>

<template>
  <div>
    <button class="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10 dark:bg-white/10 dark:text-white dark:inset-ring dark:inset-ring-white/5 dark:hover:bg-white/20" @click="open = true">Open dialog</button>
    <TransitionRoot as="template" :show="open">
      <Dialog class="relative z-10" @close="open = false">
        <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="" leave="ease-in duration-200" leave-from="" leave-to="opacity-0">
          <div class="fixed inset-0 bg-gray-500/75 transition-opacity dark:bg-gray-900/50"></div>
        </TransitionChild>

        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to=" translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from=" translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
              <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6 dark:bg-gray-800 dark:outline dark:-outline-offset-1 dark:outline-white/10">
                <div>


                  <div class="mx-auto flex size-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/10">
                    <MusicalNoteIcon class="size-6 text-green-600 dark:text-green-400" aria-hidden="true" /> <!--aqui poner una nota de sol para que seal el icono de track-->
                  </div>


                  <div class="mt-3 text-center sm:mt-5">

                    <Alert 
                        v-if="alert.mensaje"
                        :alert="alert"
                    />
                    <!--formulario-->
                   <form 
                        class="bg-white shadow-xs outline outline-gray-900/5 sm:rounded-xl md:col-span-2 dark:bg-gray-800/50 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10"
                        @submit.prevent="toValidate"
                   >
                        <div class="px-4 py-6 sm:p-8">
                        <div class="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

                            <div class="sm:col-span-6">
                                <label for="title" class="block text-sm/6 font-medium text-gray-900 dark:text-white">Title of Track</label>
                                <div class="mt-2">
                                    <div class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600 dark:bg-white/5 dark:outline-1 dark:-outline-offset-1 dark:outline-gray-600 dark:focus-within:outline-indigo-500">
                                        <div class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6 dark:text-gray-300">title</div>
                                        <input v-model="form.title" type="text" name="title" id="title" class="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6 dark:bg-transparent dark:text-white dark:placeholder:text-gray-500" placeholder="Seek and Destroy" /> 
                                    </div>
                                </div>
                            </div>

                            <div class="sm:col-span-6">
                                <label for="title" class="block text-sm/6 font-medium text-gray-900 dark:text-white">Artist of Track</label>
                                <div class="mt-2">
                                    <div class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600 dark:bg-white/5 dark:outline-1 dark:-outline-offset-1 dark:outline-gray-600 dark:focus-within:outline-indigo-500">
                                        <div class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6 dark:text-gray-300">artist</div>
                                        <input v-model="form.artist" type="text" name="artist" id="artist" class="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6 dark:bg-transparent dark:text-white dark:placeholder:text-gray-500" placeholder="Metallica" /> 
                                    </div>
                                </div>
                            </div>

                            <div class="sm:col-span-6">
                                <label for="title" class="block text-sm/6 font-medium text-gray-900 dark:text-white">Duration of Track</label>
                                <div class="mt-2">
                                    <div class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600 dark:bg-white/5 dark:outline-1 dark:-outline-offset-1 dark:outline-gray-600 dark:focus-within:outline-indigo-500">
                                        <div class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6 dark:text-gray-300">duration</div>
                                        <input v-model="form.duration" type="text" name="duration" id="duration" class="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6 dark:bg-transparent dark:text-white dark:placeholder:text-gray-500" placeholder="180 (in seconds)" /> 
                                    </div>
                                </div>
                            </div>

                            <div class="sm:col-span-6">
                                <label for="title" class="block text-sm/6 font-medium text-gray-900 dark:text-white">isrc of Track</label>
                                <div class="mt-2">
                                    <div class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600 dark:bg-white/5 dark:outline-1 dark:-outline-offset-1 dark:outline-gray-600 dark:focus-within:outline-indigo-500">
                                        <div class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6 dark:text-gray-300">isrc</div>
                                        <input v-model="form.isrc" type="text" name="isrc" id="iscr" class="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6 dark:bg-transparent dark:text-white dark:placeholder:text-gray-500" placeholder="MX-XYZ-25-54321" /> 
                                    </div>
                                </div>
                            </div>

                           
                        </div>

                        <div class="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">

                            <button 
                                type="submit"
                                class="inline-flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:col-start-2 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500" 
                            >
                                Save
                            </button>
                        
                            <button 
                                type="button" 
                                class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0 dark:bg-white/10 dark:text-white dark:shadow-none dark:inset-ring-white/5 dark:hover:bg-white/20" 
                                @click="$emit('ocultar-modal')"
                                ref="cancelButtonRef"
                            >
                                Cancel
                            </button>

                        </div>
                        </div>

                        

                    </form>
                    <!--termina formulario-->
                  </div>


                </div>
                <!--aqui estaban los botones cancel y save-->
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>

    <!-- <div class="contendor">
        <form action="">
            <legend>Añadir Track</legend>
        </form>
    </div> -->



  </div>
</template>

<style scoped>
</style>