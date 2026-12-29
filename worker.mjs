import { handleCloudflareRequest } from './dist/creaciones-maye/server/server.mjs';

export default {
  fetch(request, environment) {
    return handleCloudflareRequest(request, environment);
  },
};
