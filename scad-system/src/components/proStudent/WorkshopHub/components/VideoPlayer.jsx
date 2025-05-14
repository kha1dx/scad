import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const VideoContainer = styled.div`
  position: relative;
  width: 100%;
  max-height: ${props => props.isLive ? '70vh' : '50vh'};
  background: black;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: ${props => props.isLive ? '0' : '1rem'};
  
  @media (max-width: 1024px) {
    max-height: ${props => props.isLive ? '50vh' : '40vh'};
  }
`;

const Video = styled.video`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

const Controls = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;  opacity: 1;
`;

const Button = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;

  svg {
    width: 24px;
    height: 24px;
  }

  &:hover {
    background: rgba(255,255,255,0.1);
    border-radius: 4px;
  }
`;

const Progress = styled.input`
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: rgba(255,255,255,0.2);
  cursor: pointer;
  -webkit-appearance: none;
  transition: height 0.2s;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px;
    height: 12px;
    background: white;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.2s;
  }

  &::-webkit-slider-runnable-track {
    height: 4px;
    background: rgba(255,255,255,0.2);
    border-radius: 2px;
  }

  &:hover {
    height: 6px;
  }
`;

const Time = styled.div`
  color: white;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  min-width: 100px;
  text-align: right;
`;

const LiveIndicator = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #f44336;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
  }
`;

const formatTime = (seconds) => {
  if (!seconds) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const VideoPlayer = ({ src, isLive, poster, onTimeUpdate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener('loadedmetadata', () => {
        setDuration(videoRef.current.duration);
      });
    }
  }, []);

  const handlePlayPause = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current.currentTime);
    onTimeUpdate?.(videoRef.current.currentTime);
  };

  const handleProgress = (e) => {
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  return (
    <VideoContainer>
      <Video
        ref={videoRef}
        src={src}
        poster={poster}
        onTimeUpdate={handleTimeUpdate}
        playsInline
      />
      {isLive && <LiveIndicator>In Progress</LiveIndicator>}
      <Controls>
        <Button onClick={handlePlayPause}>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </Button>
        <Button onClick={handleStop}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 6h12v12H6z"/>
          </svg>
        </Button>
        {!isLive && (
          <>
            <Progress
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgress}
            />
            <Time>{formatTime(currentTime)} / {formatTime(duration)}</Time>
          </>
        )}
      </Controls>
    </VideoContainer>
  );
};

export default VideoPlayer;
