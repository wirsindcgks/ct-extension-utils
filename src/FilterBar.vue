<script lang="ts">
export interface FilterOption<T extends string = string> {
    key: T;
    label: string;
    /** How many entries the filter shows; left out, no number is shown. */
    count?: number;
}
</script>

<script setup lang="ts" generic="T extends string">
/** One choice out of a few, as joined buttons above a list. `label` names the group for screen readers. */
defineProps<{ options: readonly FilterOption<T>[]; label: string }>();
const value = defineModel<T>({ required: true });
</script>

<template>
    <div
        class="ceu-filter"
        role="group"
        :aria-label="label"
    >
        <button
            v-for="option in options"
            :key="option.key"
            type="button"
            class="ceu-filter__option"
            :aria-pressed="value === option.key"
            @click="value = option.key"
        >
            {{ option.label }}
            <span
                v-if="option.count !== undefined"
                class="ceu-filter__count"
            >{{ option.count }}</span>
        </button>
    </div>
</template>

<style scoped>
.ceu-filter {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 2px;
    padding: 3px;
    border-radius: var(--ceu-radius-lg);
    background: color-mix(in oklab, var(--ceu-panel) 90%, var(--ceu-text));
}
.ceu-filter__option {
    display: inline-flex;
    align-items: center;
    gap: var(--ceu-space-2);
    box-sizing: border-box;
    min-height: calc(var(--ceu-control-h) - 6px);
    padding: 0 var(--ceu-space-4);
    border: 0;
    border-radius: var(--ceu-radius);
    background: transparent;
    color: var(--ceu-text-muted);
    font: inherit;
    cursor: pointer;
}
.ceu-filter__option:hover {
    color: var(--ceu-text);
}
.ceu-filter__option[aria-pressed='true'] {
    background: var(--ceu-surface);
    box-shadow: 0 1px 2px #0f172a26;
    color: var(--ceu-text);
}
.ceu-filter__count {
    color: var(--ceu-text-muted);
    font-size: var(--ceu-size-sm);
}
@media (max-width: 48rem) {
    .ceu-filter__option {
        min-height: 44px;
        padding: 0 var(--ceu-space-3);
    }
}
</style>
