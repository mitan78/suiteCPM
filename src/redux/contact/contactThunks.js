import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchContactAPI } from './contactApi';

export const fetchContact = createAsyncThunk(
    'contact/fetchContact',
    async (_, { rejectWithValue }) => {
        try {
            return await fetchContactAPI();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);
