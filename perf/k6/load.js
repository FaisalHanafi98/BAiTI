import { authenticate, exerciseMixedTraffic } from './common.js'

export const options = {
  vus: 50,
  duration: '10m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    'http_req_duration{endpoint:dashboard}': ['p(95)<200'],
    'http_req_duration{endpoint:bills}': ['p(95)<200'],
    'http_req_duration{endpoint:complaints}': ['p(95)<200'],
    'http_req_duration{endpoint:maintenance}': ['p(95)<200'],
  },
}

export function setup() {
  return { token: authenticate() }
}

export default function (data) {
  exerciseMixedTraffic(data.token)
}
