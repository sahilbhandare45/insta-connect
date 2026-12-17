import { router } from './app.routes.jsx'
import { RouterProvider } from 'react-router'
import './features/shared/global.scss'
import {AuthProvider} from './features/auth/auth.context.jsx'
import { PostContextProvider } from './features/posts/post.context.jsx'
import { ProfileContextProvider } from './features/profile/profile.context.jsx'

function App() {
  return (
    <AuthProvider>
      <PostContextProvider>
        <ProfileContextProvider>
          <RouterProvider router={router} />
        </ProfileContextProvider>
      </PostContextProvider>
    </AuthProvider>
  )
}

export default App
