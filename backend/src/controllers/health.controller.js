import { ApiResponse } from '../utils/ApiResponse.js';

export function getHealthStatus(_req, res) {
  res.status(200).json(
    new ApiResponse(
      200,
      {
        status: 'ok',
        service: 'navbharat-live-backend',
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
      },
      'Service is healthy'
    )
  );
}
