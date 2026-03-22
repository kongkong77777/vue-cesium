<template>
    <div id="cesiumContainer">

    </div>
</template>

<script setup lang="ts">
import * as Cesium from 'cesium'
import { onMounted } from 'vue';
import { useCesiumStore } from '@/stores';

const store = useCesiumStore()
onMounted(() => {
    const viewer = new Cesium.Viewer('cesiumContainer', {
        infoBox: false,
    })
})



</script>

<style scoped></style>