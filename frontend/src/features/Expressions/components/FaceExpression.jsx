import { useEffect, useRef, useState } from "react";

import {
  initializeFaceLandmarker,
  startCamera,
  detectFace,
} from "../utils/utils";

import { useSong } from "../../home/hooks/useSong";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const faceLandmarkerRef = useRef(null);

  const [expression, setExpression] = useState("");

  const { handleGetSong } = useSong();

  useEffect(() => {
    const video = videoRef.current;
    // Start camera immediately so user doesn't wait for ML model to download
    startCamera(videoRef);
    // Initialize ML model in background
    initializeFaceLandmarker(faceLandmarkerRef);

    return () => {
      if (video && video.srcObject) {
        const stream = video.srcObject;
        stream.getTracks().forEach(track => track.stop());
        video.srcObject = null;
      }
    };
  }, []);

  const handleDetect = async () => {
    const mood = await detectFace(
      videoRef,
      faceLandmarkerRef,
      setExpression
    );

    if (mood) {
      await handleGetSong({ mood });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "calc(100vh - 156px)", /* 64px navbar + 92px player area */
        marginTop: "64px",             /* push below fixed navbar */
        overflow: "hidden",
        padding: "0 16px",
        boxSizing: "border-box",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{
          width: "auto",
          maxWidth: "100%",
          maxHeight: "calc(100vh - 320px)", /* leave room for label + button + gaps */
          borderRadius: "12px",
          border: "2px solid #444",
          display: "block",
        }}
      />

      <div
        style={{
          marginTop: "14px",
          fontSize: "20px",
          fontWeight: "bold",
          color: "#fff",
          textTransform: "capitalize",
          minHeight: "28px",
        }}
      >
        {expression}
      </div>

      <button
        onClick={handleDetect}
        style={{
          marginTop: "14px",
          padding: "10px 32px",
          fontSize: "16px",
          borderRadius: "8px",
          backgroundColor: "#ff7a1a",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          minWidth: "200px",
          maxWidth: "40%",
          fontWeight: "600",
        }}
      >
        Detect Expression
      </button>
    </div>
  );
}
