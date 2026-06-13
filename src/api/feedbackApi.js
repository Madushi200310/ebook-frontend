import axios from "axios";

const API = "http://localhost:8080/api/feedback";

const getToken = () => localStorage.getItem("token");

export const submitFeedback = (data) =>
  axios.post(API, data, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

export const getFeedbackByStory = (storyId) =>
  axios.get(`${API}/story/${storyId}`);

export const getFeedbackForMyStory = (storyId) =>
  axios.get(`${API}/my-story/${storyId}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

export const replyToFeedback = (feedbackId, reply) =>
  axios.patch(`${API}/${feedbackId}/reply`, { reply }, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });