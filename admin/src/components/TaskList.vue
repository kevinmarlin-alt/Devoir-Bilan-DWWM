<script setup>
import Task from '@/components/Task.vue';

const tasks = [
    'Brouillon sans modification depuis 15 jours',
    'Lieu consulté sans générer de demande d\'information',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
    'Brouillon sans modification depuis 15 jours',
]

</script>

<template>
    <ul style="overflow-y: scroll;">
        <Task v-for="task in tasks">{{ task }}</Task>
    </ul>
</template>