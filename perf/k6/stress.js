import { authenticate, exerciseMixedTraffic } from './common.js'

export const options = {
  stages: [
    { duration: '2m', target: 50 },
    { duration: '3m', target: 100 },
    { duration: '3m', target: 150 },
    { duration: '3m', target: 200 },
    { duration: '2m', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.02'],
  },
}

export function setup() {
  return { token: authenticate() }
}

export default function (data) {
  exerciseMixedTraffic(data.token)
}
