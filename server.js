const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(bodyParser.json());

const leadsFile = path.join(__dirname, 'logic', 'data', 'leads.json');

const scoring = require('./logic/scoring');
const routing = require('./logic/routing');
const responses = require('./logic/responses');

app.post('/lead', (req, res) => {
  const lead = req.body;

  const score = scoring(lead);
  const route = routing(score);
  const response = responses(route);

  const savedLead = {
    ...lead,
    score,
    route,
    response,
    timestamp: new Date().toISOString()
  };

  const leads = JSON.parse(fs.readFileSync(leadsFile, 'utf8'));
  leads.push(savedLead);
  fs.writeFileSync(leadsFile, JSON.stringify(leads, null, 2));

  res.json(savedLead);
});
app.post('/api/leads', (req, res) => {
  const lead = req.body;
  console.log('Received lead:', lead);
  res.status(200).json({
    status: 'success',
    message: 'Lead received successfully',
    lead
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
