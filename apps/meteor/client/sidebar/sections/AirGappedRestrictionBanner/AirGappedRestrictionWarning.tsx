import { Box } from '@rocket.chat/fuselage';
import { useIsEnterprise } from '@rocket.chat/ui-client';
import { Trans } from 'react-i18next';

export type AirGappedRestrictionWarningProps = { isRestricted: boolean; remainingDays: number };

const AirGappedRestrictionWarning = ({ isRestricted, remainingDays }: AirGappedRestrictionWarningProps) => {
	const { data: { isEnterprise = false } = {} } = useIsEnterprise();

	if (isRestricted) {
		return (
			<Trans i18nKey={isEnterprise ? 'Airgapped_workspace_restriction_Licensed' : 'Airgapped_workspace_restriction'}>
				This air-gapped workspace is in read-only mode.{' '}
				<Box fontScale='p2' is='span'>
					Connect it to internet or upgraded to a premium plan to restore full functionality.
				</Box>
			</Trans>
		);
	}

	return (
		<Trans i18nKey={isEnterprise ? 'Airgapped_workspace_warning_Licensed' : 'Airgapped_workspace_warning'} values={{ remainingDays }}>
			This air-gapped workspace will enter read-only mode in {remainingDays} days.{' '}
			<Box fontScale='p2' is='span'>
				Connect it to internet or upgrade to a premium plan to prevent this.
			</Box>
		</Trans>
	);
};

export default AirGappedRestrictionWarning;
