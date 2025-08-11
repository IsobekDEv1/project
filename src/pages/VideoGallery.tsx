// VideoGallery.tsx - No major changes, but endpoint now exists as dummy
import React, { useEffect, useState } from 'react';

// Foydalanuvchiga unique ID berish (localStorage orqali)
function getUserId() {
  let userId = localStorage.getItem('mathlearn_user_id');
  if (!userId) {
    userId = 'user-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('mathlearn_user_id', userId);
  }
  return userId;
}

// Videolar ro'yxatini backenddan olish (dinamik)
async function fetchVideos() {
  const res = await fetch('http://localhost:8000/api/videos');
  if (!res.ok) return [];
  return await res.json();
}

export default function VideoGallery() {
  const [videos, setVideos] = useState([]);
  const [watched, setWatched] = useState<string[]>([]);
  const userId = getUserId();

  useEffect(() => {
    fetchVideos().then(setVideos);
    const watchedList = localStorage.getItem('watched_videos') || '[]';
    setWatched(JSON.parse(watchedList));
  }, []);

  const handleWatch = (filename: string) => {
    if (!watched.includes(filename)) {
      const newWatched = [...watched, filename];
      setWatched(newWatched);
      localStorage.setItem('watched_videos', JSON.stringify(newWatched));
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-4">Video Galereya</h2>
      <p className="mb-2 text-sm text-gray-500">Sizning ID: <span className="font-mono">{userId}</span></p>
      <ul>
        {videos.map((video: any) => (
          <li key={video.filename} className="mb-6 border rounded p-4">
            <video
              width="100%"
              controls
              onPlay={() => handleWatch(video.filename)}
              style={{ border: watched.includes(video.filename) ? '2px solid green' : undefined }}
            >
              <source src={video.url} type="video/mp4" />
              Sizning brauzeringiz video formatini qo'llab-quvvatlamaydi.
            </video>
            <div className="mt-2 flex items-center gap-2">
              <span className={watched.includes(video.filename) ? 'text-green-600 font-semibold' : 'text-gray-400'}>
                {watched.includes(video.filename) ? 'Ko‘rilgan' : 'Ko‘rilmagan'}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}