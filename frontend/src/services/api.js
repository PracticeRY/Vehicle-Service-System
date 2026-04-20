import API from "../utils/api";

export const getPackages = async () => {
  const res = await API.get("/packages/normal");
  return { data: res.data };
};

export const getPromotions = async () => {
  const res = await API.get("/packages/promotion");
  return { data: res.data };
};

export const applyService = (data) => API.post("/applications", data);
export const getApplications = () => API.get("/applications");
export const deleteApplication = (id) => API.delete(`/applications/${id}`);

export const createRequest = (data) => API.post("/requests", data);
export const getRequests = () => API.get("/requests");
export const deleteRequest = (id) => API.delete(`/requests/${id}`);
export const updateRequest = (id, data) => API.put(`/requests/${id}`, data);
export const payRequest = (id) => API.put(`/requests/${id}/pay`);
