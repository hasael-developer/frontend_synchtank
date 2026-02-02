<script setup> 

</script> 

<template>
   
    <div v-if="$route.params.userId"> <!--si mando parametro en el campo userId se muestra este div-->
        <h1>
            Aqui podras ver el detalle de un usuario
        </h1>
    </div>

     <div v-else> <!--si no mando parametros se meustra este div-->
        <h1>
            Aqui podras ver la lista de usuarios
        </h1>
    </div>

    <div id="nav">
      <RouterLink to="/users/30/profile">Perfil</RouterLink> |
      <RouterLink to="/users/30/courses">Cursos</RouterLink> 
    </div>

    <RouterView />  
</template> 

<style scoped>
    
</style>