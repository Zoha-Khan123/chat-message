import apiClient from "./index";

// Handle Errors
const handleError = (error) => {
  const errMsg = error.response?.data?.message;
  if (errMsg) {
    throw new Error(errMsg);
  }
  throw new Error("Server se koi message nahi mila.");
};

// Handle Success Messages
const handleSuccess = (data) => {
  return data?.message || "";
};

// Get Request
export const getReq = async (path,config = {}) => {
  try {
    const { data } = await apiClient.get(path,config);
    const successMsg = handleSuccess(data); 
    return {data,message: successMsg};
  } catch (error) {
    handleError(error);
  }
};


// Put Request
export const putReq = async (path,data,id,config) => {
  try {
    const { data: resData } = await apiClient.put(path,data,config);
    console.log("res",data);
    
    const successMsg = handleSuccess(resData); 
    return {data: resData,message: successMsg};
  } catch (error) {
    handleError(error);
  }
};


// Post Request
export const postReq = async (path, data , config) => {
  try {
    const { data: resData } = await apiClient.post(path, data,config);
    console.log("res", resData);
    
    const successMsg = handleSuccess(resData); 
    return { data: resData, message: successMsg };
  } catch (error) {
    handleError(error);
  }
};
