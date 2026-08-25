import { toast } from 'sonner';
import axios, { AxiosRequestConfig, AxiosError } from 'axios';

interface FetchOptions extends RequestInit {
  showSuccessToast?: boolean;
  successMessage?: string;
  showErrorToast?: boolean;
  errorMessage?: string;
}

const getApiUrl = () => process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

/**
 * A wrapper around axios that standardizes error handling, 
 * JSON parsing, and toast notifications.
 * Maintains backward compatibility with the previous fetch-based apiFetch signature.
 */
export async function apiFetch<T = any>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { 
    showSuccessToast = false, 
    successMessage, 
    showErrorToast = true, 
    errorMessage, 
    ...fetchOptions 
  } = options;

  const isFormData = fetchOptions.body instanceof FormData;
  
  const headers = new Headers(fetchOptions.headers);
  const axiosHeaders: Record<string, string> = {};
  headers.forEach((value, key) => {
    axiosHeaders[key] = value;
  });

  if (!isFormData && !headers.has('Content-Type') && fetchOptions.method && fetchOptions.method !== 'GET') {
    axiosHeaders['Content-Type'] = 'application/json';
  }

  const url = endpoint.startsWith('http') ? endpoint : `${getApiUrl()}${endpoint}`;
  const isExternal = endpoint.startsWith('http') && !endpoint.startsWith(getApiUrl());

  const axiosConfig: AxiosRequestConfig = {
    url,
    method: fetchOptions.method || 'GET',
    headers: axiosHeaders,
    withCredentials: fetchOptions.credentials === 'omit' ? false : !isExternal,
  };

  if (fetchOptions.body !== undefined) {
    axiosConfig.data = fetchOptions.body;
  }

  try {
    const response = await axios(axiosConfig);
    const data = response.data;

    const isMutation = fetchOptions.method && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(fetchOptions.method);
    if (isMutation && showSuccessToast) {
      toast.success(successMessage || data?.message || 'Operation successful');
    }

    return data as T;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<any>;
      
      if (!axiosError.response) {
        if (showErrorToast) toast.error('Network connection lost. Please check your internet connection.');
        throw new Error('Network connection lost.');
      }

      const response = axiosError.response;
      const data = response.data;
      
      // Handle standardized HTTP error status codes
      let msg = data?.message || errorMessage || 'An unexpected error occurred.';
      
      if (response.status === 400) {
        msg = data?.message || 'Validation error.';
      } else if (response.status === 401) {
        msg = 'Session expired. Please log in again.';
      } else if (response.status === 403) {
        msg = 'Permission denied.';
      } else if (response.status === 404) {
        msg = 'Resource not found.';
      } else if (response.status === 409) {
        msg = data?.message || 'Duplicate entry.';
      } else if (response.status === 422) {
        msg = data?.message || 'Validation failed.';
      } else if (response.status >= 500) {
        msg = 'Server error. Please try again later.';
      }

      if (showErrorToast) {
        toast.error(msg);
      }
      throw new Error(msg);
    }

    if (showErrorToast) {
      toast.error(error.message || 'Something went wrong');
    }
    throw error;
  }
}
