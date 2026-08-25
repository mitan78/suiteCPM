import { createSlice } from '@reduxjs/toolkit';
import { fetchContact } from './contactThunks';

const initialState = {
    data: null,
    status: 'idle',
    error: null,
};

export const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchContact.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchContact.fulfilled, (state, action) => {
                state.status = 'succeeded';
                if (action.payload?.success && action.payload.data) {
                    state.data = action.payload.data;
                }
            })
            .addCase(fetchContact.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default contactSlice.reducer;
