<script setup>

import { ref } from 'vue'
import BodyMassIndexForm from './components/BodyMassIndexForm.vue';

import { useBmiStore } from "./stores/bmiStore.js"
import { storeToRefs } from "pinia"; 

const bmiStore = useBmiStore();

const { calculatedBmi } = storeToRefs(bmiStore);

const displayedBmi = ref(0)
const displayBmiToUser = () => {
  displayedBmi.value = calculatedBmi.value
}

</script>

<template>
  <h1>This is App.vue</h1>

  <BodyMassIndexForm v-on:calculate-and-display-bmi="displayBmiToUser"/>

  <p v-if="calculatedBmi">Your BMI is: {{ calculatedBmi }}</p>
  <p v-else>Please enter data in the form</p>

</template>
