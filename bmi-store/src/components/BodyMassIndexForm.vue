<script setup>

import { useBmiStore } from "../stores/bmiStore.js"
import { storeToRefs } from "pinia"; 
const emit = defineEmits( ['stats-entered'] )

const bmiStore = useBmiStore();
const { height, weight } = storeToRefs(bmiStore);

function clearForm() {
    height.value = '';
    weight.value = '';
}

function statsEntered() {
    emit('calculate-and-display-bmi', height.value, weight.value)
}
</script>

<template>

    <h2>Enter your height and weight</h2>

    <label for="height">Height in meters</label><input id="height" v-model="height"/>
    <label for="weight">Weight in kilograms</label><input id="weight" v-model="weight"/>

    <button v-on:click="statsEntered">Calculate!</button>
    <button v-on:click="clearForm">Clear</button>
</template>

<style scoped>

</style>