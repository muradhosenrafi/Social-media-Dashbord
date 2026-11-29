import { createSlice } from '@reduxjs/toolkit'

function cachedAdmin() {
  try {
    const cached = JSON.parse(localStorage.getItem('datenexa-admin-profile') || 'null')
    return cached?.role === 'admin' ? withSavedAdminPreferences(cached) : null
  } catch { return null }
}

export function withSavedAdminPreferences(user) {
  try {
    const preferences = JSON.parse(localStorage.getItem('datenexa-admin-preferences') || 'null')
    return preferences?.email === user?.email ? { ...user, ...preferences } : user
  } catch { return user }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: cachedAdmin(), status: 'checking' },
  reducers: {
    setChecking(state) { state.status = 'checking' },
    setAdmin(state, action) { state.user = action.payload; state.status = 'ready' },
    updateAdminProfile(state, action) { if (state.user) state.user = { ...state.user, ...action.payload } },
    clearAdmin(state) { state.user = null; state.status = 'ready' },
  },
})

export const { setChecking, setAdmin, updateAdminProfile, clearAdmin } = authSlice.actions
export default authSlice.reducer
