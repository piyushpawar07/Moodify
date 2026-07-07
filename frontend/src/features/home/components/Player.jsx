import { useEffect, useRef, useState } from "react";
import { useSong } from "../hooks/useSong";
import "./Player.css";

import {
  FaPlay,
  FaPause,
  FaVolumeUp
} from "react-icons/fa";

import {
  IoPlayBack,
  IoPlayForward
} from "react-icons/io5";

import "./Player.css";

const Player = () => {
  const { song } = useSong();

  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      audioRef.current.playbackRate = 1;
      audioRef.current.volume = 1;

      setSpeed(1);
      setVolume(1);
      setCurrentTime(0);
      setIsPlaying(false);
    }
  }, [song]);

  if (!song) return null;

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const seek = (e) => {
    const value = Number(e.target.value);
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  };

  const forward = () => {
    audioRef.current.currentTime += 5;
  };

  const backward = () => {
    audioRef.current.currentTime -= 5;
  };

  const changeSpeed = (e) => {
    const value = Number(e.target.value);
    setSpeed(value);
    audioRef.current.playbackRate = value;
  };

  const changeVolume = (e) => {
    const value = Number(e.target.value);

    setVolume(value);

    audioRef.current.volume = value;
  };

  const format = (time) => {
    if (!time) return "0:00";

    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);

    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div className="player">

      <div className="song-info">

        <img
          src={song.posterUrl}
          alt=""
          className="poster"
        />

        <div>

          <h4>
            {song.title.length > 20
              ? song.title.slice(0, 20) + "..."
              : song.title}
          </h4>

          <span>{song.mood}</span>

        </div>

      </div>

      <div className="center">

        <div className="time">

          <span>{format(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={seek}
          />

          <span>{format(duration)}</span>

        </div>

      </div>

      <div className="controls">

        <select
          value={speed}
          onChange={changeSpeed}
        >
          <option value={0.5}>0.5x</option>
          <option value={1}>1x</option>
          <option value={1.5}>1.5x</option>
          <option value={2}>2x</option>
        </select>

        <button onClick={backward}>
          <IoPlayBack />
        </button>

        <button
          className="play-btn"
          onClick={togglePlay}
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>

        <button onClick={forward}>
          <IoPlayForward />
        </button>

        <FaVolumeUp className="volume-icon" />

        <input
          className="volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={changeVolume}
        />

      </div>

      <audio
        ref={audioRef}
        onTimeUpdate={() =>
          setCurrentTime(audioRef.current.currentTime)
        }
        onLoadedMetadata={() =>
          setDuration(audioRef.current.duration)
        }
      >
        <source
          src={song.url}
          type="audio/mpeg"
        />
      </audio>

    </div>
  );
};

export default Player;