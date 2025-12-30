import dotenv from 'dotenv';

dotenv.config();

const esHost = process.env.ES_HOST;
const esUsername = process.env.ES_USERNAME;
const esPassword = process.env.ES_PASSWORD;
const esIndex = process.env.ES_INDEX;
const esField = process.env.ES_FIELD;
const esBatchSize = parseInt(process.env.ES_BATCH_SIZE || '0', 10);

if (!esHost) throw new Error('ES_HOST is required');
if (!esUsername) throw new Error('ES_USERNAME is required');
if (!esPassword) throw new Error('ES_PASSWORD is required');
if (!esIndex) throw new Error('ES_INDEX is required');
if (!esField) throw new Error('ES_FIELD is required');
if (!esBatchSize) throw new Error('ES_BATCH_SIZE is required');

export const config = {
  host: esHost,
  username: esUsername,
  password: esPassword,
  index: esIndex,
  field: esField,
  batchSize: esBatchSize
};

