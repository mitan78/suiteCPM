import { createSlice } from '@reduxjs/toolkit';
import { fetchFooter } from './footerThunks';

const initialState = {
    settings: null,
    contact: null,
    menus: [],
    status: 'idle',
    error: null,
};

export const footerSlice = createSlice({
    name: 'footer',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFooter.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchFooter.fulfilled, (state, action) => {
                state.status = 'succeeded';
                if (action.payload?.success && action.payload.data) {
                    state.settings = action.payload.data.settings;
                    state.contact = action.payload.data.contact;
                    state.menus = action.payload.data.menus;
                }
            })
            .addCase(fetchFooter.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default footerSlice.reducer;
