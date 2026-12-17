export const isPreviewBuild = import.meta.env.DEV || import.meta.env.WORKERS_CI_BRANCH === 'dev';
