import { useCookies } from "react-cookie";
import { decodeToken } from "react-jwt";

export const useDecodedUser = () => {
  const [cookies] = useCookies(["user"]);
  const decoded = decodeToken(cookies.user);
  return decoded;
};
