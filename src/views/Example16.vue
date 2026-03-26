<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import { onMounted, onUnmounted } from 'vue';
import { useCesiumStore } from '@/stores';
import { colorPickerEmits } from 'element-plus';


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
    
    // // 设置虚线材质 
    // let material = new Cesium.PolylineDashMaterialProperty({
    //     dashLength:30,
    //     color:Cesium.Color.RED,
    // })

    // 设置箭头材质
    // let material = new Cesium.PolylineArrowMaterialProperty(
    //     Cesium.Color.RED,
    // )

    // 设置发光飞线效果
    let material = new Cesium.PolylineGlowMaterialProperty({
        // 设置发光程度
        glowPower:0.1,
        // 指定锥形效果的强度，以占总线条长度的百分比表示
        taperPower:0.5,
        color:Cesium.Color.RED,
    })
    // entity的polyline
    const redLine = viewer.entities.add({
        polyline:{
            positions:Cesium.Cartesian3.fromDegreesArray([
                -75,35,
                -125,35,
            ]),
            width:50,
            material:material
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