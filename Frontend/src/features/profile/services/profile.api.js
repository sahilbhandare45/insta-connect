import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/profile",
    withCredentials: true
})

export const getProfile = async (username) => {
    const response = await api.get(`/${username}`)
    return response.data
}

export const getProfilePosts = async (username, page, limit) => {
    const response = await api.get(`/${username}/posts`, {
        params: {
            page,
            limit
        }
    })
    return response.data
}

export const getProfileFollowers = async (username) => {
    const response = await api.get(`/${username}/followers`)
    return response.data
}

export const getProfileFollowing = async (username) => {
    const response = await api.get(`/${username}/following`)
    return response.data
}