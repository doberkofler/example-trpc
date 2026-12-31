import path from 'node:path';
import express from 'express';
import {Database} from './database.ts';
import {trpcExpressMiddleware} from './router.ts';

const database = new Database();
const app = express();
const port = 3000;

// Request logger
app.use((req, _res, next) => {
	const now = new Date().toISOString();
	process.stdout.write(`[${now}] ${req.method} ${req.originalUrl}\n`);
	next();
});

// Configure proper MIME types for JavaScript modules before the static middleware
app.use((req, res, next) => {
	if (req.path.endsWith('.js')) {
		res.type('application/javascript');
	}
	next();
});

// TRPC middleware
app.use('/api', trpcExpressMiddleware(database));

// Serve static files from the build directory
app.use('/', express.static(path.resolve('build')));

// Catch all 404 - Route not found
app.use((req, res) => {
	process.stderr.write(`Not Found: ${req.originalUrl}\n`);
	res.status(404).send('Not Found');
});

app.listen(port, () => {
	process.stdout.write(`Server running at http://localhost:${port}\n`);
});
