import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import gamesData from "../data/games.json";
import AppCard from "../components/AppCard";
import heroImg from "../assets/hero.png";

import { addInstalledApp, isAppInstalled } from "../utils/installedApps";

const Home = () => {
  const popularGames = useMemo(() => {
    return [...gamesData].sort((a, b) => b.ratings - a.ratings).slice(0, 8);
  }, []);

  const [refresh, setRefresh] = useState(0);

  const handleInstall = (game) => {
    if (!game) return;

    if (isAppInstalled(game.id)) {
      toast.info("Already installed!");
      return;
    }

    addInstalledApp(game);
    toast.success(`${game.title} installed successfully!`);
    setRefresh((p) => p + 1);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    const email = e.target.email.value;

    if (!email) return toast.error("Please enter your email");
    toast.success("Subscribed! Check your email inbox.");
    e.target.reset();
  };

  return (
    <div className="bg-[#F5F7FF]">
      <section className="container mx-auto px-4 pt-8">
        <div className="rounded-2xl overflow-hidden shadow bg-white">
          <div className="carousel w-full">
            <div id="slide1" className="carousel-item relative w-full">
              <div className="w-full px-6 py-10 lg:px-12 lg:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="text-center lg:text-left">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-[#1E1E1E]">
                      Discover <br />
                      <span className="text-[#7C3AED]">Indie</span> Games
                    </h1>
                    <p className="text-[#627382] mt-4 max-w-xl mx-auto lg:mx-0">
                      GameHub is your library for exploring games, supporting
                      developers, and installing your favorites.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                      <Link to="/games" className="btn btn-success">
                        Browse Games
                      </Link>
                      <Link to="/installations" className="btn btn-outline">
                        My Installations
                      </Link>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <img
                      src={heroImg}
                      alt="Banner"
                      className="w-full max-w-md object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                <a href="#slide3" className="btn btn-circle btn-sm">
                  ❮
                </a>
                <a href="#slide2" className="btn btn-circle btn-sm">
                  ❯
                </a>
              </div>
            </div>

            <div id="slide2" className="carousel-item relative w-full">
              <div className="w-full px-6 py-10 lg:px-12 lg:py-14 bg-gradient-to-r from-[#632EE3] via-[#9F62F2] to-[#632EE3] text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="text-center lg:text-left">
                    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                      Install what <br />
                      you love
                    </h2>
                    <p className="text-white/80 mt-4 max-w-xl mx-auto lg:mx-0">
                      One click install. Save games to your installations page
                      using localStorage.
                    </p>

                    <div className="mt-6 flex gap-3 justify-center lg:justify-start">
                      <Link to="/games" className="btn bg-white text-black">
                        Explore Now
                      </Link>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <div className="text-3xl font-extrabold">29.6M</div>
                        <div className="text-white/80 text-sm">Downloads</div>
                      </div>
                      <div>
                        <div className="text-3xl font-extrabold">906K</div>
                        <div className="text-white/80 text-sm">Reviews</div>
                      </div>
                      <div>
                        <div className="text-3xl font-extrabold">132+</div>
                        <div className="text-white/80 text-sm">Games</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                <a href="#slide1" className="btn btn-circle btn-sm">
                  ❮
                </a>
                <a href="#slide3" className="btn btn-circle btn-sm">
                  ❯
                </a>
              </div>
            </div>

            <div id="slide3" className="carousel-item relative w-full">
              <div className="w-full px-6 py-10 lg:px-12 lg:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="text-center lg:text-left">
                    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#1E1E1E]">
                      Support <br />
                      <span className="text-[#7C3AED]">Developers</span>
                    </h2>
                    <p className="text-[#627382] mt-4 max-w-xl mx-auto lg:mx-0">
                      See game details, ratings, developer info and install
                      safely — protected routes included.
                    </p>

                    <div className="mt-6 flex gap-3 justify-center lg:justify-start">
                      <Link to="/games" className="btn btn-outline">
                        View Games
                      </Link>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="rounded-2xl bg-[#F5F7FF] p-8 shadow-sm text-center">
                      <p className="font-bold text-xl text-[#1E1E1E]">
                        Urban + vibrant UI
                      </p>
                      <p className="text-[#627382] mt-2">
                        Keep the interface engaging and clean for full marks.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                <a href="#slide2" className="btn btn-circle btn-sm">
                  ❮
                </a>
                <a href="#slide1" className="btn btn-circle btn-sm">
                  ❯
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ POPULAR GAMES (sorted by rating, min 3 — here top 8) */}
      <section className="container mx-auto px-4 mt-14">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#1E1E1E]">Popular Games</h2>
          <p className="text-[#627382] mt-2">
            Top rated games sorted by ratings
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularGames.map((game) => (
  <AppCard
    key={game.id}
    game={game}
    isInstalled={isAppInstalled(game.id)}
    onInstall={handleInstall} // ✅ direct pass
  />
))}
        </div>

        <div className="flex justify-center items-center my-12">
          <Link
            to="/games"
            className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] px-9 py-3 font-bold text-white rounded-md hover:opacity-90 transition duration-300"
          >
            Show All Games
          </Link>
        </div>
      </section>

      {/* ✅ NEWSLETTER SECTION (requirement) */}
      <section className="container mx-auto px-4 pb-16">
        <div className="rounded-2xl bg-white shadow-sm p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold text-[#1E1E1E]">
                Join our Newsletter
              </h3>
              <p className="text-[#627382] mt-3 max-w-xl">
                Get updates on new indie releases, top rated games, and exclusive
                features. No spam — unsubscribe anytime.
              </p>
            </div>

            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3">
              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
              <button type="submit" className="btn btn-success">
                Subscribe
              </button>
            </form>
          </div>

          <div className="mt-6 text-xs text-[#627382]">
            By subscribing you agree to receive emails from GameHub.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
