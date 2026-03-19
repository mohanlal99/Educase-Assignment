import { Link } from "react-router-dom";

const DevRoutes = () => {
  return (
    <div className="absolute top-5 right-5 flex gap-3">

      <Link to="/" className="border p-2 rounded-md hover:bg-gray-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 10v10h14V10" />
        </svg>
      </Link>

      <Link to="/login" className="border p-2 rounded-md hover:bg-gray-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
          <path d="M10 17l5-5-5-5" />
          <path d="M15 12H3" />
        </svg>
      </Link>

      <Link to="/register" className="border p-2 rounded-md hover:bg-gray-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Link>

      <Link to="/account" className="border p-2 rounded-md hover:bg-gray-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" />
          <path d="M4 21a8 8 0 0116 0" />
        </svg>
      </Link>

    </div>
  );
};

export default DevRoutes;