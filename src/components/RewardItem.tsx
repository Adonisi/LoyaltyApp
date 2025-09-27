import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Reward } from '../types/reward';

interface RewardItemProps {
  reward: Reward;
  isCollected: boolean;
  onCollect?: (reward: Reward) => void;
  showCollectButton?: boolean;
  collectedAt?: string;
}

const RewardItem: React.FC<RewardItemProps> = memo(({ 
  reward, 
  isCollected, 
  onCollect, 
  showCollectButton = true, 
  collectedAt 
}) => {
  const handleCollect = () => {
    if (!isCollected && onCollect) {
      onCollect(reward);
    }
  };

  // Helper function to strip HTML tags
  const stripHtmlTags = (html: string) => {
    return html.replace(/<[^>]*>/g, '');
  };

  // Helper function to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={[
      styles.container,
      isCollected && showCollectButton && styles.collectedOpacity
    ]}>
      <View style={styles.imageContainer}>
        {reward.pictures && reward.pictures.length > 0 && reward.pictures[0].image ? (
          <Image
            source={{ uri: reward.pictures[0].image }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.image, styles.placeholderImage]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.name, isCollected && showCollectButton && styles.collectedText]}>
          {reward.name}
        </Text>
        
        <Text style={[styles.points, isCollected && showCollectButton && styles.collectedText]}>
          {reward.needed_points} points
        </Text>
        
        {reward.description && (
          <Text style={[styles.description, isCollected && showCollectButton && styles.collectedText]}>
            {(() => {
              const cleanDescription = stripHtmlTags(reward.description);
              return cleanDescription.length > 50 
                ? `${cleanDescription.substring(0, 50)}...` 
                : cleanDescription;
            })()}
          </Text>
        )}
        
        {showCollectButton && !isCollected && (
          <TouchableOpacity style={styles.collectButton} onPress={handleCollect}>
            <Text style={styles.collectButtonText}>Collect</Text>
          </TouchableOpacity>
        )}
        
        {isCollected && (
          <View style={showCollectButton ? styles.collectedBadge : styles.collectedInfo}>
            <Text style={showCollectButton ? styles.collectedBadgeText : styles.collectedText}>
              {collectedAt ? `Collected on ${formatDate(collectedAt)}` : 'Collected'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
});

RewardItem.displayName = 'RewardItem';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  collectedOpacity: {
    opacity: 0.7,
  },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    alignSelf: 'center',
    marginVertical: 20,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  points: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#888',
    flex: 1,
  },
  collectButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  collectButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  collectedBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  collectedBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  collectedText: {
    color: '#999',
  },
  collectedInfo: {
    marginTop: 8,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  placeholderImage: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#999',
    fontSize: 12,
  },
});

export default RewardItem;
