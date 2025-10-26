import type { Game } from '@/lib/types';

export const games: Game[] = [
  {
    slug: 'operation-zero',
    title: 'Operation Zero',
    releaseDate: '1998',
    platforms: ['PlayStation', 'PC'],
    description: 'The beginning of tactical espionage — one soldier, one mission, no backup.',
    longDescription: 'In the late 20th century, a legendary operative is pulled out of retirement for a critical mission. He must single-handedly infiltrate a remote nuclear weapons disposal facility seized by a genetically enhanced special forces unit. It\'s a tense, gripping story of espionage, betrayal, and the dangers of genetic warfare.',
    coverImage: { id: 'game-cover-1' },
    gallery: [{ id: 'game-1-gallery-1' }, { id: 'game-1-gallery-2' }],
  },
  {
    slug: 'shadow-line',
    title: 'Shadow Line',
    releaseDate: '2004',
    platforms: ['PlayStation 2'],
    description: 'The age of clones and control. The line between man and machine blurs.',
    longDescription: 'Set in the heart of the Cold War, this chapter delves into the origins of the series\' most iconic figures. A young, talented operative is sent into the Soviet jungle to rescue a defecting scientist, destroy a top-secret superweapon, and confront his former mentor. The mission tests his loyalty, skill, and ideals.',
    coverImage: { id: 'game-cover-2' },
    gallery: [{ id: 'game-2-gallery-1' }, { id: 'game-2-gallery-2' }],
  },
  {
    slug: 'patriot-dawn',
    title: 'Patriot Dawn',
    releaseDate: '2008',
    platforms: ['PlayStation 3'],
    description: 'A global system built on lies and data. Trust no one.',
    longDescription: 'In a world where nanotechnology controls soldiers and battlefields are managed by AI, an aged hero is tasked with one final mission: to assassinate his old nemesis. This globe-trotting adventure takes him through war-torn environments where he must confront his own accelerated aging and the very nature of modern warfare.',
    coverImage: { id: 'game-cover-3' },
    gallery: [{ id: 'media-1' }, { id: 'media-4' }],
  },
];
