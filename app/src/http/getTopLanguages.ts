// Custom
import { TopLanguagesData } from '../types';

const INFRA_API_URL = import.meta.env.VITE_INFRA_API_URL;

export const getTopLanguages = async (
    projectName: string
): Promise<TopLanguagesData> => {
    const url = `${INFRA_API_URL}/recent-commits?project_name=${projectName}`;

    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(
            `Failed to fetch Sonar quality measures: ${response.statusText}`
        );
    }

    const data: TopLanguagesData = await response.json();

    return data;
};
