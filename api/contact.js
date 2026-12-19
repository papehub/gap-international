import { onRequest } from '../functions/api/contact.js'

export default {
  fetch(request) {
    return onRequest({ request, env: process.env })
  }
}
