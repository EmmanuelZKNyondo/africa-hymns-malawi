import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<HomeStackParamList, 'DonateSuccess'>;

export const DonateSuccessScreen: React.FC<Props> = ({ route, navigation }) => {
  const { amount, donorType, name } = route.params;
  const colors = useTheme();

  const handleReturnHome = () => {
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.content}>
        <View style={[styles.successIcon, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="checkmark-circle" size={80} color={colors.primary} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>Thank You!</Text>
        
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          {donorType === 'anonymous' 
            ? 'Your anonymous donation' 
            : `${name}'s donation`} of MWK {amount.toLocaleString()} has been received.
        </Text>

        <Text style={[styles.quote, { color: colors.textTertiary }]}>
          "It is more blessed to give than to receive."
        </Text>
        <Text style={[styles.quoteRef, { color: colors.textTertiary }]}>— Acts 20:35</Text>

        <TouchableOpacity
          style={[styles.homeButton, { backgroundColor: colors.primary }]}
          onPress={handleReturnHome}
        >
          <Ionicons name="home" size={20} color="#ffffff" />
          <Text style={styles.homeButtonText}>Return to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  successIcon: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },

  message: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
  },

  quote: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 4,
  },

  quoteRef: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 40,
  },

  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    gap: 8,
  },

  homeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});