<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import { onMounted, onUnmounted } from 'vue';
import { useCesiumStore } from '@/stores';
import { performServerHandshake } from 'http2';


const cesiumStore = useCesiumStore()

let viewer: Cesium.Viewer | null = null


onMounted(async () => {
    viewer = new Cesium.Viewer('cesiumContainer',
        cesiumStore.viewerOptions,
    )

    // setview瞬间到达指定位置，视角
    // 生成position是天安门的位置\
    const position = Cesium.Cartesian3.fromDegrees(116.39142, 39.9075, 100)
    viewer.camera.flyTo({
        // 指定相机位置
        destination: position,
        // 指定相机视角
        orientation: {
            heading: Cesium.Math.toRadians(0),
            pitch: Cesium.Math.toRadians(-20),
            roll: 0,
        }
    })

    // 通过按键移动相机
    document.addEventListener('keydown', (e) => {
        // console.log(e)
        // 获取相机离地面的高度
        const height = viewer.camera.positionCartographic.height
        const moveRate = height / 100
        if (e.key == 'w') {
            viewer.camera.moveForward(moveRate)
        } else if (e.key == 's') {
            // 设置相机向后移动
            viewer.camera.moveBackward(moveRate)
        } else if (e.key == 'a') {
            // 设置相机向左移动'
            viewer.camera.moveLeft(moveRate)
        } else if (e.key == 'd') {
            // 设置相机向右移动
            viewer.camera.moveRight(moveRate)
        } else if (e.key == 'q') {
            // 设置相机向左旋转相机
            viewer.camera.lookLeft(Cesium.Math.toRadians(0.1))
        } else if (e.key == 'e') {
            // 设置相机向右旋转相机
            viewer.camera.lookRight(Cesium.Math.toRadians(0.1))
        }else if (e.key == 'r'){
            // 设置相机向上旋转相机 
            viewer.camera.lookUp(Cesium.Math.toRadians(0.1))
        }else if (e.key == 'f'){
            // 设置相机向下旋转相机
            viewer.camera.lookDown(Cesium.Math.toRadians(0.1))
        }else if (e.key=='g'){
            // 向左逆时针翻滚
            viewer.camera.twistLeft(Cesium.Math.toRadians(0.1))
        }else if (e.key=='h'){
            // 享有顺时针翻滚
            viewer.camera.twistRight(Cesium.Math.toRadians(0.1))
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