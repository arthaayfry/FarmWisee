import api from './api';

export const recommendationService = {

    /* Get Recommendation From Backend */
    getRecommendation: async (payload) => {

        const formData = new FormData();

        /* Required Data */
        formData.append('userId', payload.userId);
        formData.append('lat', payload.lat);
        formData.append('lon', payload.lon);
        formData.append('budgetPerAcre', payload.budgetPerAcre);

        /* Soil File */
        if (payload.soilFile) {
            formData.append('file', payload.soilFile);
        }

        const res = await api.post(
            '/recommend',   // ✅ FIXED (removed /api)
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        return res.data;
    },



    /* Get History From Database */
    getHistory: async (userId) => {

        const res = await api.get(`/history/${userId}`); // ✅ Already correct

        return res.data;
    }

};
