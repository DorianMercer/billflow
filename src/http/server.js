'use strict';

const { createApp } = require('./app');

const port = process.env.PORT || 3000;
createApp().listen(port, function () {
  console.log('billflow listening on :' + port);
});
