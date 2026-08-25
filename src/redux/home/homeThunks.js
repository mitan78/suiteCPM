import { createAsyncThunk } from '@reduxjs/toolkit';
import { getHomeData } from './homeApi';

export const fetchHomeData = createAsyncThunk(
    'home/fetchHomeData',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getHomeData();
            return response.data?.sections || null;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);
