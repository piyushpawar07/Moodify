import {
  FaceLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

 export const initializeFaceLandmarker = async function(faceLandmarkerRef) {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        faceLandmarkerRef.current =
          await FaceLandmarker.createFromOptions(
            vision,
            {
              baseOptions: {
                modelAssetPath:
                  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
              },
              outputFaceBlendshapes: true,
              runningMode: "VIDEO",
              numFaces: 1,
            }
          );

        // startCamera();
      } catch (error) {
        console.error("MediaPipe initialization error:", error);
      }
    }


 export const startCamera = async function startCamera(videoRef) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        if (videoRef.current) {
          const video = videoRef.current;
          video.srcObject = stream;

          video.onloadedmetadata = () => {
            video.play().catch((err) => {
              console.warn("Unable to autoplay camera stream:", err);
            });
          };
        }
      } catch (error) {
        console.error("Camera access denied:", error);
      }
    }

export const detectFace = async (videoRef,faceLandmarkerRef,setExpression,setEmoji) => {
    const video = videoRef.current;
    const faceLandmarker = faceLandmarkerRef.current;

    if (!video || !faceLandmarker) {
      alert("Camera is not ready yet!");
      return;
    }

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Video playback failed:", error);
        alert("Camera playback failed. Please allow camera access and try again.");
        return;
      }
    }

    if (video.readyState < 2) {
      alert("Camera is not ready yet!");
      return;
    }

    const results = faceLandmarker.detectForVideo(
      video,
      performance.now()
    );

    if (results.faceBlendshapes?.length > 0) {
      const blendshapes =
        results.faceBlendshapes[0].categories;

      const smileLeft =
        blendshapes.find(
          (b) => b.categoryName === "mouthSmileLeft"
        )?.score || 0;

      const smileRight =
        blendshapes.find(
          (b) => b.categoryName === "mouthSmileRight"
        )?.score || 0;

      const frownLeft =
        blendshapes.find(
          (b) => b.categoryName === "mouthFrownLeft"
        )?.score || 0;

      const frownRight =
        blendshapes.find(
          (b) => b.categoryName === "mouthFrownRight"
        )?.score || 0;

      const jawOpen =
        blendshapes.find(
          (b) => b.categoryName === "jawOpen"
        )?.score || 0;

      const browInnerUp =
        blendshapes.find(
          (b) => b.categoryName === "browInnerUp"
        )?.score || 0;

      const browDownLeft =
        blendshapes.find(
          (b) => b.categoryName === "browDownLeft"
        )?.score || 0;

      const browDownRight =
        blendshapes.find(
          (b) => b.categoryName === "browDownRight"
        )?.score || 0;

      console.log("Smile Left:", smileLeft);
      console.log("Smile Right:", smileRight);
      console.log("Frown Left:", frownLeft);
      console.log("Frown Right:", frownRight);
      console.log("Jaw Open:", jawOpen);
      console.log("Brow Inner Up:", browInnerUp);
      console.log("Brow Down Left",browDownLeft);
      console.log("brow Down Right",browDownRight);

      if (smileLeft > 0.2 && smileRight > 0.2) {
        setExpression("Happy");
        setEmoji("😊");
      } else if (
        frownLeft > 0.0001 &&
        frownRight > 0.0001 &&
        browDownLeft > 0.2 &&
        browDownRight > 0.2
      ) {
        setExpression("Sad");
        setEmoji("😢");
      } else if (
        jawOpen > 0.02 &&
        browInnerUp > 0.2
      ) {
        setExpression("Surprised");
        setEmoji("😲");
      } else {
        setExpression("Neutral");
        setEmoji("😐");
      }
    } else {
      setExpression("No Face Detected");
      setEmoji("❌");
    }
  };