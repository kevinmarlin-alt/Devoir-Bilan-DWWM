<script setup>
import { computed, onMounted, ref } from 'vue';

import MetricsCard from './sharedViews/MetricsCard.vue';
import TopTable from '@/components/TopTable.vue';
import Box from '@/components/Box.vue';
import TaskList from '@/components/TaskList.vue';
import ButtonRedirection from '@/components/buttons/ButtonRedirection.vue';

import { getAllEventsOfPlaces_OnXDays } from '@/services/places.service.js';
import { getTopFivePlaces } from '@/services/events.service.js';

const allEvents = ref({});
const topFive = ref([])

const rate = computed(() => {
    if(allEvents.value.requested === 0) {
        return 0
    }
    return allEvents.value.consulted / allEvents.value.requested
});

onMounted(async () => {
    try {
        const [eventsOn30Days, topFiveEvents] = await Promise.all([
            getAllEventsOfPlaces_OnXDays(30),
            getTopFivePlaces()
        ]) ;

        allEvents.value = eventsOn30Days;
        topFive.value = topFiveEvents;
        
    } catch (err) {
        console.log(err)
        allEvents.value = {
            consulted: 0,
            requested: 0
        }
    }
})

</script>

<template>
    <div class="container-main">
        <h1>Tableau de board</h1>
        <p>Bienvenu sur votre espace administrateur. Voici un aperçu de l’activité de Private Place. - 90 derniers jours</p>
        <div></div>
        <div style="display: flex; gap: var(--space-medium);">
            <MetricsCard description="Consultations" :value="allEvents.consulted"/>
            <MetricsCard description="Demandes d'information" :value="allEvents.requested"/>
            <MetricsCard description="Taux de conversion" :value="rate" unit="%"/>
        </div>
        <div style="display: flex; gap: var(--space-small); height: 400px;">
            <Box class="topFive">
                <h2>Top 5 des lieux</h2>
                <p style="font-size: 0.8rem;">Par taux de conversion</p>
                <TopTable :data="topFive"/>
            </Box>
            <Box >
                <h2>A traiter</h2>
                <TaskList/>
            </Box>
        </div>
        <h2>Accès rapide</h2>
        <div class="button-container" role="group">
            <ButtonRedirection route-name="places_home">
                <template #icon>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin preview-icon">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>
                </template>
                Gérer les lieux
            </ButtonRedirection>
            <ButtonRedirection route-name="categories-home">
                <template #icon>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folders preview-icon">
                        <path d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z"/>
                        <path d="M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1"/>
                    </svg>
                </template>
                Gérer les catégories
            </ButtonRedirection>
            <ButtonRedirection route-name="exploitation-types_home">
                <template #icon>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-todo preview-icon">
                        <path d="M13 5h8"/>
                        <path d="M13 12h8"/>
                        <path d="M13 19h8"/>
                        <path d="m3 17 2 2 4-4"/>
                        <rect x="3" y="4" width="6" height="6" rx="1"/>
                    </svg>
                </template>
                Gérer les types d'exploitation
            </ButtonRedirection>
        </div>
    </div>
</template>

<style scoped>
.button-container {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
}

.button-container button {
    width: 100%;
}

</style>