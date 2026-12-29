import { Platform, TypographyMeta } from './types';

export const colors = Object.values(
    import.meta.glob<
        Record<
            string,
            {
                rgba: string;
                hex: string;
                alias: string;
                figma?: string;
                web: string;
            }
        >
    >('../../styles/colors_*.json', { eager: true, import: 'default' })
).reduce((a, b) => ({ ...a, ...b }));

export const typography = Object.entries(
    import.meta.glob<Record<string, TypographyMeta>>('../../styles/typography_(android|ios|web).json', {
        eager: true,
        import: 'default',
    })
).reduce(
    (store, [key, data]) => {
        const [, platform] = /^typography_(.*)\.json$/.exec(key.split('/').pop()!)!;
        store[platform as Platform] = data;

        return store;
    },
    {} as Record<Platform, Record<string, TypographyMeta>>
);
