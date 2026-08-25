import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchNavbarAPI } from './navApi';

export const fetchNavbar = createAsyncThunk(
    'nav/fetchNavbar',
    async (_, { rejectWithValue }) => {
        try {
            return await fetchNavbarAPI();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);