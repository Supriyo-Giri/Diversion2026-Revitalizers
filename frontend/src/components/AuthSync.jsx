import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import axios from "axios";

const AuthSync = () => {
  const { isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();

  useEffect(() => {
    const syncUser = async () => {
      try {
        const token = await getAccessTokenSilently();
        console.log(token);
        await axios.get("http://localhost:3001/api/user", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        
      } catch (err) {
        console.error("Sync failed:", err);
      }
    };

    if (isAuthenticated && !isLoading) {
      syncUser();
    }
  }, []);

  return null;
};

export default AuthSync;