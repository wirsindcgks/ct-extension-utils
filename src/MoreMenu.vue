<script setup lang="ts">
/**
 * The rarer actions of an entry behind a "…" button. The slot holds buttons with the class `ceu-more-item` (plus
 * `ceu-more-item--danger`), an `<hr>` between groups, or a `Toggle`. Choosing an item closes the menu, a toggle does not.
 * The panel hangs on the right edge of the button and is moved back into the window where it would stick out.
 */
import { nextTick, ref } from 'vue';
import Icon from './Icon.vue';
import { useDismiss } from './useDismiss';

defineProps<{ label: string }>();

const MARGIN = 8;
const open = ref(false);
const shift = ref(0);
const root = ref<HTMLElement | null>(null);
const trigger = ref<HTMLElement | null>(null);
const panel = ref<HTMLElement | null>(null);
useDismiss(open, root, trigger);

async function toggle(): Promise<void> {
    shift.value = 0;
    open.value = !open.value;
    await nextTick();
    if (panel.value) shift.value = Math.max(0, MARGIN - panel.value.getBoundingClientRect().left);
}

function choose(event: Event): void {
    if (!(event.target as Element).closest('.ceu-more-item')) return;
    open.value = false;
    trigger.value?.focus();
}
</script>

<template>
    <div
        ref="root"
        class="ceu-more"
    >
        <button
            ref="trigger"
            type="button"
            class="ceu-btn ceu-btn--icon"
            :aria-label="label"
            :aria-expanded="open"
            @click="toggle"
        >
            <Icon name="more" />
        </button>
        <div
            v-if="open"
            ref="panel"
            class="ceu-more__panel"
            :style="{ right: `${-shift}px` }"
            @click="choose"
        >
            <slot />
        </div>
    </div>
</template>

<style scoped>
.ceu-more {
    position: relative;
}
.ceu-more__panel {
    position: absolute;
    top: calc(100% + var(--ceu-space-1));
    z-index: 20;
    display: grid;
    gap: 2px;
    box-sizing: border-box;
    width: max-content;
    min-width: 13rem;
    max-width: min(20rem, calc(100vw - 2 * var(--ceu-space-4)));
    padding: var(--ceu-space-2);
    border: 1px solid var(--ceu-edge);
    border-radius: var(--ceu-radius-lg);
    background: var(--ceu-surface);
    box-shadow: var(--ceu-shadow);
}
.ceu-more__panel :slotted(.ceu-more-item) {
    display: flex;
    align-items: center;
    min-height: var(--ceu-control-h);
    padding: 0 var(--ceu-space-3);
    border: 0;
    border-radius: var(--ceu-radius);
    background: none;
    color: var(--ceu-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
}
.ceu-more__panel :slotted(.ceu-more-item:hover) {
    background: var(--ceu-panel);
}
.ceu-more__panel :slotted(.ceu-more-item--danger) {
    color: var(--ceu-danger-text);
}
.ceu-more__panel :slotted(.ceu-toggle) {
    padding: var(--ceu-space-2) var(--ceu-space-3);
}
.ceu-more__panel :slotted(hr) {
    width: 100%;
    margin: var(--ceu-space-1) 0;
    border: 0;
    border-top: 1px solid var(--ceu-divider);
}
</style>
