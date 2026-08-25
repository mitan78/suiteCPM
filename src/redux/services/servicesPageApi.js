import staticDb from '@/data/staticDb.json';

export const fetchServicesPageAPI = async () => {
    return { data: { sections: staticDb.services?.sections || {} } };
};
