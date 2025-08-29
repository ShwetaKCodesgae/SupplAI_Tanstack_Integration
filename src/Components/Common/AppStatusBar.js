import React from 'react';
import { StatusBar, View, Platform } from 'react-native';
import { COLORS } from '../../Config';

export const AppStatusBar = ({
	barStyle = 'dark-content',
	height,
	backgroundColor = COLORS.SCREEN_BG,
	hidden = false,
	translucent = false,
	statusbarBackground = 'transparent',
}) => (
	<View
		style={[
			{ backgroundColor: backgroundColor },
			{height: Platform.OS == 'android' ? height : 0},
		]}>
		<StatusBar
			hidden={hidden}
			backgroundColor={
				statusbarBackground ? statusbarBackground : COLORS.MODALCOLOR
			}
			barStyle={barStyle}
			translucent={translucent ? translucent : true}
		/>
	</View>
);
