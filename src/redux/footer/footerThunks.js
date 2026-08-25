import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchFooterAPI } from './footerApi';

export const fetchFooter = createAsyncThunk(
    'footer/fetchFooter',
    async (_, { rejectWithValue }) => {
        try {
            return await fetchFooterAPI();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);
