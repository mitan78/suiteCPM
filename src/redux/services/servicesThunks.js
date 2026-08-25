import { createAsyncThunk } from '@reduxjs/toolkit';
import { getServices } from './servicesApi';

export const fetchServices = createAsyncThunk(
    'services/fetchServices',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getServices();
            if (response.success) {
                return response.data;
            } else {
                return rejectWithValue('Failed to fetch services');
            }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);
