<script setup lang="ts">
/** One topic of a settings page: a framed card with a heading, an optional sentence and the controls in the slot. */
defineProps<{ title: string; text?: string }>();
</script>

<template>
    <section class="ceu-settings-card">
        <h2>{{ title }}</h2>
        <p
            v-if="text"
            class="ceu-settings-card__text"
        >
            {{ text }}
        </p>
        <slot />
    </section>
</template>

<style scoped>
.ceu-settings-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--ceu-space-3);
    padding: var(--ceu-space-5);
    border: 1px solid var(--ceu-edge);
    border-radius: var(--ceu-radius-lg);
    background: var(--ceu-surface);
    box-shadow: var(--ceu-shadow-card);
    overflow-wrap: anywhere;
}
h2 {
    margin: 0;
    font-size: 1.15em;
}
.ceu-settings-card__text,
.ceu-settings-card :slotted(p) {
    margin: 0;
}
@media (max-width: 48rem) {
    .ceu-settings-card {
        padding: var(--ceu-space-4);
    }
}
</style>
