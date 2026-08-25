import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAboutAPI } from './aboutApi';

export const fetchAbout = createAsyncThunk(
    'about/fetchAbout',
    async (_, { rejectWithValue }) => {
        try {
            return await fetchAboutAPI();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);