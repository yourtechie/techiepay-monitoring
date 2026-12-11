
const express = require('express');
const client = require('prom-client');

const app = express();

client.collectDefaultMetrics();

const requests = new client.Counter({
    name: 'http_requests_total',
    help: 'Total HTTP requests',
    labelNames: ['method', 'route', 'status_code']
});

const duration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'HTTP request duration',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.1, 0.3, 0.5, 1, 2, 5]
});

app.use((req, res, next) => {
    if (req.path === '/metrics') return next();

    const end = duration.startTimer();

    res.on('finish', () => {
        const labels = {
            method: req.method,
            route: req.route?.path || 'unmatched',
            status_code: String(res.statusCode)
        };

        requests.inc(labels);
        end(labels);
    });

    next();
});

app.get('/', (req, res) => {
    res.json({
        service: 'TechiePay API',
        status: 'running',
        version: '1.0.0'
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

app.get('/api/payment', (req, res) => {
    const delay = Math.random() * 800 + 100;

    setTimeout(() => {
        if (Math.random() < 0.15) {
            return res.status(500).json({
                status: 'failed',
                message: 'Payment processing failed'
            });
        }

        res.json({
            status: 'success',
            message: 'Payment successful'
        });
    }, delay);
});

app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

app.listen(3000, '0.0.0.0', () => {
    console.log('TechiePay API running on port 3000');
});
