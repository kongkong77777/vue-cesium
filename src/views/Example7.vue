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

    // setview瞬间到达指定位置，视角
    // 生成position是天安门的位置\
    const position = Cesium.Cartesian3.fromDegrees(116.39142, 39.9075, 100)
    viewer.camera.setView({
        // 指定相机位置
        destination:position,
        // 指定相机视角
        orientation:{
            // 指定相机的朝向，偏航角
            heading:Cesium.Math.toRadians(90),
            // 指定相机的俯仰角，0度是竖直向上，-90度是向下
            pitch:Cesium.Math.toRadians(-20),
            // 指定相机的滚转角，翻滚角。
            roll:30,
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