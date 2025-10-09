const API_TOKEN = '66a7f07b53c13f22a3d17fb1';

export const apiClient = {
  async post<T>(endpoint: string, data?: any): Promise<T> {
    // const url = `https://api.unitalk.cloud:5443/test/api/${API_TOKEN}/${endpoint}`;
    const url = `https://68de50cbd7b591b4b78f1320.mockapi.io/api/${endpoint}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  }
};
