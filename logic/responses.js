module.exports = {
  success: (lead) => ({
    status: "success",
    message: "Lead processed successfully",
    lead
  }),

  error: (msg) => ({
    status: "error",
    message: msg
  })
};
