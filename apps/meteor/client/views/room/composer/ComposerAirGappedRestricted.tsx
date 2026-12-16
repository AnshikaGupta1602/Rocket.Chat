import { Box, Icon, Stack } from '@rocket.chat/fuselage';
import { useIsEnterprise } from '@rocket.chat/ui-client';
import { MessageFooterCallout } from '@rocket.chat/ui-composer';
import { Trans } from 'react-i18next';

const ComposerAirGappedRestricted = () => {
	const { data: { isEnterprise = false } = {} } = useIsEnterprise();

	return (
		<MessageFooterCallout color='default'>
			<Stack direction='row' align='center' gap={4}>
				<Icon name='warning' size={20} />
				<span>
					<Trans i18nKey={isEnterprise ? 'Composer_readonly_airgapped_Licensed' : 'Composer_readonly_airgapped'}>
						<Box is='span' fontWeight={600}>
							Workspace in read-only mode.
						</Box>
						Admins can restore full functionality by connecting it to internet or upgrading to a premium plan.
					</Trans>
				</span>
			</Stack>
		</MessageFooterCallout>
	);
};

export default ComposerAirGappedRestricted;
