const express = require('express');
const { sanitizer } = require('@private/sanitizer-jsc21');

const app = express();

app.get('/', (req, res) => {
    const query = req.query.query;
    // FQN: @private/sanitizer-jsc21.sanitizer
    // LFN: sanitizer
    const sanitizedQuery = sanitizer(query);
    res.send(sanitizedQuery);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
