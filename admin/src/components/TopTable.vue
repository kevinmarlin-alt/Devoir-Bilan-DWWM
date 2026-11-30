<script setup>
defineProps({
    data: Array
})
</script>

<template>
    <table>
        <tr>
            <th>Lieu</th>
            <th>Consultations</th>
            <th>Demandes</th>
            <th>Taux</th>
        </tr>
        <tr v-for="place in data" :key="place.placeId">
            <td>{{ place.name }}</td>
            <td>{{ place.consulted }}</td>
            <td>{{ place.requested }}</td>
            <td>{{ place.consulted / place.requested }} %</td>
        </tr>
    </table>
</template>

<style scoped>
tr {
    text-align: end;
}

tr td:first-of-type {
    text-align: start;
    font-family: "Baskervville Regular", serif;
    font-size: 1.5rem;
}

tr td:last-of-type {
    color: var(--champagne);
}
</style>