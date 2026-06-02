# 待办事项应用 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A[React 组件] --> B[状态管理 - useState/useReducer]
        B --> C[本地存储 - LocalStorage]
    end
    subgraph "数据层"
        C --> D[待办事项数据]
    end
```

## 2. 技术说明

- **前端框架**: React@18 + TypeScript
- **构建工具**: Vite@5
- **样式方案**: Tailwind CSS@3
- **动画库**: Motion (Framer Motion)
- **图标**: Lucide React
- **后端服务**: 无（纯前端应用）
- **数据存储**: LocalStorage（浏览器本地存储）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 主页面 - 待办事项列表 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    TODO {
        string id PK "唯一标识符"
        string title "任务标题"
        string description "任务描述"
        string priority "优先级: high/medium/low"
        boolean completed "完成状态"
        string dueDate "截止日期"
        string category "分类"
        string createdAt "创建时间"
        string updatedAt "更新时间"
    }
```

### 4.2 TypeScript 类型定义

```typescript
type Priority = 'high' | 'medium' | 'low';

interface Todo {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
  dueDate?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
}

interface TodoStats {
  total: number;
  active: number;
  completed: number;
}
```

## 5. 项目结构

```
src/
├── components/
│   ├── TodoCard.tsx          # 待办事项卡片组件
│   ├── TodoForm.tsx          # 添加/编辑表单组件
│   ├── TodoList.tsx          # 待办列表组件
│   ├── FilterBar.tsx         # 筛选栏组件
│   ├── Header.tsx            # 头部组件
│   └── Modal.tsx             # 模态框组件
├── hooks/
│   ├── useTodos.ts           # 待办事项状态管理Hook
│   └── useLocalStorage.ts    # 本地存储Hook
├── utils/
│   ├── storage.ts           # 存储工具函数
│   └── helpers.ts            # 辅助函数
├── types/
│   └── todo.ts               # 类型定义
├── App.tsx                   # 主应用组件
├── main.tsx                  # 应用入口
└── index.css                 # 全局样式
```

## 6. 核心功能实现

### 6.1 本地存储
- 使用 LocalStorage 持久化数据
- 自动保存和加载待办事项
- 数据格式为 JSON

### 6.2 状态管理
- 使用 React Hooks (useState/useReducer) 管理状态
- 自定义 Hook 封装待办事项逻辑
- 实时同步到本地存储

### 6.3 动画效果
- 使用 Motion 库实现流畅动画
- 列表项添加/删除动画
- 完成状态切换动画
- 页面加载入场动画

## 7. 性能优化

- 使用 React.memo 优化组件渲染
- 使用 useMemo/useCallback 优化计算和回调
- 列表使用虚拟滚动（如任务数量过多）
- 懒加载非关键组件