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

    // 使用entity创建矩形
    const rectangle = viewer.entities.add({
        rectangle: {
            coordinates: Cesium.Rectangle.fromDegrees(
                // 西边的经度
                90,
                // 南边维度
                20,
                // 东边经度
                110,
                // 北边维度
                30
            ),
            material: Cesium.Color.RED.withAlpha(0.5),
        },
    });

    // primitive创建矩形
    // 01-创建几何体
    let rectGoemetry = new Cesium.RectangleGeometry({
        rectangle: Cesium.Rectangle.fromDegrees(
            // 西边的经度
            115,
            // 南边维度
            20,
            // 东边经度
            135,
            // 北边维度
            30
        ),
        //高度 
        extrudedHeight: 1000,
        // 距离地球表面高度
        height: 0,
        vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT,
    })

    // 02-创建几何体示例
    let instance = new Cesium.GeometryInstance({
        geometry: rectGoemetry,
        attributes: {
            color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                Cesium.Color.RED.withAlpha(0.5)
            )
        }
    })

    // 03-设置外观
    let appearance = new Cesium.PerInstanceColorAppearance({
        flat: true
    })
    // 04-图元
    let primitive = new Cesium.Primitive({
        geometryInstances: instance,
        appearance: appearance,
    })

    // 05-添加到viewer
    viewer.scene.primitives.add(primitive)

})
onUnmounted(() => {
    if (viewer) {
        viewer.destroy()
        viewer = null
    }
})


</script>

<style scoped></style>