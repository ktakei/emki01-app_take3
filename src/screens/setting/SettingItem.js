import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Badge } from 'react-native-paper';
import { colors } from '../../styles';

export default function SettingItem({title, icon, notice, onPress}) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
    >
      <Text style={{fontSize: 16}}>{title}</Text>
      <View style={{flexDirection: 'row'}}>
        {notice > 0 && <Badge size={25} style={styles.badge}>{notice}</Badge>}
        {icon || <Icon name='chevron-right' size={25} />}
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
    borderBottomColor: colors.grey,
  },
  badge: {
    backgroundColor: colors.darkYellow,
    color: colors.white,
    fontWeight: 'bold',
  }
});
