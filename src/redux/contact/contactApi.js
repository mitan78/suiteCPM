import staticDb from '@/data/staticDb.json';

export const fetchContactAPI = async () => {
    return { 
        success: true, 
        data: staticDb.contact?.sections?.contact_info || {} 
    };
};
