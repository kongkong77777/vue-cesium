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

    // 添加3D建筑
    let tile3d = await Cesium.createOsmBuildingsAsync()
    const osmBuildings = viewer.scene.primitives.add(tile3d)
    // 广州塔
    const position = Cesium.Cartesian3.fromDegrees(113.31915, 23.10901, 1000)
    viewer.camera.flyTo({
        destination: position,
        duration: 2
    })

    // console.log(tile3d)
    // tile3d.style = new Cesium.Cesium3DTileStyle({
    //     // 颜色设置，颜色名称/16进制颜色值/rgba颜色值
    //     // color: "color('yellow')",
    //     // color: "rgba(255, 255, 0, 0.5)",
    //     color: "color('#f00')",
    //     show: true,
    // });


    tile3d.style = new Cesium.Cesium3DTileStyle({
    color: {
      conditions: [
        [
          "${feature['building']} === 'apartments'",
          "color('rgba(50, 255, 0, 0.5)')",
        ],
        [
          "${feature['building']} === 'office'",
          "color('rgba(255, 255, 0, 0.5)')",
        ],
        [
          "${feature['cesium#estimatedHeight']} > 300",
          "color('rgba(200, 200, 255, 0.7)')",
        ],
        [
          "${feature['cesium#estimatedHeight']} > 100",
          "color('rgba(100, 100, 255, 0.7)')",
        ],
        [
          "${feature['cesium#estimatedHeight']} > 50",
          "color('rgba(50, 50, 150, 0.7)')",
        ],
        ["true", "color('white')"],
      ],
    },
    show: true,
  });
})
onUnmounted(() => {
    if (viewer) {
        viewer.destroy()
        viewer = null
    }
})


</script>

<style scoped></style>