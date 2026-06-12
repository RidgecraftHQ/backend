module.exports = {
  scoreLead: (lead) => {
    if (!lead || !lead.email) return 0;

    if (lead.email.includes("test")) return 1;

    return 5;
  }
};
