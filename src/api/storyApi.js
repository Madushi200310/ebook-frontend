import api from "./axios";

export const getFreeStories = ()        => api.get("/stories/public/free");
export const getAllStories   = ()        => api.get("/stories/public/all");
export const getStoryById   = (id)      => api.get(`/stories/public/${id}`);
export const createStory    = (data)    => api.post("/stories/create", data);
export const updateStory    = (id,data) => api.put(`/stories/update/${id}`, data);
export const deleteStory    = (id)      => api.delete(`/stories/delete/${id}`);
export const publishStory   = (id)      => api.patch(`/stories/publish/${id}`);
export const getMyStories   = ()        => api.get("/stories/my-stories");