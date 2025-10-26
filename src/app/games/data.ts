import type { Game } from '@/lib/types';

export const games: Game[] = [
  {
    slug: 'shadow-serpent',
    title: 'Shadow Serpent',
    releaseDate: '1998',
    platforms: ['PlayStation', 'PC'],
    description: 'The one that started it all. A solo operative infiltrates a nuclear weapons facility to neutralize a terrorist threat.',
    longDescription: 'In the late 20th century, the legendary operative Solid Serpent is pulled out of retirement for a critical mission. He must single-handedly infiltrate the remote Shadow Moses Island, a nuclear weapons disposal facility seized by the genetically enhanced special forces unit, FOXHOUND. Serpent must rescue two key hostages and stop the terrorists from launching a nuclear strike. It\'s a tense, gripping story of espionage, betrayal, and the dangers of genetic warfare.',
    coverImage: { id: 'game-cover-1' },
    gallery: [{ id: 'game-1-gallery-1' }, { id: 'game-1-gallery-2' }],
  },
  {
    slug: 'jungle-echo',
    title: 'Jungle Echo',
    releaseDate: '2004',
    platforms: ['PlayStation 2'],
    description: 'A prequel set in the Cold War, introducing the legendary soldier who would become a formidable villain.',
    longDescription: 'Set in the heart of the Cold War, this chapter delves into the origins of the series\' most iconic figures. A young, talented operative codenamed Naked Serpent is sent into the Soviet jungle to rescue a defecting scientist, destroy a top-secret superweapon, and assassinate his former mentor, a legendary war hero. The mission tests his loyalty, skill, and ideals, ultimately shaping him into the man who will change the world.',
    coverImage: { id: 'game-cover-2' },
    gallery: [{ id: 'game-2-gallery-1' }, { id: 'game-2-gallery-2' }],
  },
  {
    slug: 'patriot-guns',
    title: 'Patriot Guns',
    releaseDate: '2008',
    platforms: ['PlayStation 3'],
    description: 'An aged hero is thrown into a futuristic battlefield where war has become a global business.',
    longDescription: 'In a world where nanotechnology controls soldiers and battlefields are managed by AI, an aged Solid Serpent is tasked with one final mission: to assassinate his old nemesis. This globe-trotting adventure takes him through war-torn environments where he must confront his own accelerated aging and the very nature of modern warfare. It is a poignant conclusion to his saga, exploring themes of free will, identity, and the end of an era.',
    coverImage: { id: 'game-cover-3' },
    gallery: [{ id: 'media-1' }, { id: 'media-4' }],
  },
   {
    slug: 'portable-ops',
    title: 'Portable Ops',
    releaseDate: '2006',
    platforms: ['PlayStation Portable'],
    description: 'Following the events of Jungle Echo, a soldier must build his own army to clear his name.',
    longDescription: 'After the events in the jungle, Naked Serpent finds himself disavowed and imprisoned. He must escape, recruit allied soldiers in the field, and build a military force from the ground up to combat his former unit, which has gone rogue. This installment introduces new squad-based mechanics and explores the founding of the legendary "Outer Heaven".',
    coverImage: { id: 'game-cover-4' },
    gallery: [{ id: 'media-5' }, { id: 'media-6' }],
  },
];
