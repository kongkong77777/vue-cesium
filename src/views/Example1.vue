<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import { onMounted, onUnmounted } from 'vue';
import { useCesiumStore } from '@/stores';

const store = useCesiumStore()
let viewer:Cesium.Viewer | null =  null


onMounted(() => {
    const viewer = new Cesium.Viewer('cesiumContainer', {
        infoBox: false,
    })
})

onUnmounted(() => {
  if (viewer) {
    viewer.destroy()
    viewer = null
  }
})


</script>

<style >


</style>