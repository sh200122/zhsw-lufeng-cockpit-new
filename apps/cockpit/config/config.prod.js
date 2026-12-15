import { defineConfig } from 'umi';
import fs from 'fs';
import config from './config';
/**
 * 此为生产环境的配置文件
 */
export default defineConfig({
    // 设置要复制到输出目录的文件或文件夹。
    copy: fs.existsSync('menu.json')
        ? [
              {
                  from: 'menu.json',
                  to: 'dist/resources/json/menu.json',
              },
              ...(config.copy || []),
          ]
        : [...(config.copy || [])],
    codeSplitting:{
        jsStrategy: 'granularChunks'
    },
});
