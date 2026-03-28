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


    // 加载Geojson数据
    let GeoJsonData = Cesium.GeoJsonDataSource.load("https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json",
        {
            stroke: Cesium.Color.RED,
            fill: Cesium.Color.SKYBLUE.withAlpha(0.5),
            strokeWidth: 4,
        }
    )
    // viewer.dataSources.add(GeoJsonData)
    
    GeoJsonData.then((dataSorces)=>{
        // console.log(dataSorces)
        // 数据实例化
        viewer.dataSources.add(dataSorces)
        // 获取所有entity并修改其材质为随机颜色
        let entities = dataSorces.entities.values
        // 修改entity的材质为随机颜色
        entities.forEach((entity,i)=>{
            entity.polygon.material = new Cesium.ColorMaterialProperty(
                Cesium.Color.fromRandom({
                    alpha:1,
                })
            );
            // 取消描边
            entity.polygon.outline = null
            // 立体化
            let randomNum = Math.floor(Math.random() * 5)
            entity.polygon.extrudedHeight = new Cesium.ConstantProperty(randomNum * 100000)
            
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