import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, registerUser, logoutUser, getMe } from '../services/auth.service'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)  // ← new

    // runs once when app loads
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getMe()
                setUser(response.user)
            } catch (err) {
                setUser(null)
            } finally {
                setLoading(false)
            }
        }
        fetchUser()
    }, [])

    const login = async (data) => {
        const response = await loginUser(data)
        setUser(response.user)
        return response
    }

    const register = async (data) => {
        const response = await registerUser(data)
        setUser(response.user)
        return response
    }

    const logout = async () => {
        await logoutUser()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
