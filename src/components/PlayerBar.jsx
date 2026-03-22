import { useEffect, useRef, useState } from 'react'
import { usePlayer } from '../context/PlayerContext'

function PlayerBar() {
    const { currentSong, isPlaying, togglePlay, stopSong } = usePlayer()
    const audioRef = useRef(null)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (!audioRef.current) return

        if (isPlaying) {
            audioRef.current.play()
        } else {
            audioRef.current.pause()
        }
    }, [isPlaying, currentSong])

    useEffect(() => {
        if (!audioRef.current || !currentSong) return
        audioRef.current.src = currentSong.uri
        audioRef.current.play()
    }, [currentSong])

    const handleTimeUpdate = () => {
        const audio = audioRef.current
        if (!audio) return
        const percent = (audio.currentTime / audio.duration) * 100
        setProgress(percent || 0)
    }

    const handleSeek = (e) => {
        const audio = audioRef.current
        if (!audio) return
        const percent = e.target.value
        audio.currentTime = (percent / 100) * audio.duration
        setProgress(percent)
    }

    if (!currentSong) return null

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-700 px-6 py-4">
            <audio
                ref={audioRef}
                onTimeUpdate={handleTimeUpdate}
                onEnded={stopSong}
            />
            <div className="flex items-center gap-6">
                {/* Song Info */}
                <div className="w-48">
                    <p className="text-white font-semibold truncate">{currentSong.title}</p>
                    <p className="text-zinc-400 text-sm truncate">
                        {currentSong.artist?.username || 'Unknown'}
                    </p>
                </div>

                {/* Controls */}
                <div className="flex-1 flex flex-col items-center gap-2">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={togglePlay}
                            className="bg-white text-black w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition"
                        >
                            {isPlaying ? '⏸' : '▶'}
                        </button>
                        <button
                            onClick={stopSong}
                            className="text-zinc-400 hover:text-white transition"
                        >
                            ⏹
                        </button>
                    </div>
                    {/* Seek Bar */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={handleSeek}
                        className="w-full accent-green-500"
                    />
                </div>
            </div>
        </div>
    )
}

export default PlayerBar