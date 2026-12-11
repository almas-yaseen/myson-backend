const path = require('node:path');

const backendRoot = path.join(__dirname, '..');
const configuredUploadDir = process.env.UPLOAD_DIR?.trim();

const uploadDir = configuredUploadDir
    ? path.resolve(backendRoot, configuredUploadDir)
    : path.join(backendRoot, 'public', 'images');

module.exports = uploadDir;
