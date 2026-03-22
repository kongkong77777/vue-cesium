import { defineStore } from "pinia";
import * as Cesium from 'cesium'

export const useCesiumStore = defineStore('cesium', () => {
    // TOKEN设置
    const token = import.meta.env.VITE_CESIUM_TOKEN
    Cesium.Ion.defaultAccessToken = token
    // 相机固定中国地区
    const camera = Cesium.Rectangle.fromDegrees(
        // 西边的经度
        89.5,
        // 南边维度
        20.4,
        // 东边经度
        110.4,
        // 北边维度
        61.2
    )
    Cesium.Camera.DEFAULT_VIEW_RECTANGLE = camera

    return {
        token,
        camera,
    }
})