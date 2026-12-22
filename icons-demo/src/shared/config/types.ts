export type MetaInfo = {
    description: string;
    middle: string;
    web?: string;
    webComponent?: string;
    android?: string;
    ios?: string;
    cdn?: string;
    url?: string;
};

type StrictExclude<T, U extends T> = Exclude<T, U>;

export type MetaOptions = StrictExclude<keyof MetaInfo, 'description'>;
