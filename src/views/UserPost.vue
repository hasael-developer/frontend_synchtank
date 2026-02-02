<script setup> 

    import { onMounted } from 'vue';
    import { useRoute } from 'vue-router';

    const route = useRoute()

    onMounted(() => {
        console.log(route.params);
    })

</script> 

<template>
    <h1>
        Bienvenido al post :  {{ $route.params.post }} que escribió el usuario : {{ $route.params.user }}
    </h1>
</template> 

<style scoped>
</style>