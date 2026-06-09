## 1. 架构设计

```mermaid
graph TD
    A["Vue 3 应用层"] --> B["游戏组件 GolfGame.vue"]
    B --> C["Canvas 渲染层"]
    B --> D["物理引擎模块"]
    B --> E["控制面板组件"]
    B --> F["计分板组件"]
    
    D --> D1["BallPhysics 物理计算"]
    D --> D2["SlopeEffect 坡度影响"]
    D --> D3["Collision 碰撞检测"]
    
    C --> C1["GreenRender 果岭渲染"]
    C --> C2["BallRender 球渲染"]
    C --> C3["HoleRender 洞渲染"]
    
    G["游戏状态管理 composables/useGameState.ts"]
    H["关卡数据 data/holes.ts"]
```

## 2. 技术描述

- **前端框架**：Vue 3 + TypeScript + Vite
- **样式方案**：TailwindCSS 3
- **渲染引擎**：HTML5 Canvas 2D
- **状态管理**：Vue Composition API + reactive
- **物理模拟**：自研 2D 物理引擎（重力、摩擦力、坡度）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 游戏主界面 |

## 4. 核心模块设计

### 4.1 文件结构

```
src/
├── components/
│   ├── GolfGame.vue          # 主游戏组件
│   ├── ControlPanel.vue      # 推杆控制面板
│   ├── ScoreBoard.vue        # 计分板
│   └── GameOver.vue          # 游戏结束界面
├── composables/
│   ├── useGameState.ts       # 游戏状态管理
│   └── usePhysics.ts         # 物理引擎
├── data/
│   └── holes.ts              # 关卡数据
├── utils/
│   └── canvas.ts             # Canvas 工具函数
├── types/
│   └── game.ts               # 类型定义
├── App.vue
├── main.ts
└── style.css
```

### 4.2 类型定义

```typescript
// 球洞数据
interface Hole {
  id: number
  par: number              // 标准杆
  ballStart: { x: number; y: number }
  holePosition: { x: number; y: number }
  slopes: Slope[]           // 坡度区域
  obstacles: Obstacle[]     // 障碍物（沙坑等）
}

// 球状态
interface Ball {
  x: number
  y: number
  vx: number                // x方向速度
  vy: number                // y方向速度
  radius: number
  isMoving: boolean
}

// 推杆参数
interface Putter {
  power: number             // 力度 0-100
  angle: number             // 方向角度（弧度）
  isAiming: boolean
}

// 游戏状态
interface GameState {
  currentHole: number
  puttsPerHole: number[]
  totalPutts: number
  ball: Ball
  putter: Putter
  phase: 'aiming' | 'putting' | 'rolling' | 'holeComplete' | 'gameComplete'
}
```

## 5. 物理引擎说明

### 5.1 核心公式

- **坡度加速度**：`a = g * sin(θ) * friction_coefficient`
- **摩擦力减速**：`v *= (1 - friction * dt)`
- **碰撞反弹**：`v' = -v * restitution`

### 5.2 坡度影响系统

- 果岭被划分为多个坡度区域
- 每个区域有倾斜方向和角度
- 球在滚动时受区域坡度影响产生加速度

### 5.3 进洞判定

- 球心与洞心距离小于洞半径时判定进洞
- 需要满足速度阈值（过快会跳过洞口）
