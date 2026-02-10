import React from "react";
import Camera from "./Camera";

const WebCam_v2 = ({
   handleCameraCapture = () => null,
   screenshotQuality = "0.95",
   screenshotFormat = "image/jpeg",
   constraints = {
      audio: false,
      video: { facingMode: "environment" },
   },
   onClose,
}) => {
   return (
      <Camera
         onCapture={handleCameraCapture}
         screenshotQuality={screenshotQuality}
         screenshotFormat={screenshotFormat}
         constraints={constraints}
         onClose={onClose}
      />
   );
};

export default WebCam_v2;
