# 更新日志

## 2026-05-24

### improve: 依赖升级与 pnpm 迁移

- 包管理器切换为 pnpm 11.2.2，加入 `pnpm-lock.yaml` 与 `pnpm-workspace.yaml`，移除 `yarn.lock`。
- 运行依赖升级至稳定主版本，覆盖 Vue 3.5、Vue Router 5、Pinia 3、Swiper 12、Element Plus 2.14、Axios 1.16 等。
- 构建与类型链升级至 Vite 8、TypeScript 6、Vue TSC 3、Vue 插件 6/5 系列。
- Tailwind CSS 迁移至 v4，改用 `@tailwindcss/vite` 接入，全局样式入口由 Sass 调整为 CSS。
- Banner 组件适配 Swiper 12 Navigation 模块，保留歌曲 banner 点击播放逻辑。
- 加入 Vitest、Vue Test Utils、happy-dom 与 Pinia 测试工具，增加 Banner 组件单元测试。
- README 本地开发命令切换为 pnpm，并声明 Node.js 22.13+ 与 pnpm 11 要求。
- Vite 本地开发与预览服务固定监听 `127.0.0.1`，降低 localhost IPv6 解析导致的端口监听失败风险。
