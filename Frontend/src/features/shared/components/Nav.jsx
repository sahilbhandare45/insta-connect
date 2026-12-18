
import React, { useState } from 'react'
import '../nav.scss'
import { useNavigate } from 'react-router'

const Nav = () => {
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const handleCreatePost = () => {
        setMenuOpen(false)
        navigate('/create-post')
    }

    return (
        <nav className="nav-bar">
            <p>Insta-Connect</p>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
                <button
                    onClick={handleCreatePost}
                    className="button primary-button"
                >
                    Create Post
                </button>
            </div>
        </nav>
    )
}

export default Nav
