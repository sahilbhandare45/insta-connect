import { useState, useEffect, useCallback } from 'react'
import { getProfile } from '../services/profile.api'

export const useProfile = (username) => {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    
    const handleGetProfile = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await getProfile(username)
            setProfile(data.profile)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    },[username])

    useEffect(() => {
        handleGetProfile()
    },[handleGetProfile])

    return { profile, loading, error, handleGetProfile }
}