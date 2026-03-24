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

    // 创建一个点
    const point = viewer.entities.add({
        // 定位点
        position: Cesium.Cartesian3.fromDegrees(113.31915, 23.10901, 600),
        // 点
        point: {
            pixelSize: 10,
            color: Cesium.Color.RED,
            outlineColor: Cesium.Color.WHITE,
            outlineWidth: 4,
        }
    })

    const label = viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(113.31915, 23.10901, 600),
        label: {
            text: "广州塔",
            font: '24px sans-serif',
            fillColor: Cesium.Color.WHITE,
            outlineColor: Cesium.Color.BLACK,
            outlineWidth: 4,
            // FILL填充文字,OUTLINE勾勒标签,FILL_AND_OUTLINE填充文字和勾勒标签
            style: Cesium.LabelStyle.FILL_AND_OUTLINE,
            // 设置文字的偏移量
            pixelOffset: new Cesium.Cartesian2(0, -24),
            // 设置文字的显示位置，LEFT/RIGHT/CENTER
            horizontalOrigin:Cesium.HorizontalOrigin.CENTER,
            // 设置文字的显示位置
            verticalOrigin:Cesium.VerticalOrigin.BOTTOM
        },
        billboard:{
            image:"/texture/gzt.png",
            width:100,
            height:100,
            // 设置广告牌的显示位置
            verticalOrigin:Cesium.VerticalOrigin.TOP,
            // 设置广告牌的显示位置
            horizontalOrigin:Cesium.HorizontalOrigin.CENTER,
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