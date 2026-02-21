import { create } from 'zustand'

interface UserState {
  userId: string | null
  email: string | null
  fullName: string | null
  credits: number
  setUser: (user: {
    userId: string
    email: string
    fullName: string
    credits: number
  }) => void
  setCredits: (credits: number) => void
  clearUser: () => void
}

export const useUserStore = create<UserState>((set) => ({
  userId: null,
  email: null,
  fullName: null,
  credits: 0,

  setUser: ({ userId, email, fullName, credits }) =>
    set({ userId, email, fullName, credits }),

  setCredits: (credits) => set({ credits }),

  clearUser: () =>
    set({ userId: null, email: null, fullName: null, credits: 0 }),
}))
