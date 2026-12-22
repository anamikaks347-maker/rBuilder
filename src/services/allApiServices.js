import apiService from "../api/apiServices";

export const addResumeApi = async (data) => {
  return await apiService("POST", "/allresume", data);
};

export const getResumeApi = async (id) => {
  return await apiService("GET", `/allresume/${id}`, {});
};

export const addDownloadHistoryApi = async (data) => {
  return await apiService("POST", "/downloads", data);
};
export const updateResumeApi=async(id,data)=>{
    return await apiService("PUT",`/allResume/${id}`,data)
}

//get all download history
export const getAllHistoryApi=async()=>{
    return await apiService("GET",`/downloads`,{})
}
//delete download history bt id
export const deleteHistoryById=async(id)=>{
  return await apiService("DELETE",`/downloads/${id}`,{})
}