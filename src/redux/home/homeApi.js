import staticDb from '@/data/staticDb.json';

export const getHomeData = async () => {
    return { data: { sections: staticDb.home.sections } };
};
