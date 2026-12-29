import { ToastDesktop } from '@alfalab/core-components/toast/moderncssm/desktop';
import { CopyLineMIcon } from '@alfalab/icons-glyph/CopyLineMIcon';
import { IconButtonDesktop } from '@alfalab/core-components/icon-button/moderncssm/desktop';

import './index.css';
import { Text } from '@alfalab/core-components/typography/moderncssm';
import { useResult } from './hooks/useResult.tsx';
import { FC } from 'react';

type Props = {
    label?: string;
    value: string;
};

export const Result: FC<Props> = ({ label, value }) => {
    const { copyToastOpen, handleCopy, closeCopyToast } = useResult(value);

    return (
        <>
            <div className="result">
                <div>
                    {label && (
                        <Text view="primary-small" color="secondary" className="label">
                            {label}
                        </Text>
                    )}

                    <Text view="primary-small" className="value">
                        {value}
                    </Text>
                </div>

                <IconButtonDesktop icon={CopyLineMIcon} view="secondary" className="copy" onClick={handleCopy} />
            </div>

            <ToastDesktop
                open={copyToastOpen}
                title="Скопировано"
                hasCloser={false}
                block={false}
                style={{ left: '50%', transform: 'translateX(-50%)' }}
                onClose={closeCopyToast}
                autoCloseDelay={1500}
            />
        </>
    );
};
