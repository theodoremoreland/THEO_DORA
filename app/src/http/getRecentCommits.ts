// Custom
import { Commit } from '../types';

const INFRA_API_URL = import.meta.env.VITE_INFRA_API_URL;

// NOTE: This uses GraphQL instead of REST because it supports grabbing additions/deletions and basic commit data in one request.
export const getRecentCommits = async (
    projectName: string
): Promise<Commit[]> => {
    const url = `${INFRA_API_URL}/recent-commits?project_name=${projectName}`;

    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(
            `Failed to fetch recent commits for ${projectName}: ${response.statusText}`
        );
    }

    const data: Commit[] = await response.json();

    return data;
};
