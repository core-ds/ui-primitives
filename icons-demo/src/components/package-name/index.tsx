import { FC } from 'react';
import { TitleDesktop } from '@alfalab/core-components/typography/moderncssm';

import { formatPackageName } from '../../shared/utils';
import { PackName } from '../../types';

interface Props {
    packageName: PackName;
}

export const PackageName: FC<Props> = ({ packageName }) => {
    return (
        <TitleDesktop tag="h3" view="small">
            {formatPackageName(packageName)}
        </TitleDesktop>
    );
};
