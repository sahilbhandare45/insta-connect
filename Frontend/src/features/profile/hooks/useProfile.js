import { useContext, useEffect, useRef } from 'react'
import { ProfileContext } from '../profile.context'

export const useProfile = (username) => {

    const { profile, profileLoading, profileError, handleGetProfile, posts, postsLoading, postsError, page, setPage, totalPages,hasMore,loadingMore, handleGetProfilePosts, handleResetProfilePosts, handleFollowUser, handleUnfollowUser, handleAcceptFollowRequest, handleRejectFollowRequest, followers, following, handleGetFollowers, handleGetFollowing } = useContext(ProfileContext)

    const previousUsernameRef = useRef(username)

    useEffect(() => {
        handleGetProfile(username)
    }, [handleGetProfile, username])

    useEffect(() => {
        if (previousUsernameRef.current !== username) {
            previousUsernameRef.current = username
            handleResetProfilePosts()
            setPage(1)
            handleGetProfilePosts(username, 1)
            return
        }

        handleGetProfilePosts(username, page)
    }, [username, page, handleGetProfilePosts, handleResetProfilePosts, setPage])

    useEffect(() => {
        const scrollHandler = () => {
            if(hasMore === true && loadingMore === false && postsLoading === false && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200) {
                setPage(prevPage => prevPage + 1)
        }
    }
    window.addEventListener('scroll',scrollHandler)

    return () => {
        window.removeEventListener('scroll',scrollHandler)
    }
    },[hasMore,loadingMore,postsLoading,setPage])
    

    return { profile, profileLoading, profileError, posts, postsLoading, postsError, page, setPage, totalPages, hasMore, loadingMore, handleFollowUser, handleUnfollowUser, handleAcceptFollowRequest, handleRejectFollowRequest, followers, following, handleGetFollowers, handleGetFollowing }
}