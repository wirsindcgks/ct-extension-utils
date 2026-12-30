import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import FilterBar from './FilterBar.vue';

const options = [
    { key: 'valid', label: 'Valid', count: 0 },
    { key: 'all', label: 'All' },
];

describe('FilterBar', () => {
    it('is a labelled group and marks the chosen option', () => {
        const w = mount(FilterBar, { props: { options, label: 'Filter', modelValue: 'all' } });
        expect(w.attributes('role')).toBe('group');
        expect(w.attributes('aria-label')).toBe('Filter');
        expect(w.findAll('button').map((b) => b.attributes('aria-pressed'))).toEqual(['false', 'true']);
    });

    it('shows a count only where one is given, also zero', () => {
        const w = mount(FilterBar, { props: { options, label: 'Filter', modelValue: 'all' } });
        expect(w.findAll('.ceu-filter__count').map((c) => c.text())).toEqual(['0']);
    });

    it('emits the key of the option that is clicked', async () => {
        const w = mount(FilterBar, { props: { options, label: 'Filter', modelValue: 'all' } });
        await w.findAll('button')[0]!.trigger('click');
        expect(w.emitted('update:modelValue')).toEqual([['valid']]);
    });
});
