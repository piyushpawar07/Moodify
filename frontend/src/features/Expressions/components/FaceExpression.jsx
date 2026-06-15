import { useEffect, useRef, useState } from "react";
import {initializeFaceLandmarker,startCamera,detectFace} from '../utils/utils';
  



export default function FaceExpression() {
  const videoRef = useRef(null);
  const faceLandmarkerRef = useRef(null);

  const [expression, setExpression] = useState("");
  const [emoji, setEmoji] = useState("");

  useEffect(() => {
     
     const init = async () => {
        await initializeFaceLandmarker(faceLandmarkerRef);
        await startCamera(videoRef);
    };

    init();
  }, []);

  

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        width="640"
        height="480"
        style={{
          borderRadius: "12px",
          border: "2px solid #ccc",
        }}
      />

      <div
        style={{
          marginTop: "15px",
          fontSize: "40px",
        }}
      >
        {emoji}
      </div>

      <div
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          marginTop: "8px",
        }}
      >
        {expression}
      </div>

      <button
        onClick={()=>{detectFace(videoRef,faceLandmarkerRef,setExpression,setEmoji)}}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          backgroundColor: "#007BFF",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          transform: "scale(1.1)",
        }}
      >
        Detect Expression
      </button>
    </div>
  );
}