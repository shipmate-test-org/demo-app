const express = require('express');
const app = express();
app.use(express.json());
app.use('/api/dentists', require('./dentists'));
app.listen(3001, () => console.log('API phòng khám Smile chạy ở cổng 3001'));
module.exports = app;
