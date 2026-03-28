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

    // 加载kml数据 

    // 科研所
    // let kmlUrl = '/Assets/facilities1.kml'
    // let kmlData = Cesium.KmlDataSource.load(kmlUrl,{
    //     camera: viewer.camera,
    //     canvas: viewer.canvas,
    //     screenOverlayContainer:viewer.container,
    // })
    // console.log(kmlData)    
    // kmlData.then(function(dataSource){
    //     console.log(dataSource)
    //     viewer.dataSources.add(dataSource)
    // })

    // 各国GDP数据
    let kmlUrl = "/Assets/gdpPerCapita2008.kmz";
    let kmldata = Cesium.KmlDataSource.load(kmlUrl, {
        camera: viewer.camera,
        canvas: viewer.canvas,
        screenOverlayContainer: viewer.container,
    })
    kmldata.then(function(dataSource){
        console.log(dataSource)
        viewer.dataSources.add(dataSource)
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