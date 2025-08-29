// Components/Common/CustomDropdown.js

import React from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { StyleSheet, View } from 'react-native';
import { COLORS, Matrics, Typography } from '../../Config';

const CustomDropdown = ({
  open,
  setOpen,
  value,
  setValue,
  items,
  setItems,
  placeholder,
  //   zIndex = 1000,
  style,
  containerStyle,
  ...rest
}) => {
  return (
    <View style={[containerStyle]}>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        placeholder={placeholder}
        placeholderTextColor={COLORS.PLACEHOLDER_TEXT}
        style={[styles.dropdown, style]}
        dropDownContainerStyle={styles.dropdownContainer}
        listItemLabelStyle={styles.dropdownItemText}
        textStyle={styles.dropdownText}
        TickIconComponent={() => null}
        {...rest}
        listItemContainerStyle={styles.dropdownItemContainer}
        arrowIconStyle={{
          tintColor: COLORS.GRAY,
          height: Matrics.ms(16),
          width: Matrics.ms(18),
          resizeMode: 'contain',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: Matrics.ms(5),
    marginTop: Matrics.ms(5),
    backgroundColor: COLORS.CARD_BACKGROUND,
  },
  dropdownItemContainer: {
    //   borderBottomWidth: 1,
    //   borderBottomColor: COLORS.LIGHT_GRAY,
    //   paddingVertical: Matrics.ms(2),
    //   marginHorizontal:5
    marginLeft: 0,
  },
  dropdownContainer: {
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: Matrics.ms(5),
    elevation: 3,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    marginTop: Matrics.ms(12),
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    backgroundColor: COLORS.CARD_BACKGROUND,
    //    borderBottomColor:COLORS.LIGHT_GRAY,
    // borderWidth:1
  },
  dropdownText: {
    fontSize: Typography.fontSizes.fs13,
  },
  dropdownItemText: {
    fontSize: Typography.fontSizes.fs13,
    color: COLORS.BUTTONGRAY,
  },
});

export default CustomDropdown;
