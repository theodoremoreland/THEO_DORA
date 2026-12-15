// Types
import { RepoData } from '../types';

const INFRA_API_URL = import.meta.env.VITE_INFRA_API_URL;

export const getRepoData = async (): Promise<RepoData[]> => {
    const url = `${INFRA_API_URL}/repos`;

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

    const data: RepoData[] = await response.json();

    return data;
};
