import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  onSnapshot,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  createdAt: Timestamp;
  lastLogin: Timestamp;
}

export interface Assessment {
  id: string;
  userId: string;
  name: string;
  score: number;
  status: string;
  color: string;
  completedAt: Timestamp;
  notes?: string;
}

export interface Activity {
  id: string;
  userId: string;
  time: string;
  activity: string;
  status: 'completed' | 'upcoming' | 'missed';
  date: string;
  createdAt: Timestamp;
}

export interface OverviewStats {
  userId: string;
  totalSessions: number;
  weeklyGoals: number;
  completedGoals: number;
  progressScore: number;
  lastUpdated: Timestamp;
}

// User Profile Functions
export const createUserProfile = async (uid: string, email: string) => {
  const userRef = doc(db, 'users', uid);
  const userData: UserProfile = {
    uid,
    email,
    createdAt: Timestamp.now(),
    lastLogin: Timestamp.now()
  };
  
  await setDoc(userRef, userData);
  return userData;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    return userSnap.data() as UserProfile;
  }
  return null;
};

export const updateLastLogin = async (uid: string) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    lastLogin: Timestamp.now()
  });
};

// Assessment Functions
export const getUserAssessments = (uid: string, callback: (assessments: Assessment[]) => void) => {
  const assessmentsRef = collection(db, 'assessments');
  const q = query(
    assessmentsRef,
    where('userId', '==', uid)
  );
  
  return onSnapshot(q, (snapshot) => {
    const assessments = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Assessment[];
    
    // Sort assessments by completedAt in descending order on the client side
    assessments.sort((a, b) => b.completedAt.toMillis() - a.completedAt.toMillis());
    
    callback(assessments);
  });
};

export const createDefaultAssessments = async (uid: string) => {
  const defaultAssessments = [
    {
      userId: uid,
      name: 'Social Communication',
      score: 78,
      status: 'Improving',
      color: 'green',
      completedAt: Timestamp.now(),
      notes: 'Showing good progress in verbal communication'
    },
    {
      userId: uid,
      name: 'Sensory Processing',
      score: 65,
      status: 'Stable',
      color: 'blue',
      completedAt: Timestamp.now(),
      notes: 'Managing sensory inputs well'
    },
    {
      userId: uid,
      name: 'Behavioral Patterns',
      score: 82,
      status: 'Excellent',
      color: 'green',
      completedAt: Timestamp.now(),
      notes: 'Consistent positive behavioral patterns'
    },
    {
      userId: uid,
      name: 'Learning Adaptation',
      score: 71,
      status: 'Good',
      color: 'yellow',
      completedAt: Timestamp.now(),
      notes: 'Adapting well to new learning environments'
    }
  ];

  const promises = defaultAssessments.map(assessment => {
    const assessmentRef = doc(collection(db, 'assessments'));
    return setDoc(assessmentRef, assessment);
  });

  await Promise.all(promises);
};

// Activity Functions
export const getUserActivities = (uid: string, date: string, callback: (activities: Activity[]) => void) => {
  const activitiesRef = collection(db, 'activities');
  const q = query(activitiesRef, where('userId', '==', uid));
  
  return onSnapshot(q, (snapshot) => {
    const allActivities = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Activity[];
    
    // Filter by date and sort by time on the client side
    const filteredActivities = allActivities
      .filter(activity => activity.date === date)
      .sort((a, b) => a.time.localeCompare(b.time));
    
    callback(filteredActivities);
  });
};

export const createDefaultActivities = async (uid: string) => {
  const today = new Date().toISOString().split('T')[0];
  const defaultActivities = [
    {
      userId: uid,
      time: '9:00 AM',
      activity: 'Morning Routine Practice',
      status: 'completed' as const,
      date: today,
      createdAt: Timestamp.now()
    },
    {
      userId: uid,
      time: '11:30 AM',
      activity: 'Social Skills Session',
      status: 'completed' as const,
      date: today,
      createdAt: Timestamp.now()
    },
    {
      userId: uid,
      time: '2:00 PM',
      activity: 'Sensory Break',
      status: 'upcoming' as const,
      date: today,
      createdAt: Timestamp.now()
    },
    {
      userId: uid,
      time: '4:00 PM',
      activity: 'Creative Expression',
      status: 'upcoming' as const,
      date: today,
      createdAt: Timestamp.now()
    }
  ];

  const promises = defaultActivities.map(activity => {
    const activityRef = doc(collection(db, 'activities'));
    return setDoc(activityRef, activity);
  });

  await Promise.all(promises);
};

// Overview Stats Functions
export const getUserOverviewStats = (uid: string, callback: (stats: OverviewStats | null) => void) => {
  const statsRef = doc(db, 'overviewStats', uid);
  
  return onSnapshot(statsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.data() as OverviewStats);
    } else {
      callback(null);
    }
  });
};

export const createDefaultOverviewStats = async (uid: string) => {
  const statsRef = doc(db, 'overviewStats', uid);
  const defaultStats: OverviewStats = {
    userId: uid,
    totalSessions: 47,
    weeklyGoals: 8,
    completedGoals: 6,
    progressScore: 85,
    lastUpdated: Timestamp.now()
  };

  await setDoc(statsRef, defaultStats);
  return defaultStats;
};

export const updateOverviewStats = async (uid: string, updates: Partial<OverviewStats>) => {
  const statsRef = doc(db, 'overviewStats', uid);
  await updateDoc(statsRef, {
    ...updates,
    lastUpdated: Timestamp.now()
  });
};

// Initialize user data when they first sign up
export const initializeUserData = async (uid: string, email: string) => {
  try {
    // Create user profile
    await createUserProfile(uid, email);
    
    // Create default assessments
    await createDefaultAssessments(uid);
    
    // Create default activities
    await createDefaultActivities(uid);
    
    // Create default overview stats
    await createDefaultOverviewStats(uid);
    
    console.log('User data initialized successfully');
  } catch (error) {
    console.error('Error initializing user data:', error);
    throw error;
  }
};