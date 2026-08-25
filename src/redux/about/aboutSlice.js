import { createSlice } from '@reduxjs/toolkit';
import { fetchAbout } from './aboutThunks';

const initialState = {
    data: null,
    status: 'idle',
    error: null,
};

export const aboutSlice = createSlice({
    name: 'about',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAbout.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchAbout.fulfilled, (state, action) => {
                state.status = 'succeeded';
                if (action.payload?.success && action.payload.data) {
                    state.data = action.payload.data;
                }
            })
            .addCase(fetchAbout.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default aboutSlice.reducer;