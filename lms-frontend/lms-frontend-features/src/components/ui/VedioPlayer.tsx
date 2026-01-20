import React, { useRef, useState } from 'react';
import {
    Play,
    Pause,
    Maximize,
    Minimize,
} from "lucide-react";

const VedioPlayer: React.FC<any > = ({ previewVideo }) => {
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

    interface VideoItem {
        title: string;
        duration: string;
        thumbnail: string;
        videoUrl: string;
    }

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
        <div className=' bg-gray-900 '>
            {/* Video Container */}
            <div
                ref={containerRef}
                className={`relative rounded-lg overflow-hidden ${isFullscreen ? 'bg-black' : ''}`}
            >
                {/* Video */}
                <div className="relative">
                    <video
                        ref={videoRef}
                        className={`w-full  ${isFullscreen ? 'h-screen object-contain' : ''}`}
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoaded}
                        controls={false}
                        playsInline
                    >
                        <source src={currentVideo} />
                    </video>

                    {/* Big Center Play Button */}
                    <button
                        onClick={togglePlayPause}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="bg-black/60 p-4 rounded-full hover:bg-black/80 transition">
                            {isPaused ? (
                                <Play size={40} className="text-white" />
                            ) : (
                                <Pause size={40} className="text-white" />
                            )}
                        </div>
                    </button>
                </div>

                {/* Bottom Controls */}
                <div className={`${isFullscreen ? 'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent' : ''} p-4 space-y-2`}>

                    {/* Progress Bar */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={handleSeek}
                        className="w-full accent-purple-500 cursor-pointer"
                    />

                    <div className="flex items-center justify-between text-gray-300">

                        {/* Left Items */}
                        <div className="flex items-center gap-4">
                            <button className="cursor-pointer hover:text-white transition" onClick={togglePlayPause}>
                                {isPaused ? <Play size={22} /> : <Pause size={22} />}
                            </button>

                            <p className="text-sm">
                                {formatTime(currentTime)} / {formatTime(duration)}
                            </p>

                            {/* Speed */}
                            <select
                                onChange={(e) => {
                                    if (videoRef.current) {
                                        videoRef.current.playbackRate = Number(e.target.value);
                                    }
                                }}
                                className=" cursor-pointer text-white px-2 py-1 rounded hover:bg-[#333] transition"
                            >
                                <option className="cursor-pointer" value="0.5">0.5x</option>
                                <option className="cursor-pointer" value="1">1x</option>
                                <option className="cursor-pointer" value="1.5">1.5x</option>
                                <option className="cursor-pointer" value="2">2x</option>
                            </select>
                        </div>

                        {/* Volume + Fullscreen */}
                        <div className="flex items-center gap-4">
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                defaultValue="1"
                                onChange={(e) => {
                                    if (videoRef.current) {
                                        videoRef.current.volume = Number(e.target.value);
                                    }
                                }}
                                className="w-20 accent-purple-500 cursor-pointer"
                            />

                            <button onClick={handleFullScreen} className="hover:text-white transition">
                                {isFullscreen ? (
                                    <Minimize className="cursor-pointer" size={20} />
                                ) : (
                                    <Maximize className="cursor-pointer" size={20} />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VedioPlayer;