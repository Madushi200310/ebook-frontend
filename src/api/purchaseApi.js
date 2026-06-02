import api from "./axios";

export const purchaseStory  = (data)    => api.post("/purchase", data);
export const getMyPurchases = ()        => api.get("/purchase/my-purchases");
export const hasAccess      = (storyId) => api.get(`/purchase/has-access/${storyId}`);