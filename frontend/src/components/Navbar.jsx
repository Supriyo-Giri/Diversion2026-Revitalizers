import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const {
    loginWithRedirect,
    logout,
    user,
    isAuthenticated,
    isLoading,
  } = useAuth0();

  if (isLoading) return null; // prevents flicker

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>
          MyApp
        </Link>

        {isAuthenticated && (
          <Link to="/dashboard" style={styles.link}>
            Dashboard
          </Link>
        )}
      </div>

      <div style={styles.right}>
        {!isAuthenticated ? (
          <button style={styles.button} onClick={() => loginWithRedirect()}>
            Login
          </button>
        ) : (
          <>
            <img
              src={user.picture}
              alt={user.name}
              style={styles.avatar}
            />

            <button
              style={styles.logout}
              onClick={() =>
                logout({
                  logoutParams: { returnTo: window.location.origin },
                })
              }
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#111",
    color: "white",
  },
  left: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  },
  right: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  logo: {
    textDecoration: "none",
    color: "white",
    fontWeight: "bold",
    fontSize: "18px",
  },
  link: {
    textDecoration: "none",
    color: "#ccc",
  },
  button: {
    padding: "0.5rem 1rem",
    backgroundColor: "#4CAF50",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  logout: {
    padding: "0.5rem 1rem",
    backgroundColor: "#e53935",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  avatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
  },
};

export default Navbar;