
import { createContext, useCallback, useState } from 'react'
import { useRef } from 'react'
import { getProfile, getProfilePosts } from './services/profile.api'

export const ProfileContext = createContext()

export const ProfileContextProvider = ({ children }) => {

    const postsRequestIdRef = useRef(0)

    const [profile, setProfile] = useState(null)
    const [profileLoading, setProfileLoading] = useState(false)
    const [profileError, setProfileError] = useState(null)

    const [posts, setPosts] = useState([])
    const [postsLoading, setPostsLoading] = useState(false)
    const [postsError, setPostsError] = useState(null)
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(0)

    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMore, setHasMore] = useState(true)

    const handleGetProfile = useCallback(async (username) => {
        try {
            setProfileLoading(true)
            setProfileError(null)

            const data = await getProfile(username)
            setProfile(data.profile)

        } catch (error) {
            setProfileError(error)
        } finally {
            setProfileLoading(false)
        }
    }, [])

    const handleGetProfilePosts = useCallback(async (username, requestPage) => {
        const requestId = ++postsRequestIdRef.current

        try {
            if (requestPage === 1) {
                setPostsLoading(true)
            } else {
                setLoadingMore(true)
            }

            setPostsError(null)

            const data = await getProfilePosts(username, requestPage, 12)

            // Ignore outdated responses
            if (requestId !== postsRequestIdRef.current) return

            if (requestPage === 1) {
                setPosts(data.posts)
            } else {
                setPosts(prevPosts => [...prevPosts, ...data.posts])
            }

            setHasMore(requestPage < data.totalPages)
            setTotalPages(data.totalPages)

        } catch (error) {
            if (requestId === postsRequestIdRef.current) {
                setPostsError(error)
            }
        } finally {
            if (requestId === postsRequestIdRef.current) {
                setPostsLoading(false)
                setLoadingMore(false)
            }
        }
    }, [])

    const handleResetProfilePosts = useCallback(() => {
        postsRequestIdRef.current++

        setPosts([])
        setPage(1)
        setTotalPages(0)
        setHasMore(true)
        setPostsError(null)
        setPostsLoading(false)
        setLoadingMore(false)
    }, [])

    return (
        <ProfileContext.Provider
            value={{
                profile,
                setProfile,
                profileLoading,
                setProfileLoading,
                profileError,
                setProfileError,
                posts,
                setPosts,
                postsLoading,
                setPostsLoading,
                postsError,
                setPostsError,
                page,
                setPage,
                totalPages,
                setTotalPages,
                loadingMore,
                setLoadingMore,
                hasMore,
                setHasMore,
                handleGetProfile,
                handleGetProfilePosts,
                handleResetProfilePosts
            }}
        >
            {children}
        </ProfileContext.Provider>
    )
}
