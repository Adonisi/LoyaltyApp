import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LoyaltyInfo: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.infoCard}>
        <Text style={styles.title}>Treueprogramm</Text>
        <Text style={styles.description}>
          Sammeln Sie Punkte bei jedem Einkauf und tauschen Sie diese gegen tolle Belohnungen ein. 
          Je mehr Sie einkaufen, desto mehr Punkte erhalten Sie!
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    textAlign: 'center',
  },
  benefitsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  benefitItem: {
    alignItems: 'center',
    flex: 1,
  },
  benefitIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  benefitText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default LoyaltyInfo;
