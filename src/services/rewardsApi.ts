import { RewardsApiResponse, Reward } from '../types/reward';

const API_BASE_URL = 'https://staging.helloagain.at/api/v1/clients/5189/bounties/';

export const fetchRewards = async (page: number = 1, limit: number = 10): Promise<RewardsApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}?limit=${limit}&page=${page}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Filter out rewards without images and with null amounts
    const filteredResults = data.results?.filter((reward: Reward) => 
      reward.pictures && reward.pictures.length > 0 && reward.pictures[0].image &&
      reward.amount !== null
    ) || [];
    
    return {
      ...data,
      results: filteredResults,
    };
  } catch (error) {
    console.error('Error fetching rewards:', error);
    throw error;
  }
};

export const fetchRewardById = async (id: string): Promise<Reward> => {
  try {
    const response = await fetch(`${API_BASE_URL}${id}/`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching reward by ID:', error);
    throw error;
  }
};
