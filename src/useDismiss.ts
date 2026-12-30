import { onBeforeUnmount, onMounted } from 'vue';
import type { Ref } from 'vue';

/**
 * Closes an open menu when the pointer goes down or the focus moves outside `root`, and on Escape. Escape also puts the
 * focus back on `trigger`, so that a keyboard user goes on where the menu was opened.
 */
export function useDismiss(open: Ref<boolean>, root: Ref<HTMLElement | null>, trigger: Ref<HTMLElement | null>): void {
    const outside = (event: Event) => {
        if (open.value && !root.value?.contains(event.target as Node)) open.value = false;
    };
    const escape = (event: KeyboardEvent) => {
        if (event.key !== 'Escape' || !open.value) return;
        open.value = false;
        trigger.value?.focus();
    };
    onMounted(() => {
        document.addEventListener('pointerdown', outside);
        document.addEventListener('focusin', outside);
        document.addEventListener('keydown', escape);
    });
    onBeforeUnmount(() => {
        document.removeEventListener('pointerdown', outside);
        document.removeEventListener('focusin', outside);
        document.removeEventListener('keydown', escape);
    });
}
