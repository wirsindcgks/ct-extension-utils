<script setup lang="ts">
/** A short status label. A pale fill carries the colour; the text is dark enough on it to read (4.5:1). */
defineProps<{ kind: 'ok' | 'neutral' | 'warning' | 'error' }>();
</script>

<template>
    <span
        class="ceu-pill"
        :class="`ceu-pill--${kind}`"
    ><slot /></span>
</template>

<style scoped>
.ceu-pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--ceu-workspace);
    color: var(--ceu-text-muted);
    font-size: var(--ceu-size-sm);
    line-height: 1.4;
}
.ceu-pill--ok {
    background: color-mix(in oklab, var(--ceu-success) 16%, var(--ceu-surface));
    color: color-mix(in oklab, var(--ceu-success) 55%, var(--ceu-text));
}
.ceu-pill--warning {
    background: var(--ceu-warning-pale);
    color: color-mix(in oklab, var(--ceu-warning) 35%, var(--ceu-text));
}
.ceu-pill--error {
    background: var(--ceu-danger-pale);
    color: var(--ceu-text);
}
</style>
