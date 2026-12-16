import { CommitActivityData } from '../types';

const INFRA_API_URL = import.meta.env.VITE_INFRA_API_URL;

/**
 * In theory, this returns data for 364 days, including today as that can be divided by 52 weeks.
 * It's approximately a year, but naturally doesn't include exactly a year's worth (365 or 366).
 * @param {string} projectName - Name of repository
 * @returns {Promise<CommitActivityData>} - Only shows activity authored by the supplied Repo Owner (e.g. commits authored by dependabot won't show)
 */
export const getCommitActivity = async (
    projectName: string
): Promise<CommitActivityData> => {
    const url = `${INFRA_API_URL}/commit-activity?project_name=${projectName}`;

    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(
            `Failed to fetch commit activity for ${projectName}: ${response.statusText}`
        );
    }

    const data: CommitActivityData = await response.json();

    return data;
};
