<script setup>
import { useRouter } from 'vue-router';

const props = defineProps({
    routeName: String
})

const router = useRouter()

const handleClick = () => {
    router.push({ name: props.routeName })
}

</script>

<template>
        <button type="button" @click="handleClick">
            <div>
                <span class="icon">
                    <slot name="icon"></slot>
                </span>
                <slot></slot>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right preview-icon">
                <path d="m9 18 6-6-6-6"/>
            </svg>
        </button>
</template>

<style scoped>
button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-small) var(--space-medium);
    border: 1px solid var(--champagne);
    border-radius: var(--radius-medium);
    background-color: var(--black-700);
}

button:hover,
button:focus {
    background-color: var(--black-500);
}

div {
    display: flex;
    align-items: center;
    gap: 0.8em;
}

div > span {
    color: var(--champagne);
}


</style>