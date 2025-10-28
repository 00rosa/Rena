import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  onMenu?: () => void;
  rightIcon?: string;
  onRightPress?: () => void;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onBack,
  onMenu,
  rightIcon,
  onRightPress,
  showBack = false,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {showBack && onBack ? (
          <TouchableOpacity style={styles.button} onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color={colors.dark} />
          </TouchableOpacity>
        ) : onMenu ? (
          <TouchableOpacity style={styles.button} onPress={onMenu}>
            <Ionicons name="menu" size={24} color={colors.dark} />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>

      <Text style={styles.title} numberOfLines={1}>{title}</Text>

      <View style={styles.right}>
        {rightIcon && onRightPress ? (
          <TouchableOpacity style={styles.button} onPress={onRightPress}>
            <Ionicons name={rightIcon as any} size={24} color={colors.dark} />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  left: {
    flex: 1,
    alignItems: 'flex-start',
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  title: {
    flex: 2,
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    textAlign: 'center',
  },
  button: {
    padding: 4,
  },
  placeholder: {
    width: 32,
  },
});