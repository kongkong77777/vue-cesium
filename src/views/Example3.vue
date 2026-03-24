<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import {  onMounted, onUnmounted } from 'vue';
import { useCesiumStore } from '@/stores';

const cesiumStore = useCesiumStore()
let viewer: Cesium.Viewer | null = null


onMounted(() => {

    viewer = new Cesium.Viewer('cesiumContainer', {
        // 是否显示信息窗口
        infoBox: false,
        // 是否显示查询按钮
        geocoder: false,
        // 是否显示home按钮
        homeButton: false,
        // 控制查看器的显示模式
        sceneModePicker: false,
        // 是否显示图层选择
        baseLayerPicker: false,
        // 是否显示帮助按钮
        navigationHelpButton: false,
        // 是否播放动画 
        animation: false,
        // 是否显示时间轴
        timeline: false,
        // 是否显示全屏按钮
        fullscreenButton: false,
        // 设置天空盒
        skyBox: new Cesium.SkyBox({
            sources: {
                positiveX: '/texture/sky/px.jpg',
                negativeX: '/texture/sky/nx.jpg',
                positiveY: '/texture/sky/ny.jpg',
                negativeY: '/texture/sky/py.jpg',
                positiveZ: '/texture/sky/pz.jpg',
                negativeZ: '/texture/sky/nz.jpg'
            }
        })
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