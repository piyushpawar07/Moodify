import {
  FaceLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

// Must match the installed @mediapipe/tasks-vision version. "@latest" can load
// a WASM runtime that is incompatible with the bundled JS and breaks init.
const MEDIAPIPE_WASM_URL =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm";

const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

// Shared across mounts so StrictMode / remounts don't create duplicate models
let faceLandmarkerPromise = null;

const createFaceLandmarker = async (delegate) => {
  const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_URL);

  return FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: MODEL_URL,
      delegate,
    },
    outputFaceBlendshapes: true,
    runningMode: "VIDEO",
    numFaces: 1,
  });
};

export const initializeFaceLandmarker = async (faceLandmarkerRef) => {
  if (faceLandmarkerRef.current) return faceLandmarkerRef.current;

  if (!faceLandmarkerPromise) {
    // Try GPU first, fall back to CPU on machines without WebGL support
    faceLandmarkerPromise = createFaceLandmarker("GPU")
      .catch(() => createFaceLandmarker("CPU"))
      .catch((error) => {
        faceLandmarkerPromise = null; // allow a retry later
        throw error;
      });
  }

  faceLandmarkerRef.current = await faceLandmarkerPromise;
  return faceLandmarkerRef.current;
};

export const startCamera = async (videoRef) => {
  try {
    if (videoRef.current && videoRef.current.srcObject) return;

    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
    });

    if (videoRef.current) {
      if (videoRef.current.srcObject) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      videoRef.current.srcObject = stream;
      try {
        await videoRef.current.play();
      } catch (playError) {
        if (playError.name !== "AbortError") {
          console.error("Error playing video:", playError);
        }
      }
    } else {
      stream.getTracks().forEach(track => track.stop());
    }
  } catch (error) {
    console.error("Error accessing camera:", error);
    throw error;
  }
};

export const detectFace = async (
  videoRef,
  faceLandmarkerRef,
  setExpression
) => {
  const video = videoRef.current;

  if (!video || !video.srcObject) {
    setExpression("camera not available");
    return null;
  }

  // Video must have a decoded frame before MediaPipe can read it
  if (video.readyState < 2 || !video.videoWidth) {
    setExpression("camera is starting, try again");
    return null;
  }

  let faceLandmarker = faceLandmarkerRef.current;

  if (!faceLandmarker) {
    setExpression("loading model...");
    try {
      faceLandmarker = await initializeFaceLandmarker(faceLandmarkerRef);
    } catch (error) {
      console.error("Failed to load face model:", error);
      setExpression("failed to load face model");
      return null;
    }
  }

  const results = faceLandmarker.detectForVideo(
    video,
    performance.now()
  );

  if (!results.faceBlendshapes?.length) {
    setExpression("no face detected");
    return null;
  }

  const blendshapes = results.faceBlendshapes[0].categories;

  const getScore = (name) =>
    blendshapes.find((b) => b.categoryName === name)?.score || 0;

  const smileLeft = getScore("mouthSmileLeft");
  const smileRight = getScore("mouthSmileRight");

  const frownLeft = getScore("mouthFrownLeft");
  const frownRight = getScore("mouthFrownRight");

  const jawOpen = getScore("jawOpen");

  const browInnerUp = getScore("browInnerUp");

  const browDownLeft = getScore("browDownLeft");
  const browDownRight = getScore("browDownRight");

  let mood = "neutral";

  if (smileLeft > 0.2 && smileRight > 0.2) {
    mood = "happy";
  } else if (
    frownLeft > 0.0001 &&
    frownRight > 0.0001 &&
    browDownLeft > 0.2 &&
    browDownRight > 0.2
  ) {
    mood = "sad";
  } else if (
    jawOpen > 0.02 &&
    browInnerUp > 0.2
  ) {
    mood = "surprised";
  }

  setExpression(mood);

  return mood;
};