import { createSelector } from '@reduxjs/toolkit';

export const selectNavItemsRaw = (state) => state.nav.navlinks;

export const selectNavItems = createSelector(
    [selectNavItemsRaw],
    (navItemsFromStore) => (navItemsFromStore || []).map((item) => ({
        name: item.label,
        link: item.url,
        type: item.item_type
    }))
);

export const selectNavLinks = createSelector(
    [selectNavItems],
    (items) => items.filter((item) => item.type !== 'BUTTON' && item.type !== 'button')
);

export const selectNavButtons = createSelector(
    [selectNavItems],
    (items) => items.filter((item) => item.type === 'BUTTON' || item.type === 'button')
);