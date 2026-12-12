import React, { FC } from 'react';
import { Typography } from '@alfalab/core-components/typography';

import { formatPackageName } from '../../shared/utils';
import { PackName } from '../../types';

interface Props {
    packageName: PackName;
}

export const PackageName: FC<Props> = ({ packageName }) => {
    return (
        <Typography.Title tag="h3" view="small">
            {formatPackageName(packageName)}
        </Typography.Title>
    );
};
