import staticDb from '@/data/staticDb.json';

export const getServices = async () => {
    return { success: true, data: staticDb.servicesList || [] };
};
export const fetchServiceByIdAPI = async (id) => {
    return { success: true, data: {} };
};
