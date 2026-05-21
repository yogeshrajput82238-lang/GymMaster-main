import React from "react";

const ExerciseVideos = ({ youtubeVideo = [], name }) => {
  const safeVideos = Array.isArray(youtubeVideo) ? youtubeVideo : [];

  if (safeVideos.length === 0) {
    return (
      <h1 className="text-4xl flex justify-center items-center w-full h-screen text-center">
        Loading Videos.....
      </h1>
    );
  }

  return (
    <section className="bg-white py-14">
      <div className="px-7 sm:px-14">

        <h2 className="text-2xl sm:text-3xl md:text-5xl text-center mb-20">
          <span className="text-red-500">{name}</span> Exercise Videos
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">

          {safeVideos.slice(0, 6).map((item, index) => {
            const video = item?.video;

            if (!video) return null;

            return (
              <a
                key={index}
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="hover:scale-105 transition block"
              >
                <img
                  src={video.thumbnails?.[0]?.url}
                  alt={video.title}
                  className="w-full mb-3 rounded-lg"
                />

                <h2 className="text-sm sm:text-lg font-medium">
                  {video.title?.slice(0, 60)}
                </h2>
              </a>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default ExerciseVideos;