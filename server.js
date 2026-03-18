const express = require('express');
const app = express();
const fs = require('fs');

app.use(express.json());

// API nhận dữ liệu từ client
app.post('/track', (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'];
    const time = new Date().toISOString();

    const data = {
        ip,
        time,
        userAgent,
        gps: req.body.gps || null
    };

    fs.appendFileSync('log.txt', JSON.stringify(data) + '\n');

    res.send({ status: "ok" });
});

// serve web
app.use(express.static('public'));

app.listen(3000, () => {
    console.log("Server chạy tại http://localhost:3000");
});
