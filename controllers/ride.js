import { ride } from "../const.js";

export const get_ride = (req, res) => {
  const json_res = {
    data: {
      activeRide: null,
      queuedRide: null,
      pendingRating: null,
    },
    message: "Ride fetched successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const reject = (req, res) => {
  const { rideId } = req.params;

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "REQUESTED",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const accept = (req, res) => {
  const { rideId } = req.params;

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "ACCEPTED",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const arrived_pickup = (req, res) => {
  const { rideId } = req.params;

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "ARRIVED_PICKUP",
        waitPassengerUntil: Date.now() + 3 * 60 * 1000,
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const in_progress = (req, res) => {
  const { rideId } = req.params;

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "IN_PROGRESS",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const arrived_destination = (req, res) => {
  const { rideId } = req.params;

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "ARRIVED_DESTINATION",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const completed = (req, res) => {
  const { rideId } = req.params;

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "COMPLETED",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const completed_unpaid = (req, res) => {
  const { rideId } = req.params;

  console.log("completed ride unpaid");

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "COMPLETED",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const cancelled = (req, res) => {
  const { rideId } = req.params;
  const { reason } = req.body;

  console.log("Reason: ", reason);

  const json_res = {
    data: {
      ride: {
        ...ride,
        id: rideId,
        status: "CANCELLED",
      },
    },
    message: "Ride updated successfully",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const rate_passenger = (req, res) => {
  const { rideId } = req.params;
  const { rating } = req.body;

  console.log("Rating: ", rating);

  res.status(200).json({});
};

export const get_driver_position = (req, res) => {
  const { latitude, longitude, heading } = req.body;

  console.log("Latitude: ", latitude);
  console.log("Longitude: ", longitude);
  console.log("Heading: ", heading);

  res.status(200).json();
};
