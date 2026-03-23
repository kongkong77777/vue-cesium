<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import { onMounted, onUnmounted } from 'vue';
import { useCesiumStore, useTianDiTuStore } from '@/stores';

const cesiumStore = useCesiumStore()
const tiandituStore = useTianDiTuStore()
const token = tiandituStore.token
const tdtUrl = tiandituStore.tdtUrl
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
        }),
        // 天地图矢量路径图
        // baseLayer: new Cesium.ImageryLayer(
        //     new Cesium.WebMapTileServiceImageryProvider({
        //         url: 'https://t{s}.tianditu.gov.cn/vec_w/wmts?tk=' + token,
        //         layer: 'vec',
        //         style: 'default',
        //         format: 'tiles',
        //         tileMatrixSetID: 'w',
        //         credit: new Cesium.Credit('Tianditu'),
        //         subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
        //         maximumLevel: 18,
        //     })
        // )
        // 天地图影像服务
        baseLayer: new Cesium.ImageryLayer(
            new Cesium.WebMapTileServiceImageryProvider({
                url: tdtUrl + 'img_w/wmts?tk=' + token,
                layer: 'img',
                style: 'default',
                format: 'tiles',
                tileMatrixSetID: 'w',
                credit: new Cesium.Credit('Tianditu'),
                subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
                maximumLevel: 18,
            }),
        )
        // OSM地图（加载不出来 科学上网）
        // baseLayer: new Cesium.ImageryLayer(
        //     new Cesium.OpenStreetMapImageryProvider({
        //         url: "https://a.tile.openstreetmap.org/",
        //     })
        // )
        // 高德矢量地图
        // baseLayer: new Cesium.ImageryLayer(
        //     new Cesium.UrlTemplateImageryProvider({
        //         url: "https://webrd04.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=7&x={x}&y={y}&z={z}",
        //     }),
        // )
    })

    // 地图叠加
    const ImageryLayer = viewer.imageryLayers;
    const layer = ImageryLayer.addImageryProvider(
        new Cesium.WebMapTileServiceImageryProvider({
            url: 'https://t{s}.tianditu.gov.cn/vec_w/wmts?tk=' + token,
            layer: 'vec',
            style: 'default',
            format: 'tiles',
            tileMatrixSetID: 'w',
            credit: new Cesium.Credit('Tianditu'),
            subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
            maximumLevel: 18,
        })
    )
    
    // 设置图层的透明度
    layer.alpha = 0.5


})
onUnmounted(() => {
    if (viewer) {
        viewer.destroy()
        viewer = null
    }
})


</script>

<style scoped></style>