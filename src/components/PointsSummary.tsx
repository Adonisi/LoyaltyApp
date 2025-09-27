import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const PointsSummary: React.FC = () => {
  const { collectedRewards } = useSelector((state: RootState) => state.rewards);
  
  // Calculate total points collected
  const totalPoints = collectedRewards.reduce((sum, reward) => sum + reward.needed_points, 0);
  
  return (
    <View style={styles.container}>
      <View style={styles.pointsCard}>
        <View style={styles.pointsInfo}>
          <Text style={styles.pointsLabel}>Gesammelte Punkte</Text>
          <Text style={styles.pointsValue}>{totalPoints}</Text>
        </View>
        <View style={styles.rewardsInfo}>
          <Text style={styles.rewardsLabel}>Belohnungen erhalten</Text>
          <Text style={styles.rewardsValue}>{collectedRewards.length}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  pointsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pointsInfo: {
    alignItems: 'center',
    flex: 1,
  },
  pointsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  pointsValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  rewardsInfo: {
    alignItems: 'center',
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: '#e0e0e0',
  },
  rewardsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  rewardsValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default PointsSummary;
