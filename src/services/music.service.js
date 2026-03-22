import api from './api'

export const getAllMusics = async () => {
    const response = await api.get('/api/music')
    return response.data
}

export const getAllAlbums = async () => {
    const response = await api.get('/api/music/albums')
    return response.data
}

export const getAlbumById = async (albumId) => {
    const response = await api.get(`/api/music/albums/${albumId}`)
    return response.data
}

export const uploadMusic = async (formData) => {
    const response = await api.post('/api/music/upload', formData)
    return response.data
}

export const createAlbum = async (data) => {
    const response = await api.post('/api/music/album', data)
    return response.data
}