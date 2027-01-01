import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import MoreMenu from './MoreMenu.vue';

const slot = '<button type="button" class="ceu-more-item">Print</button><label class="other">Note</label>';
const menu = () => mount(MoreMenu, { props: { label: 'More actions' }, slots: { default: slot }, attachTo: document.body });

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
});

describe('MoreMenu', () => {
    it('is a labelled button; the panel exists only while it is open', async () => {
        const w = menu();
        const button = w.find('button');
        expect(button.attributes('aria-label')).toBe('More actions');
        expect(button.attributes('aria-expanded')).toBe('false');
        expect(w.find('.ceu-more__panel').exists()).toBe(false);
        await button.trigger('click');
        expect(button.attributes('aria-expanded')).toBe('true');
        expect(w.find('.ceu-more__panel').text()).toContain('Print');
    });

    it('choosing an item closes it, anything else in the panel does not', async () => {
        const w = menu();
        await w.find('button').trigger('click');
        await w.find('.other').trigger('click');
        expect(w.find('.ceu-more__panel').exists()).toBe(true);
        await w.find('.ceu-more-item').trigger('click');
        expect(w.find('.ceu-more__panel').exists()).toBe(false);
        expect(document.activeElement).toBe(w.find('button').element);
    });

    it('Escape closes it and returns the focus to the button', async () => {
        const w = menu();
        await w.find('button').trigger('click');
        w.find<HTMLElement>('.ceu-more-item').element.focus();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        await nextTick();
        expect(w.find('.ceu-more__panel').exists()).toBe(false);
        expect(document.activeElement).toBe(w.find('button').element);
    });

    it.each(['pointerdown', 'focusin'])('%s outside closes it, inside it stays', async (type) => {
        const w = menu();
        await w.find('button').trigger('click');
        w.find('.other').element.dispatchEvent(new Event(type, { bubbles: true }));
        await nextTick();
        expect(w.find('.ceu-more__panel').exists()).toBe(true);
        document.body.dispatchEvent(new Event(type, { bubbles: true }));
        await nextTick();
        expect(w.find('.ceu-more__panel').exists()).toBe(false);
    });

    it.each([
        [-40, '-48px'],
        [200, '0px'],
    ])('a panel whose left edge is at %d px is moved by %s', async (left, right) => {
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ left } as DOMRect);
        const w = menu();
        await w.find('button').trigger('click');
        await nextTick();
        expect(w.find<HTMLElement>('.ceu-more__panel').element.style.right).toBe(right);
    });
});
