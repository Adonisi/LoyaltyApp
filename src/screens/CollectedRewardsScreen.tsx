import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import RewardItem from '../components/RewardItem';
import PointsSummary from '../components/PointsSummary';
import LoyaltyInfo from '../components/LoyaltyInfo';
import { CollectedReward } from '../types/reward';

const CollectedRewardsScreen: React.FC = () => {
  const { collectedRewards } = useSelector((state: RootState) => state.rewards);

  const renderItem = useCallback(({ item, index }: { item: CollectedReward; index: number }) => {
    const isLastItem = index === collectedRewards.length - 1;
    return (
      <View style={isLastItem ? styles.lastItemContainer : null}>
        <RewardItem 
          reward={item} 
          isCollected={true} 
          showCollectButton={false}
          collectedAt={item.collectedAt}
        />
      </View>
    );
  }, [collectedRewards.length]);

  const keyExtractor = useCallback((item: CollectedReward) => item.id, []);

  const renderEmpty = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Noch keine gesammelten Belohnungen</Text>
      <Text style={styles.emptySubtext}>
        Beginne mit dem Sammeln von Belohnungen im Verfügbare Tab!
      </Text>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <LoyaltyInfo />
      <PointsSummary />
      <FlatList
        data={collectedRewards}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={renderEmpty}
        removeClippedSubviews={false}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        updateCellsBatchingPeriod={50}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 16,
    backgroundColor: '#f5f5f5',
  },
  lastItemContainer: {
    marginBottom: 90,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
});

export default CollectedRewardsScreen;
