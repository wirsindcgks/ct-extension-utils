import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, onMounted } from 'vue';
import PageFrame from './PageFrame.vue';

const RouterLink = defineComponent({
    props: { to: { type: String, required: true } },
    setup: (p, { slots, attrs }) => () => h('a', { ...attrs, href: `#${p.to}` }, slots.default?.()),
});
const nav = [
    { to: '/a', label: 'Alpha', icon: 'key' as const },
    { to: '/b', label: 'Beta', icon: 'lock' as const },
    { to: '/z', label: 'Zed', icon: 'info' as const, bottom: true },
];
const slots = { default: '<p class="content">Hello</p>' };

describe('PageFrame', () => {
    it('card: renders the content in a card and no navigation', () => {
        const w = mount(PageFrame, { props: { mode: 'card', nav, navLabel: 'Menu' }, slots });
        expect(w.find('nav').exists()).toBe(false);
        expect(w.find('.ceu-frame__menu').exists()).toBe(false);
        expect(w.find('.ceu-frame--card').exists()).toBe(true);
        expect(w.find('.content').exists()).toBe(true);
    });

    it('sidebar: a labelled nav with every entry, bottom ones after the spacer', () => {
        const w = mount(PageFrame, { props: { mode: 'sidebar', nav, navLabel: 'Menu' }, slots, global: { components: { RouterLink } } });
        const navEl = w.find('nav');
        expect(navEl.attributes('aria-label')).toBe('Menu');
        const links = navEl.findAll('a');
        expect(links.map((a) => a.text())).toEqual(['Alpha', 'Beta', 'Zed']);
        const spacer = navEl.find('.ceu-frame__spacer');
        expect(spacer.exists()).toBe(true);
        const html = navEl.html();
        expect(html.indexOf('Beta')).toBeLessThan(html.indexOf('ceu-frame__spacer'));
        expect(html.indexOf('ceu-frame__spacer')).toBeLessThan(html.indexOf('Zed'));
        expect(w.find('.content').exists()).toBe(true);
    });

    it.each([undefined, []])('sidebar without entries (%j): no navigation and no menu button, and the page stays when entries arrive', async (none) => {
        const mounted = vi.fn();
        const Page = { setup: () => (onMounted(mounted), () => h('p', { class: 'content' })) };
        const w = mount(PageFrame, { props: { mode: 'sidebar', nav: none, navLabel: 'Menu' }, slots: { default: () => h(Page) } });
        expect(w.find('nav').exists()).toBe(false);
        expect(w.find('.ceu-frame__menu').exists()).toBe(false);
        expect(w.classes()).toContain('ceu-frame--bare');
        await w.setProps({ nav });
        expect(w.findAll('nav a')).toHaveLength(nav.length);
        expect(w.classes()).not.toContain('ceu-frame--bare');
        expect(mounted).toHaveBeenCalledTimes(1);
    });

    it('sidebar: the active entry has aria-current="page"', () => {
        const w = mount(PageFrame, { props: { mode: 'sidebar', nav, navLabel: 'Menu', current: '/b' }, slots, global: { components: { RouterLink } } });
        const current = w.findAll('nav a[aria-current="page"]');
        expect(current).toHaveLength(1);
        expect(current[0]!.text()).toBe('Beta');
    });

    describe('the phone menu', () => {
        const open = (current?: string) =>
            mount(PageFrame, {
                props: { mode: 'sidebar', nav, navLabel: 'Menu', current },
                slots,
                global: { components: { RouterLink } },
                attachTo: document.body,
            });

        it('the button names the current page, or the navigation when no entry is current', () => {
            expect(open('/b').find('.ceu-frame__menu').text()).toBe('Beta');
            expect(open('/elsewhere').find('.ceu-frame__menu').text()).toBe('Menu');
        });

        it('opens and closes the navigation it controls', async () => {
            const w = open('/b');
            const button = w.find('.ceu-frame__menu');
            expect(button.attributes('aria-expanded')).toBe('false');
            expect(button.attributes('aria-controls')).toBe(w.find('nav').attributes('id'));
            await button.trigger('click');
            expect(button.attributes('aria-expanded')).toBe('true');
            expect(w.find('nav').classes()).toContain('ceu-frame__nav--open');
            await button.trigger('click');
            expect(button.attributes('aria-expanded')).toBe('false');
        });

        it('closes when an entry is chosen and when the page changes', async () => {
            const w = open('/b');
            const button = w.find('.ceu-frame__menu');
            await button.trigger('click');
            await w.findAll('nav a')[0]!.trigger('click');
            expect(button.attributes('aria-expanded')).toBe('false');
            await button.trigger('click');
            await w.setProps({ current: '/a' });
            expect(button.attributes('aria-expanded')).toBe('false');
        });
    });

    it('falls back to plain anchors without a router', () => {
        const w = mount(PageFrame, { props: { mode: 'sidebar', nav, navLabel: 'Menu' }, slots });
        expect(w.find('nav a').attributes('href')).toBe('/a');
    });
});
