import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Badge } from 'react-native-paper';
import { colors } from '../../styles';

export default function SettingItem({title, icon, notice, onPress, leftComponent}) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
    >
      {leftComponent || (<Text style={styles.text}>{title}</Text>)}
      <View style={styles.rightComponent}>
        {notice > 0 && <Badge size={25} style={styles.badge}>{notice}</Badge>}
        {icon || <Icon name='chevron-right' color={colors.yellowColor} size={25} />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderColorBottom,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  rightComponent: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  badge: {
    backgroundColor: colors.danger,
    color: colors.white,
    fontWeight: 'bold',
  }
});

export {styles}
