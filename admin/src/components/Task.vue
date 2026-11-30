<script setup>
import { RouterLink } from 'vue-router';

</script>

<template>
    <li>
        <RouterLink :to="{name: 'categories-home'}">
            <slot></slot>
            <div>
                <span>10</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right preview-icon">
                    <path d="m9 18 6-6-6-6"/>
                </svg>
            </div>
        </RouterLink>
    </li>
</template>

<style scoped>
a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid var(--table-border-color);
    padding: var(--space-small) 0;
    font-size: 0.8rem;

}



li span {
    display: inline-block;
    padding: var(--space-small);
    background-color: var(--champagne);
    color: var(--black-500);
    font-weight: bold;
    font-size: 0.8rem;
    border-radius: 50px;
    min-width: 3rem;
    text-align: center;
}

li div {
    display: flex;
    align-items: center;
    gap: var(--space-small);
}
</style>