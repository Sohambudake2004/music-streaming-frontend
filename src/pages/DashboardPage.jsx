import { useState, useEffect } from 'react'
import { uploadMusic, createAlbum, getAllMusics } from '../services/music.service'
import Navbar from '../components/Navbar'
import { toast } from 'react-toastify'

function DashboardPage() {
    const [musics, setMusics] = useState([])
    const [uploadForm, setUploadForm] = useState({ title: '', file: null })
    const [albumForm, setAlbumForm] = useState({ title: '', musics: [] })
    const [uploadLoading, setUploadLoading] = useState(false)
    const [albumLoading, setAlbumLoading] = useState(false)

    useEffect(() => {
        const fetchMusics = async () => {
            try {
                const response = await getAllMusics()
                setMusics(response.musics)
            } catch (err) {
                console.error(err)
            }
        }
        fetchMusics()
    }, [])

    const handleUploadChange = (e) => {
        if (e.target.type === 'file') {
            setUploadForm({ ...uploadForm, file: e.target.files[0] })
        } else {
            setUploadForm({ ...uploadForm, [e.target.name]: e.target.value })
        }
    }

    const handleUploadSubmit = async (e) => {
        e.preventDefault()
        if (!uploadForm.file || !uploadForm.title) {
            toast.error('Please fill all fields')
            return
        }
        setUploadLoading(true)
        try {
            const formData = new FormData()
            formData.append('title', uploadForm.title)
            formData.append('music', uploadForm.file)
            await uploadMusic(formData)
            toast.success('Song uploaded successfully!')
            setUploadForm({ title: '', file: null })
            // refresh songs list
            const response = await getAllMusics()
            setMusics(response.musics)
        } catch (err) {
            toast.error(err.response?.data?.message || 'Upload failed')
        } finally {
            setUploadLoading(false)
        }
    }

    const handleAlbumSubmit = async (e) => {
        e.preventDefault()
        if (!albumForm.title || albumForm.musics.length === 0) {
            toast.error('Please fill all fields and select at least one song')
            return
        }
        setAlbumLoading(true)
        try {
            await createAlbum(albumForm)
            toast.success('Album created successfully!')
            setAlbumForm({ title: '', musics: [] })
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create album')
        } finally {
            setAlbumLoading(false)
        }
    }

    const toggleSongInAlbum = (musicId) => {
        setAlbumForm(prev => ({
            ...prev,
            musics: prev.musics.includes(musicId)
                ? prev.musics.filter(id => id !== musicId)
                : [...prev.musics, musicId]
        }))
    }

    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="p-6">
                <h2 className="text-white text-2xl font-bold mb-8">
                    Artist Dashboard
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Upload Song */}
                    <div className="bg-zinc-900 p-6 rounded-lg">
                        <h3 className="text-white text-xl font-bold mb-6">
                            Upload Song
                        </h3>
                        <form onSubmit={handleUploadSubmit}>
                            <div className="mb-4">
                                <label className="text-zinc-400 text-sm mb-2 block">
                                    Song Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={uploadForm.title}
                                    onChange={handleUploadChange}
                                    className="w-full bg-zinc-800 text-white p-3 rounded-md outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Enter song title"
                                />
                            </div>
                            <div className="mb-6">
                                <label className="text-zinc-400 text-sm mb-2 block">
                                    Audio File
                                </label>
                                <input
                                    type="file"
                                    accept="audio/*"
                                    onChange={handleUploadChange}
                                    className="w-full bg-zinc-800 text-white p-3 rounded-md outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={uploadLoading}
                                className="w-full bg-green-500 text-black font-bold p-3 rounded-full hover:bg-green-400 transition"
                            >
                                {uploadLoading ? 'Uploading...' : 'Upload Song'}
                            </button>
                        </form>
                    </div>

                    {/* Create Album */}
                    <div className="bg-zinc-900 p-6 rounded-lg">
                        <h3 className="text-white text-xl font-bold mb-6">
                            Create Album
                        </h3>
                        <form onSubmit={handleAlbumSubmit}>
                            <div className="mb-4">
                                <label className="text-zinc-400 text-sm mb-2 block">
                                    Album Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={albumForm.title}
                                    onChange={(e) => setAlbumForm({
                                        ...albumForm,
                                        title: e.target.value
                                    })}
                                    className="w-full bg-zinc-800 text-white p-3 rounded-md outline-none focus:ring-2 focus:ring-green-500"
                                    placeholder="Enter album title"
                                />
                            </div>
                            <div className="mb-6">
                                <label className="text-zinc-400 text-sm mb-2 block">
                                    Select Songs
                                </label>
                                <div className="bg-zinc-800 rounded-md p-3 max-h-48 overflow-y-auto">
                                    {musics.length === 0 ? (
                                        <p className="text-zinc-500 text-sm">
                                            No songs yet — upload some first!
                                        </p>
                                    ) : (
                                        musics.map(music => (
                                            <div
                                                key={music._id}
                                                onClick={() => toggleSongInAlbum(music._id)}
                                                className={`p-2 rounded cursor-pointer mb-1 flex items-center gap-2 ${
                                                    albumForm.musics.includes(music._id)
                                                        ? 'bg-green-500 text-black'
                                                        : 'text-white hover:bg-zinc-700'
                                                }`}
                                            >
                                                <span>🎵</span>
                                                <span>{music.title}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={albumLoading}
                                className="w-full bg-green-500 text-black font-bold p-3 rounded-full hover:bg-green-400 transition"
                            >
                                {albumLoading ? 'Creating...' : 'Create Album'}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default DashboardPage