import React, { useState, useRef } from "react";
import {
  Play,
  Pause,
  Maximize,
  Minimize,
} from "lucide-react";
import VedioPlayer from "./VedioPlayer";

interface VideoItem {
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
}

interface Props {
  courseTitle: string;
  previewVideo: string;
  videoList: VideoItem[];
}

const VideoPreview: React.FC<Props> = ({
  courseTitle,
  previewVideo,
  videoList,
}) => {
  const [currentVideo, setCurrentVideo] = useState(previewVideo);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const percent =
        (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setCurrentTime(videoRef.current.currentTime);
      setProgress(percent);
    }
  };

  // Load new video
  const handleSelectVideo = (video: VideoItem, index: number) => {
    setCurrentVideo(video.videoUrl);
    setActiveIndex(index);
    setIsPaused(true);
    setTimeout(() => {
      videoRef.current?.load();
    }, 100);
  };

  // Toggle play/pause
  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (isPaused) videoRef.current.play();
    else videoRef.current.pause();
    setIsPaused(!isPaused);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const value = Number(e.target.value);
    videoRef.current.currentTime =
      (value / 100) * videoRef.current.duration;
    setProgress(value);
  };

  // Get duration
  const handleLoaded = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
  };

  // Full screen
  const handleFullScreen = () => {
    if (!containerRef.current) return;
    
    if (!isFullscreen) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 border border-gray-300 rounded-2xl bg-[#111] min-h-max -z-50 flex justify-center bg-opacity-80 ">
      <div className="w-full max-w-4xl  p-6 rounded-lg shadow-lg">

        {/* Header */}
        {!isFullscreen && (
          <div>
            <p className="text-gray-400">Course Preview</p>
            <h2 className="text-xl font-bold text-white">{courseTitle}</h2>
          </div>
        )}

       <VedioPlayer previewVideo={currentVideo} />

        {/* Video List */}
        {!isFullscreen && (
          <div className="mt-5">
            <h3 className="text-gray-300 font-semibold text-sm mb-2">
              Free Sample Videos:
            </h3>

            {videoList.map((video, index) => (
              <div
                key={index}
                onClick={() => handleSelectVideo(video, index)}
                className={`flex items-center justify-between p-3 mb-2 rounded-md cursor-pointer transition ${activeIndex === index
                    ? "bg-[#333] border border-gray-600"
                    : "bg-[#1a1a1a] hover:bg-[#222]"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-16 h-10 rounded object-cover"
                  />
                  <p className="text-gray-200 text-sm">{video.title}</p>
                </div>
                <p className="text-gray-400 text-sm">{video.duration}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPreview;