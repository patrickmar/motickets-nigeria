import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 text-center">
    <h1 className="text-6xl font-black text-[#25aae1] mb-4">404</h1>
    <p className="text-xl font-semibold text-gray-800 mb-2">
      We could not find that page
    </p>
    <p className="text-gray-600 mb-8">
      The link may be broken or the page may have been moved.
    </p>
    <div className="flex gap-4">
      <Link
        to="/"
        className="px-6 py-3 rounded-lg bg-[#25aae1] text-white font-medium"
      >
        Go to homepage
      </Link>
      <Link
        to="/events"
        className="px-6 py-3 rounded-lg border border-[#25aae1] text-[#25aae1] font-medium"
      >
        Browse events
      </Link>
    </div>
  </div>
);

export default NotFound;
