import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const height = ref(0)
const weight = ref(0)

export const useBmiStore = defineStore('bmiStore', () => {

    const heightNumber  = Number(height.value)
    const weightNumber = Number(weight.value)
    
    const calculatedBmi = computed( () => {
        if (height.value === 0){
            return undefined
        } else {
            return weight.value / (height.value ** 2)
        }
    })

    return {
        // res (like variables)
        height,
        weight,
        // computed properties
        calculatedBmi,
    }


})