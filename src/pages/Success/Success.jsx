import "./Success.css";
import { useEffect } from "react";

const Success = ({ setPage }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage("home");
    }, 4000);

    return () => clearTimeout(timer);
  }, [setPage]);

  return (
    <div className="success">

      <div className="success-box">

        <h1>🎉 Order Successful!</h1>

        <p>Your coffee will arrive soon ☕</p>

        <button onClick={() => setPage("home")}>
          Back to Home
        </button>

      </div>

    </div>
  );
};

export default Success;