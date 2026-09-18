import {
  User,
  WasteReport,
  CollectorProfile,
  RewardTransaction,
  AvailableRewardItem,
  AppNotification,
  AdminAnalyticsData,
  WasteCategoryType,
  UrgencyLevel,
} from '../types';

const API_BASE = '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('econepal_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'An API request error occurred.');
  }
  return data.data;
}

export const api = {
  // Auth
  async register(payload: {
    name: string;
    email: string;
    password: string;
    role?: string;
    phone?: string;
    wardNumber?: number;
    municipality?: string;
  }): Promise<{ user: User; token: string }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  async googleAuth(payload: {
    googleId?: string;
    email: string;
    name: string;
    avatarUrl?: string;
  }): Promise<{ user: User; token: string }> {
    const res = await fetch(`${API_BASE}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async getMe(): Promise<{ user: User }> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  // Reports
  async getReports(params?: {
    status?: string;
    wasteCategory?: string;
    urgency?: string;
    wardNumber?: number;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    reports: WasteReport[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.wasteCategory) query.set('wasteCategory', params.wasteCategory);
    if (params?.urgency) query.set('urgency', params.urgency);
    if (params?.wardNumber) query.set('wardNumber', String(params.wardNumber));
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));

    const res = await fetch(`${API_BASE}/reports?${query.toString()}`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async getReportById(id: string): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/reports/${id}`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async createReport(payload: {
    wasteCategory: WasteCategoryType;
    description: string;
    imageUrl: string;
    urgency: UrgencyLevel;
    location: {
      latitude: number;
      longitude: number;
      address: string;
      wardNumber?: number;
      municipality?: string;
      landmark?: string;
    };
  }): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/reports`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async verifyReport(id: string, notes?: string, urgencyOverride?: UrgencyLevel): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/reports/${id}/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify({ notes, urgencyOverride }),
    });
    return handleResponse(res);
  },

  async rejectReport(id: string, reason: string): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/reports/${id}/reject`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify({ reason }),
    });
    return handleResponse(res);
  },

  async assignCollector(id: string, collectorProfileId: string, notes?: string): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/reports/${id}/assign`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify({ collectorProfileId, notes }),
    });
    return handleResponse(res);
  },

  async cancelReport(id: string, reason?: string): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/reports/${id}/cancel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify({ reason }),
    });
    return handleResponse(res);
  },

  // Collectors
  async getCollectors(): Promise<CollectorProfile[]> {
    const res = await fetch(`${API_BASE}/collectors`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async getCollectorProfile(): Promise<CollectorProfile> {
    const res = await fetch(`${API_BASE}/collectors/me/profile`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async getCollectorTasks(group?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'): Promise<WasteReport[]> {
    const query = group ? `?group=${group}` : '';
    const res = await fetch(`${API_BASE}/collectors/tasks${query}`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async acceptTask(id: string): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/collectors/tasks/${id}/accept`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async startRoute(id: string): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/collectors/tasks/${id}/start`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async completeTask(
    id: string,
    payload: { proofImageUrl: string; remarks: string; collectedWeightKg?: number }
  ): Promise<WasteReport> {
    const res = await fetch(`${API_BASE}/collectors/tasks/${id}/complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async updateCollectorLocation(latitude: number, longitude: number): Promise<void> {
    await fetch(`${API_BASE}/collectors/location`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify({ latitude, longitude }),
    });
  },

  // Rewards
  async getRewardSummary(): Promise<{
    currentPoints: number;
    history: RewardTransaction[];
    availableCatalog: AvailableRewardItem[];
  }> {
    const res = await fetch(`${API_BASE}/rewards`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async redeemReward(rewardItemId: string): Promise<{
    transaction: RewardTransaction;
    voucherCode: string;
    newBalance: number;
  }> {
    const res = await fetch(`${API_BASE}/rewards/redeem`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify({ rewardItemId }),
    });
    return handleResponse(res);
  },

  // Notifications
  async getNotifications(): Promise<AppNotification[]> {
    const res = await fetch(`${API_BASE}/notifications`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async markNotificationRead(id: string): Promise<void> {
    await fetch(`${API_BASE}/notifications/${id}/read`, {
      method: 'PATCH',
      headers: { ...getAuthHeader() },
    });
  },

  async markAllNotificationsRead(): Promise<void> {
    await fetch(`${API_BASE}/notifications/read-all`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
    });
  },

  // Admin
  async getAdminAnalytics(): Promise<AdminAnalyticsData> {
    const res = await fetch(`${API_BASE}/admin/analytics`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse(res);
  },

  async updateSettings(settings: Partial<AdminAnalyticsData['settings']>): Promise<any> {
    const res = await fetch(`${API_BASE}/admin/settings`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(settings),
    });
    return handleResponse(res);
  },
};
