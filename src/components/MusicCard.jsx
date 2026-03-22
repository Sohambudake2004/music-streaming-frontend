import { usePlayer } from '../context/PlayerContext'

function MusicCard({ music }) {
    const { playSong, currentSong } = usePlayer()

    const isActive = currentSong?._id === music._id

    return (
        <div
            onClick={() => playSong(music)}
            className={`bg-zinc-800 p-4 rounded-lg cursor-pointer hover:bg-zinc-700 transition ${
                isActive ? 'border-2 border-green-500' : ''
            }`}
        >
            <div className="bg-zinc-600 w-full h-32 rounded-md mb-3 flex items-center justify-center">
                <span className="text-4xl">🎵</span>
            </div>
            <h3 className="text-white font-semibold truncate">{music.title}</h3>
            <p className="text-zinc-400 text-sm truncate">
                {music.artist?.username || 'Unknown Artist'}
            </p>
            {isActive && (
                <p className="text-green-500 text-xs mt-1">▶ Now Playing</p>
            )}
        </div>
    )
}

export default MusicCard