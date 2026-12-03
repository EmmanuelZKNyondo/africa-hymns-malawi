import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NavbarHeader } from '@/components/NavbarHeader';
import { useTheme } from '@/utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<HomeStackParamList, 'DonateConfirm'>;

export const DonateConfirmScreen: React.FC<Props> = ({ route, navigation }) => {
  const { amount, donorType, name, contact } = route.params;
  const colors = useTheme();

  const handleCompleteDonation = useCallback(() => {
    Alert.alert(
      'Payment Integration Coming Soon',
      'PayChangu integration is currently in development. For now, please contact us directly to make your donation. Thank you for your generosity!',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  }, [navigation]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <NavbarHeader
        title="Confirm Donation"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.summaryTitle, { color: colors.text }]}>Donation Summary</Text>
          
          <View style={[styles.summaryRow, { borderBottomColor: colors.borderLight }]}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Amount</Text>
            <Text style={[styles.summaryValue, { color: colors.primary }]}>
              MWK {amount.toLocaleString()}
            </Text>
          </View>

          <View style={[styles.summaryRow, { borderBottomColor: colors.borderLight }]}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Donor Type</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              {donorType === 'anonymous' ? 'Anonymous' : 'Named Donor'}
            </Text>
          </View>

          {name && (
            <View style={[styles.summaryRow, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Name</Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>{name}</Text>
            </View>
          )}

          {contact && (
            <View style={[styles.summaryRow, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Contact</Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>{contact}</Text>
            </View>
          )}
        </View>

        <View style={[styles.noticeCard, { backgroundColor: colors.warning + '15', borderColor: colors.warning + '40' }]}>
          <Ionicons name="information-circle" size={20} color={colors.warning} />
          <Text style={[styles.noticeText, { color: colors.warning }]}>
            Payment integration is coming soon. Please tap "Complete Donation" to see alternative options.
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.editButton, { borderColor: colors.border }]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="create-outline" size={18} color={colors.text} />
            <Text style={[styles.editButtonText, { color: colors.text }]}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.completeButton, { backgroundColor: colors.primary }]}
            onPress={handleCompleteDonation}
          >
            <Ionicons name="checkmark-circle" size={20} color="#ffffff" />
            <Text style={styles.completeButtonText}>Complete Donation</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },

  summaryCard: {
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
  },

  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 24,
    gap: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  completeButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    gap: 8,
  },
  completeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
});