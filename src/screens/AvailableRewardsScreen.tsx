import React, { useCallback, useEffect, useMemo } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { collectReward, setAvailableRewards, addMoreRewards, setLoading, setError } from '../store/rewardSlice';
import { fetchRewards } from '../services/rewardsApi';
import RewardItem from '../components/RewardItem';
import LoyaltySlider from '../components/LoyaltySlider';
import PointsSummary from '../components/PointsSummary';
import { Reward } from '../types/reward';

const AvailableRewardsScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { availableRewards, collectedRewards, loading, error } = useSelector(
    (state: RootState) => state.rewards
  );

  const [page, setPage] = React.useState(1);
  const [refreshing, setRefreshing] = React.useState(false);
  const [hasMoreData, setHasMoreData] = React.useState(true);

  const collectedRewardIds = useMemo(
    () => new Set(collectedRewards.map(reward => reward.id)),
    [collectedRewards]
  );

  const handleCollect = useCallback((reward: Reward) => {
    dispatch(collectReward(reward));
  }, [dispatch]);

  const renderItem = useCallback(({ item, index }: { item: Reward; index: number }) => {
    const isCollected = collectedRewardIds.has(item.id);
    const isLastItem = index === availableRewards.length - 1;
    return (
      <View style={isLastItem ? styles.lastItemContainer : null}>
        <RewardItem
          reward={item}
          isCollected={isCollected}
          onCollect={handleCollect}
        />
      </View>
    );
  }, [collectedRewardIds, handleCollect, availableRewards.length]);

  const keyExtractor = useCallback((item: Reward) => item.id, []);

  const loadRewards = useCallback(async (pageNum: number, isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        dispatch(setLoading(true));
      }
      
      dispatch(setError(null));
      
      const response = await fetchRewards(pageNum, 10);
      
      if (isRefresh || pageNum === 1) {
        dispatch(setAvailableRewards(response.results));
        setPage(1);
      } else {
        dispatch(addMoreRewards(response.results));
      }
      
      setHasMoreData(!!response.next);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch rewards';
      dispatch(setError(errorMessage));
      Alert.alert('Error', errorMessage);
    } finally {
      dispatch(setLoading(false));
      setRefreshing(false);
    }
  }, [dispatch]);

  const onRefresh = useCallback(() => {
    loadRewards(1, true);
  }, [loadRewards]);

  const loadMore = useCallback(() => {
    if (!loading && hasMoreData) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadRewards(nextPage);
    }
  }, [loading, hasMoreData, page, loadRewards]);

  useEffect(() => {
    loadRewards(1);
  }, [loadRewards]);

  const renderFooter = useCallback(() => {
    if (!loading) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#007AFF" />
      </View>
    );
  }, [loading]);

  const renderEmpty = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No rewards available</Text>
    </View>
  ), []);

  if (error && availableRewards.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.retryText} onPress={() => loadRewards(1)}>
          Tap to retry
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LoyaltySlider />
      <PointsSummary />
      <FlatList
        data={availableRewards}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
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
    backgroundColor: '#f5f5f5',
  },
  lastItemContainer: {
    marginBottom: 90,
  },
  footerLoader: {
    padding: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#ff4444',
    textAlign: 'center',
    marginBottom: 10,
  },
  retryText: {
    fontSize: 16,
    color: '#007AFF',
    textAlign: 'center',
  },
});

export default AvailableRewardsScreen;
