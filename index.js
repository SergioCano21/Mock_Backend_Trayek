import express from "express";
import http from "http";

import { get_documents } from "./controllers/documents.js";
import { update_status, get_status } from "./controllers/status.js";
import {
  accept,
  arrived_destination,
  arrived_pickup,
  cancelled,
  completed,
  completed_unpaid,
  get_driver_position,
  get_ride,
  in_progress,
  rate_passenger,
  reject,
} from "./controllers/ride.js";
import { initSocket } from "./socket.js";
import { test_ride_cancelled, test_ride_expired, test_ride_request } from "./controllers/test.js";

const app = express();
const port = 3000;

const server = http.createServer(app);

initSocket(server);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/api/driver/document", get_documents);
app.get("/api/driver/status", get_status);
app.put("/api/driver/status", update_status);
app.get("/api/driver/ride", get_ride);
app.put("/api/driver/ride/reject/:rideId", reject);
app.put("/api/driver/ride/accept/:rideId", accept);
app.put("/api/driver/ride/arrived_pickup/:rideId", arrived_pickup);
app.put("/api/driver/ride/in_progress/:rideId", in_progress);
app.put("/api/driver/ride/arrived_destination/:rideId", arrived_destination);
app.put("/api/driver/ride/complete/:rideId", completed);
app.put("/api/driver/ride/complete_unpaid/:rideId", completed_unpaid);
app.put("/api/driver/ride/cancel_ride/:rideId", cancelled);
app.post("/api/ride/:rideId/rate_passenger", rate_passenger);
app.post("/api/mock/ride/ride_request", test_ride_request);
app.post("/api/mock/ride/ride_expired", test_ride_expired);
app.post("/api/mock/ride/ride_cancelled", test_ride_cancelled);
app.post("/api/driver/ride/location/", get_driver_position);

server.listen(port, () => {
  console.log(`Servidor iniciado en el puerto ${port}`);
});
