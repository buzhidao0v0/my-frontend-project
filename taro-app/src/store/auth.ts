import { useState, useCallback } from 'react'
import Taro from '@tarojs/taro'

export type UserRole = 'student' | 'admin'

export interface UserInfo {
  name: string
  id: string
  major: string
  className: string
  role: UserRole
  title?: string
  department?: string
}

const ROLE_STORAGE_KEY = 'user_role'

const mockStudent: UserInfo = {
  name: '张三',
  id: '20210001',
  major: '计算机科学与技术',
  className: '计科2101',
  role: 'student',
}

const mockAdmin: UserInfo = {
  name: '李教授',
  id: 'T2021001',
  major: '计算机科学与技术',
  className: '',
  role: 'admin',
  title: '教授',
  department: '计算机学院',
}

export function getStoredRole(): UserRole {
  try {
    const role = Taro.getStorageSync(ROLE_STORAGE_KEY)
    if (role === 'admin' || role === 'student') return role
  } catch {
    // ignore
  }
  return 'student'
}

export function setStoredRole(role: UserRole) {
  try {
    Taro.setStorageSync(ROLE_STORAGE_KEY, role)
  } catch {
    // ignore
  }
}

export function getUserByRole(role: UserRole): UserInfo {
  return role === 'admin' ? mockAdmin : mockStudent
}

export function useRole(): {
  role: UserRole
  user: UserInfo
  toggleRole: () => void
  setRole: (r: UserRole) => void
} {
  const [role, setRoleState] = useState<UserRole>(getStoredRole)
  const user = getUserByRole(role)

  const setRole = useCallback((r: UserRole) => {
    setRoleState(r)
    setStoredRole(r)
  }, [])

  const toggleRole = useCallback(() => {
    setRole(role === 'student' ? 'admin' : 'student')
  }, [role, setRole])

  return { role, user, toggleRole, setRole }
}
