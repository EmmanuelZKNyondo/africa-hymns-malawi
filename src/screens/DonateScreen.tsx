import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NavbarHeader } from '@/components/NavbarHeader';
import { useTheme } from '@/utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<HomeStackParamList, 'Donate'>;

const PRESET_AMOUNTS = [500, 1000, 2000, 5000, 10000, 20000];

export const DonateScreen: React.FC<Props> = ({ navigation }) => {
  const colors = useTheme();
  const [donorType, setDonorType] = useState<'anonymous' | 'named'>('anonymous');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');

  const handleContinue = useCallback(() => {
    const amount = customAmount ? parseInt(customAmount) : selectedAmount;
    
    if (!amount || amount <= 0) {
      Alert.alert('Invalid Amount', 'Please select or enter a valid donation amount.');
      return;
    }

    if (donorType === 'named') {
      navigation.navigate('DonateDetails', { amount, donorType });
    } else {
      navigation.navigate('DonateConfirm', { amount, donorType });
    }
  }, [customAmount, selectedAmount, donorType, navigation]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <NavbarHeader
        title="Support Us"
        showBack={true}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.messageCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="heart" size={48} color={colors.error} style={styles.heartIcon} />
          <Text style={[styles.messageTitle, { color: colors.text }]}>Give from the Heart</Text>
          <Text style={[styles.messageText, { color: colors.textSecondary }]}>
            "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
          </Text>
          <Text style={[styles.messageRef, { color: colors.textTertiary }]}>— 2 Corinthians 9:7</Text>
          <Text style={[styles.noteText, { color: colors.textTertiary }]}>
            Your generous support helps us maintain and grow this ministry. Every contribution, no matter the size, makes a difference.
          </Text>
          <View style={[styles.comingSoonBadge, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="information-circle" size={14} color={colors.primary} />
            <Text style={[styles.comingSoonText, { color: colors.primary }]}>
              PayChangu integration coming soon
            </Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>How would you like to give?</Text>
          <View style={styles.donorTypeRow}>
            <TouchableOpacity
              style={[
                styles.donorTypeButton,
                { backgroundColor: colors.chipBg, borderColor: colors.border },
                donorType === 'anonymous' && { backgroundColor: colors.primary, borderColor: colors.primary }
              ]}
              onPress={() => setDonorType('anonymous')}
            >
              <Ionicons 
                name="person-circle-outline" 
                size={20} 
                color={donorType === 'anonymous' ? '#ffffff' : colors.textSecondary} 
              />
              <Text style={[
                styles.donorTypeText,
                { color: colors.chipText },
                donorType === 'anonymous' && { color: '#ffffff' }
              ]}>
                Anonymous
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.donorTypeButton,
                { backgroundColor: colors.chipBg, borderColor: colors.border },
                donorType === 'named' && { backgroundColor: colors.primary, borderColor: colors.primary }
              ]}
              onPress={() => setDonorType('named')}
            >
              <Ionicons 
                name="person" 
                size={20} 
                color={donorType === 'named' ? '#ffffff' : colors.textSecondary} 
              />
              <Text style={[
                styles.donorTypeText,
                { color: colors.chipText },
                donorType === 'named' && { color: '#ffffff' }
              ]}>
                With My Name
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Amount (MWK)</Text>
          <View style={styles.amountGrid}>
            {PRESET_AMOUNTS.map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.amountButton,
                  { backgroundColor: colors.chipBg, borderColor: colors.border },
                  selectedAmount === amount && !customAmount && { backgroundColor: colors.primary, borderColor: colors.primary }
                ]}
                onPress={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
              >
                <Text style={[
                  styles.amountText,
                  { color: colors.chipText },
                  selectedAmount === amount && !customAmount && { color: '#ffffff' }
                ]}>
                  {amount.toLocaleString()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={[styles.customAmountContainer, { borderColor: colors.border, backgroundColor: colors.chipBg }]}>
            <Text style={[styles.customAmountLabel, { color: colors.textSecondary }]}>Custom:</Text>
            <TextInput
              style={[styles.customAmountInput, { color: colors.text }]}
              value={customAmount}
              onChangeText={(text) => {
                setCustomAmount(text);
                if (text) setSelectedAmount(null);
              }}
              placeholder="Enter amount"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
            <Text style={[styles.currencyLabel, { color: colors.textTertiary }]}>MWK</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.continueButton, { backgroundColor: colors.primary }]}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
          <Ionicons name="arrow-forward" size={20} color="#ffffff" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  
  messageCard: {
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
    alignItems: 'center',
  },
  heartIcon: { marginBottom: 12 },
  messageTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  messageRef: {
    fontSize: 12,
    marginBottom: 16,
  },
  noteText: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 12,
  },
  comingSoonBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  comingSoonText: {
    fontSize: 12,
    fontWeight: '600',
  },

  section: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
  },

  donorTypeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  donorTypeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
  },
  donorTypeText: {
    fontSize: 14,
    fontWeight: '600',
  },

  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  amountButton: {
    width: '30%',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  amountText: {
    fontSize: 14,
    fontWeight: '600',
  },

  customAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  customAmountLabel: {
    fontSize: 13,
    marginRight: 8,
  },
  customAmountInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 12,
  },
  currencyLabel: {
    fontSize: 13,
    fontWeight: '600',
  },

  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    gap: 8,
    marginTop: 8,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});