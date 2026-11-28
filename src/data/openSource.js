const openSource = [
  {
    repo: 'StatTag/StatWrap · OSPO, UC Santa Cruz',
    title: 'Fix project-name clipping in the workflow tree',
    prNumber: 345,
    prUrl: 'https://github.com/StatTag/StatWrap/pull/345',
    status: 'Merged',
    impact: 'Fixed clipping for longer project names in the workflow tree.',
  },
  {
    repo: 'StatTag/StatWrap · OSPO, UC Santa Cruz',
    title: 'Fix external URL handler synchronization',
    prNumber: 376,
    prUrl: 'https://github.com/StatTag/StatWrap/pull/376',
    status: 'Merged',
    impact: 'Removed an accidental TypeScript annotation and made the Electron URL handler synchronous to match its runtime contract.',
  },
  {
    repo: 'StatTag/StatWrap · OSPO, UC Santa Cruz',
    title: 'Improve workflow and asset-scan performance',
    prNumber: 398,
    prUrl: 'https://github.com/StatTag/StatWrap/pull/398',
    status: 'Merged',
    impact: 'Reduced scan time by 20% by removing redundant recursion and excluding common heavy directories from workflow processing.',
  },
  {
    repo: 'StatTag/StatWrap · OSPO, UC Santa Cruz',
    title: 'Optimize asset scanning',
    prNumber: 411,
    prUrl: 'https://github.com/StatTag/StatWrap/pull/411',
    status: 'Merged',
    impact: 'Proposed skipping dependency, build, cache, and IDE directories during recursive asset scans.',
  },
];

export default openSource;
