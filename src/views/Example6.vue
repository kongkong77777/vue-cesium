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

    // 1.屏幕坐标系统，二维的笛卡尔坐标系，Cartesian2类型
    // 2.地理坐标系统,WGS-84坐标系，Cartographic类型,经度、维度、高度
    // 3.笛卡尔空间直角坐标系，Cartesian3类型

    // 角度与弧度的转换
    const radians = Cesium.Math.toRadians(90)
    console.log(radians)
    // 弧度转角度
    const degrees = Cesium.Math.toDegrees(2 * Math.PI)
    console.log(degrees)

    // 将经纬度转为笛卡尔坐标
    const cartesian3 = Cesium.Cartesian3.fromDegrees(
        // 经度
        89.5,
        // 纬度
        20.4,
        // 高度
        100
    )
    console.log(cartesian3)

    // 将笛卡尔坐标转为经纬度
    const cartographic = Cesium.Cartographic.fromCartesian(cartesian3)
    console.log(cartographic)
})
onUnmounted(() => {
    if (viewer) {
        viewer.destroy()
        viewer = null
    }
})


</script>

<style scoped></style>