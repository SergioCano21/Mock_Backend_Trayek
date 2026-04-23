import { getStomp } from "../socket.js";

export const test_ride_request = (req, res) => {
  const { driverId, ride } = req.body;

  stompSend(`/topic/driver/${driverId}/request`, {
    ...ride,
    expiredAt: Date.now() + 20 * 1000,
  });

  res.status(200).json({ success: true });
};

export const test_ride_cancelled = (req, res) => {
  const { driverId, ride } = req.body;

  stompSend(`/topic/driver/${driverId}/cancelled`, ride);

  res.status(200).json({ success: true });
};

export const test_ride_expired = (req, res) => {
  const { driverId, ride } = req.body;

  stompSend(`/topic/driver/${driverId}/expired`, ride);

  res.status(200).json({ success: true });
};

const stompSend = (topic, payload) => {
  const safe = JSON.stringify(payload).replace(
    /[^\x00-\x7F]/g,
    (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
  getStomp().send(topic, {}, safe);
};
