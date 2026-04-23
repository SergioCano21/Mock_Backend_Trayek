export const get_status = (req, res) => {
  const json_res = {
    data: {
      status: "OFFLINE",
    },
    message: "Message",
    status: 200,
  };

  res.status(200).json(json_res);
};

export const update_status = (req, res) => {
  const status = req.body.status;
  const json_res = {
    data: {
      status,
    },
    message: "Message",
    status: 200,
  };

  res.status(200).json(json_res);
};
