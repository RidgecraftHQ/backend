module.exports = {
  routeLead: (lead) => {
    if (!lead || !lead.email) {
      return "invalid";
    }

    if (lead.email.endsWith("@gmail.com")) {
      return "gmail";
    }

    return "general";
  }
};
