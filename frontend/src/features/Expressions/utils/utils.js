import {
  FaceLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

export const initializeFaceLandmarker = async (faceLandmarkerRef) => {
  try {
    if (faceLandmarkerRef.current) return;
    
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    faceLandmarkerRef.current =
      await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
        },
        outputFaceBlendshapes: true,
        runningMode: "VIDEO",
        numFaces: 1,
      });
  } catch (error) {
    console.error(error);
  }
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
  }
};

export const detectFace = async (
  videoRef,
  faceLandmarkerRef,
  setExpression
) => {
  const video = videoRef.current;
  const faceLandmarker = faceLandmarkerRef.current;

  if (!video || !faceLandmarker) return null;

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