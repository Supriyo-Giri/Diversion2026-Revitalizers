import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import axios from "axios";
import "../css/home.css";

const Home = () => {
  const { getAccessTokenSilently, isAuthenticated, isLoading } = useAuth0();
  const [status, setStatus] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (isAuthenticated) {
          const accessToken = await getAccessTokenSilently({
            authorizationParams: {
              audience: "https://diversion-test-api",
              scope: "openid profile email", 
            },
          });

          console.log("Access Token:", accessToken);
          const response = await axios.get("http://localhost:3001/api/user", {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          if (response.data.success === true) {
            setStatus(true);
          }

          console.log("API Response:", response.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (!isLoading) {
      fetchData();
    }
  }, [getAccessTokenSilently, isAuthenticated, isLoading]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <>
      {status ? (
        <>
          <div className="status"></div>
        </>
      ) : (
        <>
          {" "}
          <div className="status-not-connected"></div>
        </>
      )}
      <section className="hero-container">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <h1>
            Build Intelligent <span>AI Microservices</span>
            <br />
            That Scale Infinitely
          </h1>

          <p>
            Secure authentication. High-performance API gateway. AI-driven
            architecture designed for modern scalable systems.
          </p>

          <div className="hero-buttons">
            <button className="hero-btn primary">Launch Game</button>
            <button className="hero-btn secondary">Explore </button>
          </div>
        </div>

        <div className="hero-grid"></div>
      </section>
    </>
  );
};

export default Home;
