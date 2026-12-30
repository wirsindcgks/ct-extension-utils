import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import SettingsCard from './SettingsCard.vue';

describe('SettingsCard', () => {
    it('renders the heading, the sentence and the slot', () => {
        const w = mount(SettingsCard, { props: { title: 'Access', text: 'Who may do it.' }, slots: { default: '<input>' } });
        expect(w.find('h2').text()).toBe('Access');
        expect(w.find('.ceu-settings-card__text').text()).toBe('Who may do it.');
        expect(w.find('input').exists()).toBe(true);
    });

    it('omits the sentence without a text', () => {
        expect(mount(SettingsCard, { props: { title: 'Access' } }).find('p').exists()).toBe(false);
    });
});
