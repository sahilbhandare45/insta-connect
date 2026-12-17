
import { useParams } from 'react-router'
import Nav from '../../shared/components/Nav'
import { useProfile } from '../hooks/useProfile'
import '../style/profile.scss'

const Profile = () => {
    const { username } = useParams()

    const {
        profile,
        profileLoading,
        profileError,
        posts,
        postsLoading,
        postsError
    } = useProfile(username)

    return (
        <div className="profile-page">
            <Nav />

            {profileLoading && (
                <p className="profile-message">Loading profile...</p>
            )}

            {profileError && (
                <p className="profile-message">
                    Error loading profile: {profileError.message}
                </p>
            )}

            {!profile && !profileLoading && (
                <p className="profile-message">No profile available.</p>
            )}

            {profile && !profileLoading && !profileError && (
                <main className="profile-content">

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

                                <p className="profile-bio">
                                    {profile.bio}
                                </p>

                                <div className="profile-stats">
                                    <div>
                                        <strong>{profile.postsCount}</strong>
                                        <span>posts</span>
                                    </div>

                                    <div>
                                        <strong>{profile.followersCount}</strong>
                                        <span>followers</span>
                                    </div>

                                    <div>
                                        <strong>{profile.followingCount}</strong>
                                        <span>following</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {!profile.isOwnProfile && (
                            <div className="profile-actions">
                                <div className="follow-button">
                                    {profile.followStatus === 'accepted'
                                        ? 'Following'
                                        : profile.followStatus === 'pending_sent'
                                            ? 'Requested'
                                            : 'Follow'}
                                </div>
                            </div>
                        )}
                    </section>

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
                            <p className="profile-message">
                                No posts available.
                            </p>
                        )}

                        {posts.length > 0 && (
                            <div className="posts-grid">
                                {posts.map(post => (
                                    <div className="posts-cards" key={post._id}>
                                        <img
                                            src={post.imgUrl}
                                            alt={`Post ${post._id}`}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        {postsLoading && posts.length > 0 && (
                            <p className="profile-message">
                                Loading more posts...
                            </p>
                        )}
                    </section>

                </main>
            )}
        </div>
    )
}

export default Profile
