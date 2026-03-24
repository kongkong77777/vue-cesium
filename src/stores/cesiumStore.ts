import { defineStore } from "pinia";
import * as Cesium from 'cesium'
import { computed, ref } from "vue";

export const useCesiumStore = defineStore('cesium', () => {
    // TOKEN设置
    const token = import.meta.env.VITE_CESIUM_TOKEN
    Cesium.Ion.defaultAccessToken = token
    // 相机固定中国地区
    // const camera = Cesium.Rectangle.fromDegrees(
    //     // 西边的经度
    //     89.5,
    //     // 南边维度
    //     20.4,
    //     // 东边经度
    //     110.4,
    //     // 北边维度
    //     61.2
    // )
    // Cesium.Camera.DEFAULT_VIEW_RECTANGLE = camera

    // 关闭不必要的组件
    const isSimpleMode = ref(true)
    const viewerOptions = computed(() => {
        if (isSimpleMode.value) {
            return {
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
            }
        } else {
            // 完整模式，可能开启部分或全部
            return {
                // 是否显示信息窗口
                infoBox: true,
                // 是否显示查询按钮
                geocoder: true,
                // 是否显示home按钮
                homeButton: true,
                // 控制查看器的显示模式
                sceneModePicker: true,
                // 是否显示图层选择
                baseLayerPicker: true,
                // 是否显示帮助按钮
                navigationHelpButton: true,
                // 是否播放动画 
                animation: true,
                // 是否显示时间轴
                timeline: true,
                // 是否显示全屏按钮
                fullscreenButton: true,
            }
        }
    })

    return {
        token,
        // camera,
        isSimpleMode,
        viewerOptions,
    }
})