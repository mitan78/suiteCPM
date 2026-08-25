import { createSlice } from '@reduxjs/toolkit'
import { fetchNavbar } from './navThunks'

const initialState = {
    navlinks: [],
    status: 'idle',
    error: null,
}

export const navSlice = createSlice({
    name: 'nav',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchNavbar.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchNavbar.fulfilled, (state, action) => {
                state.status = 'succeeded';
                if (action.payload?.success && action.payload.data?.length > 0) {
                    const visibleItems = action.payload.data[0].items.filter((item) => item.is_visible === 1);
                    state.navlinks = [...visibleItems].sort((a, b) => a.display_order - b.display_order);
                }
            })
            .addCase(fetchNavbar.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
})

export default navSlice.reducer