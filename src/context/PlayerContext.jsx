import { createContext, useContext, useState } from 'react'

const PlayerContext = createContext()

export function PlayerProvider({ children }) {
    const [currentSong, setCurrentSong] = useState(null)
    const [isPlaying, setIsPlaying] = useState(false)

    const playSong = (song) => {
        setCurrentSong(song)
        setIsPlaying(true)
    }

    const togglePlay = () => {
        setIsPlaying(prev => !prev)
    }

    const stopSong = () => {
        setCurrentSong(null)
        setIsPlaying(false)
    }

    return (
        <PlayerContext.Provider value={{ currentSong, isPlaying, playSong, togglePlay, stopSong }}>
            {children}
        </PlayerContext.Provider>
    )
}

export function usePlayer() {
    return useContext(PlayerContext)
}