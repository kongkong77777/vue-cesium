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

    viewer.terrainProvider = await Cesium.createWorldTerrainAsync({
        requestWaterMask: true,
        requestVertexNormals: true
    })

    const tileset = await Cesium.Cesium3DTileset.fromUrl("/Assets/tileset.json")
    viewer.scene.primitives.add(tileset)
    viewer.zoomTo(tileset)
    // 3Dtiles调试面板
    viewer.extend(Cesium.viewerCesium3DTilesInspectorMixin, {
        tileset: tileset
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