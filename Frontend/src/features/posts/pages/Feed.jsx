import React, { useEffect } from 'react'
import '../style/feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost.js'
import Nav from '../../shared/components/Nav.jsx'

const Feed = () => {

  const {feed, handleGetFeed, loading, handleLike, handleUnlike} = usePost()

  useEffect(()=>{
    handleGetFeed()
  },[])

  if(loading || !feed){
    return (<main><h1>Feed is Loading...</h1></main>)
  }

  console.log(feed)
  
  return (
    <main className='feed-page'>
      <Nav />
        <div className="feed">
            <div className="posts">
               {feed.map(post=>{
                return <Post  key={post._id} user={post.user} post={post} handleLike={handleLike} handleUnlike={handleUnlike} loading={loading}/>
               })}
            </div>
        </div>
    </main>
  )
}

export default Feed