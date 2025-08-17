import { io } from "socket.io-client";
import { useDecodedUser } from "../hooks/useDecodedUser";

const token = () => {
  return useDecodedUser()
}


export const socket = io(import.meta.env.VITE_BACKEND_URL, {
  withCredentials: true,
  auth: { token },
});
