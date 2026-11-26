import { authenticate, exerciseMixedTraffic } from './common.js'

export const options = {
  vus: 20,
  duration: '2h',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<250'],
  },
}

export function setup() {
  return { token: authenticate() }
}

export default function (data) {
  exerciseMixedTraffic(data.token)
}
