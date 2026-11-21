// Default import — đặt tên tùy ý
import main from './module.js';

// Named import — phải đúng tên
import { PI, greet, Person } from './module.js';

// Namespace import — tất cả vào object
import * as math from './module.js';
math.PI; math.greet('World');

// Rename khi import
import { greet as sayHello } from './module.js';

// Side-effect only (chạy code, không lấy gì)
import './module.js';
