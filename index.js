import { Client } from '@elastic/elasticsearch';
import { config } from './config.js';
import { writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';

const client = new Client({
  node: config.host,
  auth: {
    username: config.username,
    password: config.password
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function extractUniqueValues() {
  const uniqueValues = [];
  let afterKey = null;

  do {
    const body = {
      size: 0,
      aggs: {
        unique_values: {
          composite: {
            size: config.batchSize,
            sources: [
              {
                value: {
                  terms: {
                    field: config.field,
                    missing_bucket: false
                  }
                }
              }
            ],
            ...(afterKey && { after: afterKey })
          }
        }
      }
    };

    const response = await client.search({
      index: config.index,
      body
    });

    const buckets = response.aggregations.unique_values.buckets;
    uniqueValues.push(...buckets.map(bucket => bucket.key.value));
    afterKey = response.aggregations.unique_values.after_key;

    console.log(`Extracted ${uniqueValues.length} unique values...`);
  } while (afterKey);

  const outputPath = `output/${config.index}-${config.field}.json`;
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(uniqueValues, null, 2));

  console.log(`\nTotal unique values: ${uniqueValues.length}`);
  console.log(`Saved to: ${outputPath}`);
}

extractUniqueValues().catch(console.error);

