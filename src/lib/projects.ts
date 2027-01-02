import { getCollection } from 'astro:content';

export const groups = [
  { id: 'games', title: 'Small games', blurb: 'Finished games, prototypes and a few that stopped halfway.' },
  { id: 'php', title: 'PHP multimedia', blurb: 'Extensions that bring windows, 3D graphics and sound to PHP, and the demos we built with them.' },
  { id: 'experiments', title: 'Experiments', blurb: 'Shaders, simulations and other studies.' },
] as const;

const rank = (group: string) => groups.findIndex((g) => g.id === group);

/** Every project, in the order of the projects page. */
export const projects = (await getCollection('projects')).sort(
  (a, b) => rank(a.data.group) - rank(b.data.group) || a.data.order - b.data.order,
);
