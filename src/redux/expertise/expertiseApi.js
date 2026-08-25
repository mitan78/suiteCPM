import staticDb from '@/data/staticDb.json';

export const getExpertises = async () => {
    return { success: true, data: staticDb.expertiseList || [] };
};

export const fetchExpertiseByIdAPI = async (id) => {
    return { success: true, data: {} };
};
