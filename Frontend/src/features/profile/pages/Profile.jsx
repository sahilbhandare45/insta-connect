import { useState } from 'react'
import { useParams } from 'react-router'
import Nav from '../../shared/components/Nav'
import { useProfile } from '../hooks/useProfile'
import '../style/profile.scss'

const Profile = () => {
    const { username } = useParams()
    const [activeList, setActiveList] = useState(null)

    const {
        profile,
        profileLoading,
        profileError,
        posts,
        postsLoading,
        postsError,
        handleFollowUser,
        handleUnfollowUser,
        handleAcceptFollowRequest,
        handleRejectFollowRequest,
        followers,
        following,
        handleGetFollowers,
        handleGetFollowing
    } = useProfile(username)

    const openFollowers = () => {
        setActiveList('followers')
        handleGetFollowers(username)
    }

    const openFollowing = () => {
        setActiveList('following')
        handleGetFollowing(username)
    }

    const users = activeList === 'followers' ? followers : following

    return (
        <div
            className="profile-page"
        >
            <Nav />

            {profileLoading && <p className="profile-message">Loading profile...</p>}

            {profileError && (
                <p className="profile-message">
                    Error loading profile: {profileError.message}
                </p>
            )}

            {!profile && !profileLoading && (
                <p className="profile-message">No profile available.</p>
            )}

            {profile && !profileLoading && !profileError && (
                <main
                    className="profile-content"
                >
                    <section className="user-profile">
                        <div className="profile-main">
                            <div className="profile-image-wrapper">
                                <img
                                    src={profile.profileImage}
                                    alt={`${username}'s profile`}
                                />
                            </div>

                            <div className="profile-info">
                                <h1>{profile.username}</h1>
                                <p className="profile-bio">{profile.bio}</p>

                                <div className="profile-stats">
                                    <div>
                                        <strong>{profile.postsCount}</strong>
                                        <span>posts</span>
                                    </div>

                                    <div onClick={openFollowers}>
                                        <strong>{profile.followersCount}</strong>
                                        <span>followers</span>
                                    </div>

                                    <div onClick={openFollowing}>
                                        <strong>{profile.followingCount}</strong>
                                        <span>following</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {!profile.isOwnProfile && (
                            profile.followStatus === 'pending_received' ? (
                                <div className="profile-actions">
                                    <button onClick={() => handleAcceptFollowRequest(profile.username)}>
                                        Accept
                                    </button>
                                    <button onClick={() => handleRejectFollowRequest(profile.username)}>
                                        Reject
                                    </button>
                                </div>
                            ) : (
                                <div className="profile-actions">
                                    <button onClick={() => {
                                        if (profile.followStatus === 'accepted') {
                                            handleUnfollowUser(profile.username)
                                        } else if (profile.followStatus === 'none') {
                                            handleFollowUser(profile.username)
                                        }
                                    }}>
                                        {profile.followStatus === 'accepted'
                                            ? 'Unfollow'
                                            : profile.followStatus === 'pending_sent'
                                                ? 'Requested'
                                                : 'Follow'}
                                    </button>
                                </div>
                            )
                        )}
                    </section>

                    {activeList && (
                        <div className="list-overlay" onClick={() => setActiveList(null)}>
                            <div className="list-modal" onClick={event => event.stopPropagation()}>
                                <button className="list-close" onClick={() => setActiveList(null)}>
                                    ✕
                                </button>

                                <h2>
                                    {activeList === 'followers' ? 'Followers' : 'Following'}
                                </h2>

                                {!users && <p>Loading...</p>}
                                {users && users.length === 0 && <p>No users found.</p>}

                                {users?.map(user => (
                                    <div className="list-user" key={user._id}>
                                        <img src={user.profileImage} alt={user.username} />
                                        <span>{user.username}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <section className="user-posts">
                        {postsLoading && posts.length === 0 && (
                            <p className="profile-message">Loading posts...</p>
                        )}

                        {postsError && (
                            <p className="profile-message">
                                Error loading posts: {postsError.message}
                            </p>
                        )}

                        {!postsLoading && !postsError && posts.length === 0 && (
                            <p className="profile-message">No posts available.</p>
                        )}

                        {posts.length > 0 && (
                            <div className="posts-grid">
                                {posts.map(post => (
                                    <div className="posts-cards" key={post._id}>
                                        <img src={post.imgUrl} alt={`Post ${post._id}`} />
                                    </div>
                                ))}
                            </div>
                        )}

                        {postsLoading && posts.length > 0 && (
                            <p className="profile-message">Loading more posts...</p>
                        )}
                    </section>
                </main>
            )}
        </div>
    )
}

export default Profile