// Static import — bắt buộc khai báo type
import config from './config.json' with { type: 'json' };
console.log(config.apiKey);

// Dynamic import
const data = await import('./data.json', { with: { type: 'json' } });
console.log(data.default);
