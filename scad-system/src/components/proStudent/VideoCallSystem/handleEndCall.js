/**
 * Implementation of handleEndCall for VideoCallInterface components
 * This is a temporary helper file to fix the call ending notification
 */

import GrayPopupNotification from "../../common/NotificationSystem/GrayPopupNotification";

// For ProStudent version
export const handleEndCallProStudent = (streamRef, onEndCall, participant, addNotification) => {
  // Stop all media tracks when ending the call
  if (streamRef.current) {
    const tracks = streamRef.current.getTracks();
    tracks.forEach(track => track.stop());
    streamRef.current = null;
  }
  
  if (onEndCall) onEndCall();
  
  // Use the gray notification for call endings
  addNotification({
    component: GrayPopupNotification,
    props: {
      message: `Call with ${participant?.name || 'User'} ended`,
    }
  });
};

// For SCAD Office version
export const handleEndCallScadOffice = (streamRef, onEndCall, participant, addNotification) => {
  // Stop all media tracks when ending the call
  if (streamRef.current) {
    const tracks = streamRef.current.getTracks();
    tracks.forEach(track => track.stop());
    streamRef.current = null;
  }
  
  if (onEndCall) onEndCall();
  
  // Use the gray notification for call endings
  addNotification({
    component: GrayPopupNotification,
    props: {
      message: `Call with ${participant?.name || 'User'} ended`,
    }
  });
};
