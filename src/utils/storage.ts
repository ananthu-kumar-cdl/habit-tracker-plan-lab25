import { Habit, User } from '../types/habit';

const HABITS_KEY = 'habits';
const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

export function loadHabits(): Habit[] {
  try {
    const data = localStorage.getItem(HABITS_KEY);
    if (!data) return [];
    return JSON.parse(data) as Habit[];
  } catch (error) {
    console.error('Error loading habits from localStorage:', error);
    return [];
  }
}

export function saveHabits(habits: Habit[]): void {
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habits to localStorage:', error);
  }
}

export function loadUsers(): User[] {
  try {
    const data = localStorage.getItem(USERS_KEY);
    if (!data) return [];
    return JSON.parse(data) as User[];
  } catch (error) {
    console.error('Error loading users from localStorage:', error);
    return [];
  }
}

export function saveUsers(users: User[]): void {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
  }
}

export function getCurrentUserId(): string | null {
  return localStorage.getItem(CURRENT_USER_KEY);
}

export function setCurrentUserId(userId: string): void {
  localStorage.setItem(CURRENT_USER_KEY, userId);
}

