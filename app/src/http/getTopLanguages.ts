// Custom
import { TopLanguagesData } from '../types';

const INFRA_API_URL = import.meta.env.VITE_INFRA_API_URL;

export const getTopLanguages = async (
    projectName: string
): Promise<TopLanguagesData> => {
    const url = `${INFRA_API_URL}/top-languages?project_name=${projectName}`;

    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(
            `Failed to fetch top languages for ${projectName}: ${response.statusText}`
        );
    }

    const data: TopLanguagesData = await response.json();

    return data;
};
