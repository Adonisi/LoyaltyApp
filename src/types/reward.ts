export interface Picture {
  image: string;
  order: number;
  type: string | null;
}

export interface Reward {
  id: string;
  name: string;
  needed_points: number;
  pictures: Picture[];
  description?: string;
  isCollected?: boolean;
}

export interface CollectedReward {
  id: string;
  name: string;
  needed_points: number;
  pictures: Picture[];
  description?: string;
  collectedAt: string;
}

export interface RewardsApiResponse {
  results: Reward[];
  count: number;
  next?: string;
  previous?: string;
}
