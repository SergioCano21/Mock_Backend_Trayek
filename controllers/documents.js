export const get_documents = (req, res) => {
  console.log("Get docs");
  const json_res = {
    data: {
      documents: {
        DRIVER_AVATAR: { status: "APPROVED" },
        DRIVER_ID_FRONT: { status: "APPROVED" },
        DRIVER_ID_BACK: { status: "APPROVED" },
        DRIVER_LICENSE: { status: "APPROVED" },
        DRIVER_PROOF_ADDRESS: { status: "APPROVED" },
        DRIVER_TAX_COMPLIANCE: { status: "APPROVED" },
        DRIVER_BACKGROUND_CHECK: { status: "APPROVED" },
      },
    },
    message: "Message",
    status: 200,
  };
  res.status(200).json(json_res);
};
