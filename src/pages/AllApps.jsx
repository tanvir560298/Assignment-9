import React, { useState } from "react";
import AppCard from "../components/AppCard";
import Loader from "../components/Loader";

import { toast } from "react-toastify";
import { addInstalledApp, isAppInstalled } from "../utils/installedApps";

const AllApps = ({ gamesData }) => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(0); // UI refresh only

  const handleSearch = (e) => {
    setLoading(true);
    setSearch(e.target.value);

    setTimeout(() => setLoading(false), 300);
  };

  const handleInstall = (game) => {
    if (isAppInstalled(game.id)) {
      toast.info("Already Installed ✅");
      return;
    }

    addInstalledApp(game);
    toast.success(`${game.title} Installed ✅`);
    setRefresh((p) => p + 1);
  };

  const filteredGames = gamesData.filter((game) =>
    game.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4">
      {/* Heading */}
      <div className="text-center my-8">
        <h2 className="text-3xl font-bold">All Games</h2>
        <p className="text-[#627382] mt-2">
          Explore games on the market developed by us.
        </p>
      </div>

      {/* Search + count */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-bold">
          <span>({filteredGames.length})</span> Games Found
        </p>

        <label className="input input-bordered flex items-center gap-2 w-full sm:w-auto">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>

          <input
            type="text"
            placeholder="Search for games..."
            className="w-full sm:w-80"
            value={search}
            onChange={handleSearch}
          />
        </label>
      </div>

      {/* Loading / No Game / Grid */}
      {loading ? (
        <div className="py-10">
          <Loader />
        </div>
      ) : filteredGames.length === 0 ? (
        <p className="mt-10 text-center text-gray-500 font-medium">
          No Game Found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {filteredGames.map((game) => (
            <AppCard
              key={game.id}
              game={game}
              isInstalled={isAppInstalled(game.id)}
              onInstall={handleInstall}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllApps;
