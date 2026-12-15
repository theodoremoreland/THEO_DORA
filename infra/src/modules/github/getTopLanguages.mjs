// Custom
import { octokit } from "../../constants/octokit.mjs";

export const getTopLanguages = async (repo) => {
  const response = await octokit.request(
    `GET /repos/{owner}/{repo}/languages`,
    {
      owner: REPO_OWNER,
      repo,
      headers: {
        "X-GitHub-Api-Version": "2026-03-10",
      },
    },
  );

  return response.data;
};
