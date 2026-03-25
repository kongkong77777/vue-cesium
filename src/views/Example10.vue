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

    const position = Cesium.Cartesian3.fromDegrees(113.3191, 23.109, 2000)

    viewer.camera.setView({
        destination: position,
        orientation: {
            heading: Cesium.Math.toRadians(0),
            pitch: Cesium.Math.toRadians(-90),
            roll: 0,
        }
    })

    // 添加3D建筑
    const osmBuildings = viewer.scene.primitives.add(
        await Cesium.createOsmBuildingsAsync()
    )

    //添加3D模型  
    const Airplane = viewer.entities.add({
        name: "Airplane",
        position: Cesium.Cartesian3.fromDegrees(113.3191, 23.109, 1000),
        model: {
            uri: '/model/Air.glb',
            // 设置飞机最小像素
            minimumPixelSize:128,
            // 设置飞机的轮廓
            silhouetteSize:5,
            // 设置轮廓的颜色
            silhouetteColor:Cesium.Color.WHITE,
            //设置相机距离模型多远的距离显示
            distanceDisplayCondition:new Cesium.DistanceDisplayCondition(0,200000)
        }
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