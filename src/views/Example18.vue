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
    }

    )
    // 使用entity创建矩形
    const rectangle = viewer.entities.add({
        id: 'entityRect',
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
    let rectGoemetry1 = new Cesium.RectangleGeometry({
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
        height: 0,
        extrudedHeight: 0,
        vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT,
    })

    // 02-创建几何体示例
    let instance1 = new Cesium.GeometryInstance({
        id: 'redRect',
        geometry: rectGoemetry1,
        attributes: {
            color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                Cesium.Color.RED.withAlpha(0.5)
            )
        }
    })
    let rectGoemetry2 = new Cesium.RectangleGeometry({
        rectangle: Cesium.Rectangle.fromDegrees(
            // 西边的经度
            140,
            // 南边维度
            20,
            // 东边经度
            160,
            // 北边维度
            30
        ),
        //高度 
        height: 0,
        extrudedHeight: 0,
        vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT,
    })
    let instance2 = new Cesium.GeometryInstance({
        id: 'blueRect',
        geometry: rectGoemetry2,
        attributes: {
            color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                Cesium.Color.BLUE.withAlpha(0.5)
            )
        }
    })

    // 03-设置外观

    // 使用instance的颜色去着色
    // let appearance = new Cesium.PerInstanceColorAppearance({
    //     flat: true
    // })
    // let material1 = Cesium.Material.fromType('Color', {
    //     color: Cesium.Color.WHITE.withAlpha(0.5)
    // })
    // type color
    // let material1 = new Cesium.Material.fromType("Color", {
    //   color: Cesium.Color.AQUA.withAlpha(0.5),
    // });

    // type image
    // let material1 = new Cesium.Material.fromType("Image", {
    //   image: "./texture/logo.png",
    //   repeat: new Cesium.Cartesian2(2.0, 2.0),
    // });

    // type disffuseMap
    // let material1 = new Cesium.Material.fromType("DiffuseMap", {
    //   image: "./texture/logo.png",
    // });

    // type grid
    // let material1 = new Cesium.Material.fromType("Grid", {
    //   color: Cesium.Color.AQUA.withAlpha(0.5),
    //   cellAlpha: 0.2,
    //   lineCount: new Cesium.Cartesian2(4, 4),
    //   lineThickness: new Cesium.Cartesian2(4.0, 4.0),
    // });

    // type water
    let material1 = Cesium.Material.fromType("Water", {
        baseWaterColor: Cesium.Color.AQUA.withAlpha(0.8),
        distortion: 0.25,
        normalMap: "/Assets/Textures/waterNormals.jpg",
    });

    // 设定几何体都是与地球的椭球体平行
    let appearance = new Cesium.EllipsoidSurfaceAppearance({
        material: material1
    })

    // let appearance = new Cesium.MaterialAppearance({
    //     material:material1
    // })

    // 04-图元
    let primitive = new Cesium.Primitive({
        geometryInstances: [instance1, instance2],
        appearance: appearance,
    })

    // 05-添加到viewer
    viewer.scene.primitives.add(primitive)

    // 动态修改图元颜色
    setInterval(() => {
        let attributes = primitive.getGeometryInstanceAttributes('blueRect')
        attributes.color = Cesium.ColorGeometryInstanceAttribute.toValue(
            // Cesium.Color.YELLOW.withAlpha(0.5)
            Cesium.Color.fromRandom({
                alpha: 0.5
            })
        )
    }, 100);

    // 拾取
    const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas)
    handler.setInputAction(
        function (movement: any) {
            console.log(movement)

            const pickedObject = viewer.scene.pick(movement.position);
            console.log(pickedObject)
            if (Cesium.defined(pickedObject) && typeof pickedObject.id == 'string') {
                // console.log('Picked:', pickedObject, pickedObject.id);
                let attributes = primitive.getGeometryInstanceAttributes(pickedObject.id)
                attributes.color = Cesium.ColorGeometryInstanceAttribute.toValue(
                    Cesium.Color.YELLOW.withAlpha(0.5)
                )
            }
        },
        Cesium.ScreenSpaceEventType.LEFT_CLICK
    )


})
onUnmounted(() => {
    if (viewer) {
        viewer.destroy()
        viewer = null
    }
})


</script>

<style scoped></style>