import staticDb from '@/data/staticDb.json';

export const fetchAboutAPI = async (isAdmin = false) => {
    return { data: { sections: staticDb.about?.sections || {} } };
};

export const fetchAvailableAboutSectionsAPI = async () => {
    return { data: Object.keys(staticDb.about?.sections || {}) };
};