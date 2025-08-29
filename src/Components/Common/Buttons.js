import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Matrics, COLORS, CONST, Typography } from '../../Config';

export const Button = ({ label, onPress, disabled, customStyle,width='48%', customButtonStyle, labelStyles, gradientColors, useGradient = false }) => {
    const Container = useGradient ? LinearGradient : View;
    const containerProps = useGradient ? { colors: gradientColors || ['#75D481', '#169D53'] } : {};

    return (
        <Container style={[styles.buttonParentView, customStyle, { width: width }]} {...containerProps}>
            <TouchableOpacity
                disabled={disabled}
                onPress={onPress}
                style={[styles.buttonView, customButtonStyle]}
                activeOpacity={CONST.activeOpacity}
            >
                <Text style={[styles.label, labelStyles]}>{label}</Text>
            </TouchableOpacity>
        </Container>
    );
};

const styles = StyleSheet.create({
    buttonParentView: { 
        // height: Matrics.ms(30),
        alignSelf: 'center', borderRadius: Matrics.ms(5), justifyContent: 'center', alignItems: 'center',
        // shadowColor: COLORS.BLACK,
        // shadowOffset: { width: Matrics.s(0), height: Matrics.vs(0) },
        // shadowRadius: Matrics.mvs(10),
        // shadowOpacity: 0.30,
        // elevation: 8,
        backgroundColor: 'transparent'
    },
    buttonView: {
       width: '100%',
        justifyContent: 'center', alignItems: 'center'
    },
    label: {
        alignSelf: 'center', fontSize: Typography.fontSizes.fs14,
        // fontFamily: Typography.fontFamily.NunitoSans.Regular,
        color: COLORS.WHITE,
        paddingVertical: Matrics.ms(7)
    }
});

