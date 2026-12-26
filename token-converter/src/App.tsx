import { FC, useMemo, useState } from 'react';
import { TitleDesktop } from '@alfalab/core-components/typography/moderncssm';
import { SegmentedControl, Segment } from '@alfalab/core-components/segmented-control/moderncssm';
import { InputDesktop } from '@alfalab/core-components/input/moderncssm/desktop';
import { convert } from './converter';
import { Result } from './result';
import { Platform } from './types';

import './App.css';

const App: FC = () => {
    const [platform, setPlatform] = useState<Platform>('web');
    const [style, setStyle] = useState<string>('');
    const { token, error, hint } = useMemo(() => {
        try {
            const token = convert(style, platform);

            return token ? { token } : { hint: 'Такого токена не существует' };
        } catch (e) {
            return { error: e instanceof Error ? e.message : 'Ошибка' };
        }
    }, [platform, style]);

    return (
        <div className="wrapper">
            <TitleDesktop view="xlarge" tag="h1" className="title">
                Конвертер токенов
            </TitleDesktop>

            <div className="filters">
                <SegmentedControl
                    size={32}
                    onChange={(id) => setPlatform(id as Platform)}
                    selectedId={platform}
                    className="platforms"
                >
                    <Segment id="web" title="Web" />
                    <Segment id="ios" title="iOS" />
                    <Segment id="android" title="Android" />
                </SegmentedControl>
            </div>

            <InputDesktop
                className="style"
                block
                size={48}
                placeholder="Скопируйте сюда название токена из макета"
                value={style}
                onChange={(_, payload) => setStyle(payload.value)}
                clear
                onClear={() => setStyle('')}
                hint={style && hint}
                error={style && error}
            />

            {token?.type === 'color' && <Result value={token.name} />}

            {token?.type === 'typography' && platform === 'web' && (
                <div className="results">
                    <Result label="Component.Typography" value={token.nameComponentTypography} />

                    <Result label="Component.Text" value={token.nameComponentText} />

                    <Result label="Mixin" value={token.nameMixin} />
                </div>
            )}

            {token?.type === 'typography' && platform !== 'web' && <Result value={token.name} />}
        </div>
    );
};

export default App;
