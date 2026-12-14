export const FREE_PROJECT_LIMIT = 3;

export function canCreateProject(plan: string, projectCount: number) {
  return plan === "pro" || projectCount < FREE_PROJECT_LIMIT;
}
