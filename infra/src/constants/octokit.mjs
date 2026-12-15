// GitHub
import { Octokit } from "@octokit/core";

const accessToken = process.env.GITHUB_TOKEN;
export const octokit = new Octokit({ auth: accessToken });
