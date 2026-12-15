# pnpm + workspace 构建模式

## 安装
### node 版本
` nvm use 18 `

### 使用 pnpm 安装依赖和启动
如果本地没有安装过 pnpm

`npm install -g pnpm`

### 安装项目依赖
`pnpm install`

### 启动项目
`pnpm run dev`

### 启动单个应用
`pnpm -F ./apps/main run start`

### 构建项目
`pnpm run build`

## 目录结构

## 目录结构
├── apps/                   # 应用  
│ ├── main                  # 主应用  
│ └── ......                # 其他应用  
├── packages/               # 可复用库  
│ ├── ui                    # 基础组件  
│ └── ......                # 其他公共包  
├── scripts/                # 自动化脚本  
├── pnpm-workspace.yaml     # pnpm 工作空间配置  
└── package.json            # 项目依赖配置文件

## 公共包

### 初始化
1. 在 `packages` 下创建公共包文件夹 `ui`
2. 使用 `npx create-dumi` 创建一个 dumi 项目

### 使用公共包
在其他应用中，可以通过以下方式使用公共包：
1. 在 `apps` 下创建应用文件夹
2. 初始化项目
3. 在 `package.json` 中添加依赖 `"@vtx/ui": "workspace:*"`


### 公共包更新方式

当packages目录下的公共包代码发生更改时，可以通过以下方式更新包：

1. 在工作空间根目录下运行以下命令来更新所有包的依赖：
   `pnpm install`

2. 如果需要强制重新安装所有依赖，可以运行：
   `pnpm install --force`

3. 如果只想更新特定的包，可以使用：
   `pnpm update <package-name>`

4. 在开发过程中，如果修改了本地包，pnpm workspace会自动链接这些包，确保其他应用能使用到最新的代码。
