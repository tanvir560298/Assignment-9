import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="p-6">
        <p className="text-lg">
          You are not logged in. Please{" "}
          <Link className="text-purple-600 underline" to="/login">
            login
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="border rounded-lg p-6 flex flex-col md:flex-row gap-6 items-center">
        <img
          src={user.photoURL || "https://via.placeholder.com/120?text=User"}
          alt="User"
          className="w-28 h-28 rounded-full border object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://via.placeholder.com/120?text=User";
          }}
        />

        <div className="flex-1">
          <p className="text-lg">
            <span className="font-semibold">Name:</span>{" "}
            {user.displayName || "N/A"}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Email:</span> {user.email}
          </p>

          <Link
            to="/update-info"
            className="inline-block mt-4 px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
          >
            Update Info
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;