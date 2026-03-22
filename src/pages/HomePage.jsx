import { useState, useEffect } from 'react'
import { getAllMusics } from '../services/music.service'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import MusicCard from '../components/MusicCard'

function HomePage() {
    const [musics, setMusics] = useState([])
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()

    useEffect(() => {
        const fetchMusics = async () => {
            try {
                const response = await getAllMusics()
                setMusics(response.musics)
            } catch (err) {
                console.error('Failed to fetch musics', err)
            } finally {
                setLoading(false)
            }
        }
        fetchMusics()
    }, [])

    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="p-6">
                <h2 className="text-white text-2xl font-bold mb-6">
                    All Songs
                </h2>
                {loading ? (
                    <p className="text-zinc-400">Loading songs...</p>
                ) : musics.length === 0 ? (
                    <p className="text-zinc-400">No songs yet!</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {musics.map((music) => (
                            <MusicCard key={music._id} music={music} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default HomePage