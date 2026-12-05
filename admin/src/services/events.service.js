import { apiFetch } from "./api.service.js"

export const getTopFivePlaces = async () => {
    const response = await apiFetch('api/events/topfive');

    if (!response.ok) {
        throw new Error('Impossible de récupérer le top cinq des lieux')
    }
    
    const topFive = await response.json();

    return topFive;
}