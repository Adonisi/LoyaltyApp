import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Reward, CollectedReward } from '../types/reward';

interface RewardState {
  collectedRewards: CollectedReward[];
  availableRewards: Reward[];
  loading: boolean;
  error: string | null;
}

const initialState: RewardState = {
  collectedRewards: [],
  availableRewards: [],
  loading: false,
  error: null,
};

const rewardSlice = createSlice({
  name: 'rewards',
  initialState,
  reducers: {
    collectReward: (state, action: PayloadAction<Reward>) => {
      const reward = action.payload;
      const collectedReward: CollectedReward = {
        ...reward,
        collectedAt: new Date().toISOString(),
      };
      
      // Check if reward is already collected
      const isAlreadyCollected = state.collectedRewards.some(
        (collected) => collected.id === reward.id
      );
      
      if (!isAlreadyCollected) {
        state.collectedRewards.push(collectedReward);
      }
    },
    setAvailableRewards: (state, action: PayloadAction<Reward[]>) => {
      // Remove duplicates by ID when setting rewards
      const uniqueRewards = action.payload.filter((reward, index, self) => 
        index === self.findIndex(r => r.id === reward.id)
      );
      state.availableRewards = uniqueRewards;
    },
    addMoreRewards: (state, action: PayloadAction<Reward[]>) => {
      // Filter out rewards that already exist to prevent duplicates
      const existingIds = new Set(state.availableRewards.map(reward => reward.id));
      const newRewards = action.payload.filter(reward => !existingIds.has(reward.id));
      state.availableRewards = [...state.availableRewards, ...newRewards];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  collectReward,
  setAvailableRewards,
  addMoreRewards,
  setLoading,
  setError,
  clearError,
} = rewardSlice.actions;

export default rewardSlice.reducer;
