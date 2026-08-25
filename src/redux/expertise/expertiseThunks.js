import { createAsyncThunk } from '@reduxjs/toolkit';
import { getExpertises } from './expertiseApi';

export const fetchExpertises = createAsyncThunk(
    'expertises/fetchExpertises',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getExpertises();
            if (response.success) {
                return response.data;
            } else {
                return rejectWithValue('Failed to fetch expertises');
            }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);
