
import { createContext, useCallback, useState } from 'react'
import { useRef } from 'react'
import { getProfile, getProfilePosts, getProfileFollowers, getProfileFollowing } from './services/profile.api'
import { followUser, unfollowUser, acceptFollowRequest, rejectFollowRequest } from './services/user.api'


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

    const [followers, setFollowers] = useState(null)
    const [following, setFollowing] = useState(null)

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

    const handleFollowUser = useCallback(async (username) => {
        try {
            await followUser(username)
            setProfile(prev => ({ ...prev, followStatus: 'pending_sent' }))
        } catch (error) {
            console.error('Error following user:', error)
        }
    }, [])

    const handleUnfollowUser = useCallback(async (username) => {
        try {
            await unfollowUser(username)
            setProfile(prev => ({ ...prev, followStatus: 'none' }))
        } catch (error) {
            console.error('Error unfollowing user:', error)
        }
    }, [])

    const handleAcceptFollowRequest = useCallback(async (username) => {
        try {
            await acceptFollowRequest(username)
            setProfile(prev => ({ ...prev, followStatus: 'accepted' }))
        } catch (error) {
            console.error('Error accepting follow request:', error)
        }
    }, [])

    const handleRejectFollowRequest = useCallback(async (username) => {
        try {
            await rejectFollowRequest(username)
            setProfile(prev => ({ ...prev, followStatus: 'none' }))
        } catch (error) {
            console.error('Error rejecting follow request:', error)
        }
    }, [])


    const handleGetFollowers = useCallback(async (username) => {
        try {
            const data = await getProfileFollowers(username)
            setFollowers(data.followers)
        } catch (error) {
            console.error('Error getting profile followers:', error)
        }
    }, [])

    const handleGetFollowing = useCallback(async (username) => {
        try {
            const data = await getProfileFollowing(username)
            setFollowing(data.following)
        } catch (error) {
            console.error('Error getting profile following:', error)
        }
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
                handleResetProfilePosts,
                handleFollowUser,
                handleUnfollowUser,
                handleAcceptFollowRequest,
                handleRejectFollowRequest,
                followers,
                following,
                handleGetFollowers,
                handleGetFollowing
            }}
        >
            {children}
        </ProfileContext.Provider>
    )
}
