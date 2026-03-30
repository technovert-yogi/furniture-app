import apiClient from './client';

export const contactApi = {
  submitInquiry: async (
    message: string,
    furnitureId?: string,
  ): Promise<{message: string; id: string}> => {
    const response = await apiClient.post('/contact', {
      message,
      furnitureId,
    });
    return response.data;
  },
};
