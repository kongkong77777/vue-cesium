<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import { onMounted, onUnmounted } from 'vue';
import { useCesiumStore } from '@/stores';


const cesiumStore = useCesiumStore()

let viewer: Cesium.Viewer | null = null


onMounted(async () => {
    viewer = new Cesium.Viewer('cesiumContainer',
        cesiumStore.viewerOptions,
    )
    // 设置地形
    // viewer.terrainProvider = await Cesium.createWorldTerrainAsync({
    //     requestVertexNormals:true,
    //     requestWaterMask:true
    // }) 

    viewer.terrainProvider= await Cesium.CesiumTerrainProvider.fromUrl('/terrains/gz',{
        requestVertexNormals:true,
        requestWaterMask:true,
    })
})
onUnmounted(() => {
    if (viewer) {
        viewer.destroy()
        viewer = null
    }
})


</script>

<style scoped></style>