<template>
    <div class="box">
        <slot></slot>
    </div>
</template>

<style scoped>
.box {
    display: flex;
    flex-direction: column;
    gap: var(--space-medium);
    padding: var(--space-medium) var(--space-large);
    border: 1px solid var(--box-border-color);
    background-color: var(--box-background);
    border-radius: var(--radius-medium);
    width: 100%;
}   
</style>