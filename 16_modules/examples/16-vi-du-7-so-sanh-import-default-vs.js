// ✅ Default — đặt tên tùy ý
import MyLogger from './logger.js';

// ✅ Named — phải đúng tên export
import { loggerFunction } from './logger.js';

// ✅ Namespace — tất cả vào object
import * as Logger from './logger.js';
Logger.loggerFunction('msg');
Logger.TYPE_LOG; // undefined nếu không export named
