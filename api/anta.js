import { onRequest } from '../functions/api/anta.js'

export default {
  fetch(request) {
    return onRequest({ request, env: process.env })
  }
}
