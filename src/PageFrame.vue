<script setup lang="ts">
/**
 * The frame of a page, by role (design decision E3). `card`: a normal user gets one centred card, no navigation.
 * `sidebar`: an admin gets a navigation card on the left and the page in a card beside it; below 48rem the navigation
 * folds into a button at the top that names the current page and opens the same links. Without entries (a setup, a
 * message) there is no navigation, and the page is centred like `card`.
 * Router: this package may not import `vue-router`; the links are `resolveComponent('RouterLink')` at runtime (plain
 * `<a href>` without a router). `current` is the active path: that entry gets `aria-current="page"`.
 */
import { computed, onBeforeUnmount, onMounted, ref, resolveComponent, useId, watch } from 'vue';
import Icon from './Icon.vue';
import type { IconName } from './Icon.vue';
import { useDismiss } from './useDismiss';

export interface NavItem {
    to: string;
    label: string;
    icon: IconName;
    /** Pushed to the bottom of the sidebar (after the spacer). */
    bottom?: boolean;
}

const props = defineProps<{
    mode: 'card' | 'sidebar';
    nav?: NavItem[];
    navLabel: string;
    current?: string;
}>();

const resolved = resolveComponent('RouterLink');
const isRouter = typeof resolved !== 'string';

const open = ref(false);
const side = ref<HTMLElement | null>(null);
const trigger = ref<HTMLElement | null>(null);
const navId = useId();
const active = computed(() => props.nav?.find((item) => item.to === props.current));
useDismiss(open, side, trigger);
watch(
    () => props.current,
    () => (open.value = false),
);

// The host's own bar sits above the frame; its height is not ours to know, so it is measured.
const frame = ref<HTMLElement | null>(null);
const top = ref(0);
function measure(): void {
    if (frame.value) top.value = Math.max(0, frame.value.getBoundingClientRect().top + window.scrollY);
}
onMounted(() => {
    measure();
    window.addEventListener('resize', measure);
});
onBeforeUnmount(() => window.removeEventListener('resize', measure));
</script>

<template>
    <div
        v-if="mode === 'card'"
        ref="frame"
        class="ceu ceu-frame ceu-frame--card"
        :style="{ '--ceu-frame-top': `${top}px` }"
    >
        <main class="ceu-frame__card">
            <slot />
        </main>
    </div>
    <div
        v-else
        ref="frame"
        class="ceu ceu-frame ceu-frame--sidebar"
        :class="{ 'ceu-frame--bare': !nav?.length }"
        :style="{ '--ceu-frame-top': `${top}px` }"
    >
        <div
            v-if="nav?.length"
            ref="side"
            class="ceu-frame__side"
        >
            <button
                ref="trigger"
                type="button"
                class="ceu-frame__menu"
                :aria-expanded="open"
                :aria-controls="navId"
                @click="open = !open"
            >
                <span
                    v-if="active"
                    class="ceu-frame__symbol"
                ><Icon :name="active.icon" /></span>
                <span class="ceu-frame__menu-label">{{ active?.label ?? navLabel }}</span>
                <Icon name="chevronDown" />
            </button>
            <nav
                :id="navId"
                class="ceu-frame__nav"
                :class="{ 'ceu-frame__nav--open': open }"
                :aria-label="navLabel"
            >
                <template
                    v-for="(item, i) in nav"
                    :key="item.to"
                >
                    <span
                        v-if="item.bottom && !nav?.[i - 1]?.bottom"
                        class="ceu-frame__spacer"
                    />
                    <component
                        :is="isRouter ? resolved : 'a'"
                        v-bind="isRouter ? { to: item.to } : { href: item.to }"
                        class="ceu-frame__link"
                        :aria-current="item.to === current ? 'page' : undefined"
                        @click="open = false"
                    >
                        <span class="ceu-frame__symbol"><Icon :name="item.icon" /></span>
                        <span>{{ item.label }}</span>
                    </component>
                </template>
            </nav>
        </div>
        <main class="ceu-frame__content">
            <slot />
        </main>
    </div>
</template>

<style scoped>
.ceu-frame {
    box-sizing: border-box;
    min-height: calc(100dvh - var(--ceu-frame-top, 0px));
    background: var(--ceu-workspace);
}
.ceu-frame--card {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: var(--ceu-space-6) var(--ceu-space-4);
}
.ceu-frame__card,
.ceu-frame__content,
.ceu-frame__side {
    box-sizing: border-box;
    border-radius: var(--ceu-radius-lg);
    background: var(--ceu-surface);
    box-shadow: var(--ceu-shadow-card);
}
.ceu-frame__card {
    width: 100%;
    max-width: 40rem;
    padding: var(--ceu-space-5);
}
.ceu-frame--sidebar {
    display: grid;
    grid-template-columns: 236px minmax(0, 1fr);
    gap: var(--ceu-space-4);
    padding: var(--ceu-space-4);
}
/* No navigation: one column, as wide and as far from the top as `card`. Not the `card` branch of the template: there the
   page would mount again as soon as the entries arrive. */
.ceu-frame--bare {
    grid-template-columns: minmax(0, 40rem);
    align-items: start;
    justify-content: center;
    padding: var(--ceu-space-6) var(--ceu-space-4);
}
.ceu-frame__content {
    min-width: 0;
    padding: var(--ceu-space-5);
}
.ceu-frame__side {
    position: sticky;
    top: calc(var(--ceu-frame-top, 0px) + var(--ceu-space-4));
    align-self: start;
    height: calc(100dvh - var(--ceu-frame-top, 0px) - 2 * var(--ceu-space-4));
    padding: var(--ceu-space-3);
}
.ceu-frame__menu {
    display: none;
}
.ceu-frame__nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
    height: 100%;
    overflow-y: auto;
}
.ceu-frame__spacer {
    flex: 1;
    margin-bottom: var(--ceu-space-2);
    border-bottom: 1px solid var(--ceu-divider);
}
.ceu-frame__link {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--ceu-space-3);
    box-sizing: border-box;
    min-height: 44px;
    padding: var(--ceu-space-1) var(--ceu-space-3);
    border-radius: var(--ceu-radius-lg);
    color: var(--ceu-text);
    text-decoration: none;
    transition: background-color var(--ceu-transition);
}
/* The frame scrolls, so the focus ring has to stay inside. */
.ceu-frame__link:focus-visible {
    outline-offset: -2px;
}
.ceu-frame__link:hover {
    background: var(--ceu-panel);
}
.ceu-frame__link[aria-current='page'] {
    background: color-mix(in oklab, var(--ceu-accent-pale) 45%, var(--ceu-surface));
    color: var(--ceu-accent-strong);
    font-weight: var(--ceu-weight-strong);
}
.ceu-frame__symbol {
    display: grid;
    flex: none;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: var(--ceu-radius);
    background: var(--ceu-workspace);
    color: var(--ceu-text-muted);
}
[aria-current='page'] .ceu-frame__symbol {
    background: var(--ceu-accent-pale);
    color: var(--ceu-accent-icon);
}
@media (max-width: 48rem) {
    .ceu-frame--card {
        padding: var(--ceu-space-3);
    }
    .ceu-frame__card,
    .ceu-frame__content {
        padding: var(--ceu-space-4);
    }
    .ceu-frame--sidebar {
        grid-template-rows: auto 1fr;
        grid-template-columns: minmax(0, 1fr);
        gap: var(--ceu-space-3);
        padding: var(--ceu-space-3);
    }
    .ceu-frame--bare {
        grid-template-rows: auto;
    }
    .ceu-frame__side {
        position: relative;
        top: auto;
        align-self: auto;
        height: auto;
        padding: 0;
    }
    .ceu-frame__menu {
        display: flex;
        align-items: center;
        gap: var(--ceu-space-3);
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: var(--ceu-space-1) var(--ceu-space-3);
        border: 0;
        border-radius: var(--ceu-radius-lg);
        background: none;
        color: var(--ceu-text);
        font: inherit;
        font-weight: var(--ceu-weight-strong);
        text-align: left;
        cursor: pointer;
    }
    .ceu-frame__menu-label {
        flex: 1;
        min-width: 0;
    }
    .ceu-frame__nav {
        display: none;
    }
    .ceu-frame__nav--open {
        position: absolute;
        top: calc(100% + var(--ceu-space-2));
        right: 0;
        left: 0;
        z-index: 30;
        display: flex;
        box-sizing: border-box;
        height: auto;
        padding: var(--ceu-space-2);
        border: 1px solid var(--ceu-edge);
        border-radius: var(--ceu-radius-lg);
        background: var(--ceu-surface);
        box-shadow: var(--ceu-shadow);
    }
}
</style>
