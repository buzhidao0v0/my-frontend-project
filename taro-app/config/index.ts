import type { UserConfigExport } from '@tarojs/cli'

const config: UserConfigExport = {
  projectName: 'awards-tracker',
  date: '2024-01-01',
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: [],
  defineConstants: {},
  copy: {
    patterns: [],
    options: {}
  },
  framework: 'react',
  compiler: 'webpack5',
  cache: {
    enable: false
  },
  mini: {
    webpackChain(chain) {
      // Disable code splitting for miniprogram to avoid chunk loading issues
      chain.optimization.splitChunks({
        cacheGroups: {
          default: false,
          defaultVendors: false,
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            enforce: true,
            reuseExistingChunk: true,
          },
        },
      })

      // 关闭代码压缩，生成可读的编译产物
      // 注意：这只在 production 模式下需要，dev 模式默认不压缩
      // 使用 Taro 原生配置 mini.terser.enable: false 更优雅（见 prod.ts）
      if (process.env.NODE_ENV === 'production') {
        chain.optimization.minimize(false)
        // 清除 Taro 内部注入的 TerserPlugin
        chain.optimization.minimizers.clear()
      }
    },
    postcss: {
      pxtransform: {
        enable: true,
        config: {}
      },
      url: {
        enable: true,
        config: {
          limit: 1024
        }
      },
      cssModules: {
        enable: false,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      }
    }
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    postcss: {
      autoprefixer: {
        enable: true,
        config: {}
      },
      cssModules: {
        enable: false,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      }
    }
  }
}

export default () => {
  return config
}
