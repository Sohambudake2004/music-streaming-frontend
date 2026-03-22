import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await logout()
            toast.success('Logged out successfully!')
            navigate('/login')
        } catch (err) {
            toast.error('Logout failed')
        }
    }

    return (
        <nav className="bg-zinc-900 px-6 py-4 flex items-center justify-between">
            <h1 className="text-white text-xl font-bold">
                🎵 Music Streaming
            </h1>
            <div className="flex items-center gap-4">
                <span className="text-zinc-400 text-sm">
                    Hello, {user?.username}
                </span>
                {user?.role === 'artist' && (
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="bg-zinc-700 text-white px-4 py-2 rounded-full text-sm hover:bg-zinc-600 transition"
                    >
                        Dashboard
                    </button>
                )}
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-full text-sm hover:bg-red-400 transition"
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar