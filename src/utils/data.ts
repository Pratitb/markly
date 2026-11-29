import type { CardType } from "./types";

export const dummyBookmarks: CardType[] = [
    {
        id: 1,
        title: 'Tailwind CSS Documentation',
        url: 'https://tailwindcss.com',
        description: 'Rapidly build modern websites without ever leaving your HTML.',
        category: 'Development',
        isFavorite: true,
    },
    {
        id: 2,
        title: 'React Router Docs',
        url: 'https://reactrouter.com',
        description: 'Client-side routing library for React web applications.',
        category: 'Development',
        isFavorite: false,
    },
    {
        id: 3,
        title: 'Dribbble - Design Inspiration',
        url: 'https://dribbble.com',
        description: "Discover the world's top designers & creative professionals.",
        category: 'Design',
        isFavorite: true,
    },
    {
        id: 4,
        title: 'MDN Web Docs',
        url: 'https://mozilla.org',
        description: 'Resources for developers, by developers.',
        category: 'Reference',
        isFavorite: false,
    },
];
