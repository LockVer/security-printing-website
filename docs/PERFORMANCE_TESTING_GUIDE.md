# 性能检测指南

## 如何检测3D背景和动画性能

本指南提供多种方法来测试网站性能优化效果。

---

## 方法1：Chrome DevTools Performance 分析（最专业）

### 步骤：

1. **打开Chrome开发者工具**
   - Windows/Linux: `F12` 或 `Ctrl+Shift+I`
   - Mac: `Cmd+Option+I`

2. **切换到 Performance 标签**
   - 点击顶部的 "Performance" 选项卡

3. **开始录制**
   - 点击左上角的 **录制按钮** (圆形图标)
   - 或按 `Ctrl+E` (Windows) / `Cmd+E` (Mac)

4. **执行测试操作**（录制20-30秒）
   - 在页面顶部停留3秒（观察3D背景）
   - 慢速滚动到底部
   - 快速滚动到顶部
   - 在Gallery区域停留并等待自动切换
   - 鼠标hover到导航栏项目

5. **停止录制**
   - 再次点击录制按钮停止

6. **分析结果**

### 关键指标查看：

#### A. FPS（帧率）图表
**位置：** 录制结果顶部的绿色/红色条形图

```
🟢 绿色 = 60fps (流畅)
🟡 黄色 = 30-60fps (一般)
🔴 红色 = <30fps (卡顿)
```

**目标：**
- 优化前：绿色占比 < 50%
- 优化后：绿色占比 > 80%

#### B. CPU 使用率
**位置：** Main区域的火焰图

**查看方式：**
- 展开 "Main" 线程
- 查看黄色/紫色区块占比

**目标：**
- 优化前：黄色（Scripting）块密集，有长任务（>50ms）
- 优化后：黄色块稀疏，任务时长 <16ms

#### C. GPU 内存
**位置：** 底部Summary面板

**目标：**
- 优化前：GPU Memory >150MB
- 优化后：GPU Memory <100MB

#### D. 长任务检测
**位置：** 火焰图中的红色三角标记

**目标：**
- 优化前：多个红色标记（长任务）
- 优化后：无或极少红色标记

---

## 方法2：FPS Meter（实时监控）

### 步骤：

1. **打开Chrome DevTools**
   - 按 `F12`

2. **启用FPS显示**
   - 按 `Ctrl+Shift+P` (Windows) 或 `Cmd+Shift+P` (Mac)
   - 输入 "fps"
   - 选择 "Show frames per second (FPS) meter"

3. **观察实时FPS**
   - 屏幕左上角会出现FPS计数器
   - 显示当前帧率和GPU使用情况

### 测试场景：

| 场景 | 优化前预期 | 优化后目标 |
|------|-----------|-----------|
| 静止页面（3D背景运行） | 35-45 fps | **55-60 fps** |
| 慢速滚动 | 25-35 fps | **50-60 fps** |
| 快速滚动 | 15-25 fps | **45-55 fps** |
| Gallery切换 | 30-40 fps | **55-60 fps** |

---

## 方法3：Chrome 渲染性能统计

### 步骤：

1. **启用渲染统计**
   - 打开DevTools
   - 按 `Ctrl+Shift+P` / `Cmd+Shift+P`
   - 输入 "rendering"
   - 选择 "Show Rendering"

2. **勾选以下选项**
   - ✅ **Frame Rendering Stats**（帧渲染统计）
   - ✅ **Paint flashing**（重绘闪烁）
   - ✅ **Layer borders**（图层边界）

3. **观察指标**

#### Frame Rendering Stats（右上角）
显示实时性能数据：

```
Frames: 60/60 (100%)     // 达到60fps的帧数比例
Frame Time: 8-12ms       // 每帧耗时（目标<16.67ms）
GPU: 45%                 // GPU占用率
```

**目标：**
- Frames: >90%
- Frame Time: <16ms
- GPU: <70%

#### Paint Flashing（绿色闪烁）
**观察要点：**
- 滚动时绿色闪烁越少越好
- 只有变化区域应该闪烁

#### Layer Borders（橙色边框）
**观察要点：**
- 3D背景应该是独立图层（橙色边框）
- Gallery图片应该是独立图层

---

## 方法4：Lighthouse 性能评分

### 步骤：

1. **打开DevTools的Lighthouse标签**
   - F12 → Lighthouse

2. **配置测试**
   - 勾选 "Performance"
   - 设备选择 "Desktop" 或 "Mobile"
   - 点击 "Analyze page load"

3. **查看报告**

### 关键指标：

| 指标 | 优化前 | 优化后目标 |
|------|-------|-----------|
| Performance Score | 50-70 | **>85** |
| First Contentful Paint (FCP) | >2s | **<1.5s** |
| Largest Contentful Paint (LCP) | >3s | **<2.5s** |
| Total Blocking Time (TBT) | >500ms | **<200ms** |
| Cumulative Layout Shift (CLS) | >0.1 | **<0.1** |

---

## 方法5：手动对比测试（最直观）

### A. 创建性能对比分支

```bash
# 保存当前优化后的代码
git stash

# 切换到优化前的提交
git checkout <优化前的commit-hash>

# 测试优化前性能
# 记录FPS和主观感受

# 切回优化后的代码
git checkout feature/animation-design
git stash pop

# 测试优化后性能
# 对比记录
```

### B. 录屏对比
1. 使用屏幕录制软件（如OBS）
2. 录制优化前后的相同操作
3. 慢动作播放对比流畅度

---

## 方法6：使用 stats.js（开发者专用）

### 安装：

```bash
npm install stats.js
```

### 使用代码：

在 `src/App.jsx` 添加：

```javascript
import { useEffect } from 'react';
import Stats from 'stats.js';

function App() {
  useEffect(() => {
    // 仅在开发环境启用
    if (import.meta.env.DEV) {
      const stats = new Stats();
      stats.showPanel(0); // 0: fps, 1: ms, 2: mb
      document.body.appendChild(stats.dom);
      stats.dom.style.position = 'fixed';
      stats.dom.style.top = '80px';
      stats.dom.style.left = '0';
      stats.dom.style.zIndex = '99999';

      function animate() {
        stats.begin();
        stats.end();
        requestAnimationFrame(animate);
      }
      requestAnimationFrame(animate);

      return () => {
        document.body.removeChild(stats.dom);
      };
    }
  }, []);

  return (
    // ... 你的组件
  );
}
```

**显示内容：**
- 左上角显示实时FPS
- 点击可切换到ms（帧时间）和MB（内存）

---

## 性能评估清单

### ✅ 优化成功的标志：

- [ ] FPS稳定在55-60fps（绿色区域>80%）
- [ ] 长任务（>50ms）减少>70%
- [ ] GPU内存占用<100MB
- [ ] 滚动时无明显卡顿
- [ ] Gallery切换流畅无延迟
- [ ] CPU占用率降低>30%
- [ ] Lighthouse性能分数>85

### ⚠️ 需要进一步优化的标志：

- [ ] FPS频繁低于45fps
- [ ] 滚动时有明显掉帧
- [ ] GPU占用率>80%
- [ ] 存在多个长任务
- [ ] 主观感觉仍然卡顿

---

## 推荐测试流程

### 完整性能测试（15分钟）：

1. **基准测试**（5分钟）
   - 开启FPS Meter
   - 开启Frame Rendering Stats
   - 记录各场景FPS数据

2. **详细分析**（5分钟）
   - Performance录制完整操作
   - 分析CPU/GPU使用情况
   - 检查长任务

3. **Lighthouse评分**（3分钟）
   - 运行完整分析
   - 记录分数

4. **主观评估**（2分钟）
   - 对比优化前录屏
   - 评估流畅度改善

---

## 常见性能问题诊断

### 如果FPS仍然低：

1. **检查GPU占用**
   - 如果GPU>90%：WebGL渲染仍然过重
   - 解决：进一步降低着色器复杂度

2. **检查CPU占用**
   - 如果黄色（Scripting）块密集：JavaScript执行过多
   - 解决：检查是否有不必要的计算

3. **检查内存**
   - 如果内存持续增长：可能有内存泄漏
   - 解决：检查事件监听器清理

### 如果滚动卡顿：

1. 检查Paint Flashing
2. 确认是否使用了`transform`和`opacity`
3. 检查是否有强制同步布局

---

## 快速检测命令（推荐）

对于快速测试，使用这个简单流程：

1. **F12** → **Performance** → **录制20秒** → **停止**
2. 查看FPS图表绿色占比
3. 查看是否有红色三角（长任务）
4. 对比优化前后的截图

**评判标准：**
- ✅ 好：绿色>80%，无红色三角
- ⚠️ 一般：绿色50-80%，少量红色三角
- ❌ 差：绿色<50%，多个红色三角

---

**文档版本：** 1.0
**创建时间：** 2025-01-19
**用途：** 检测3D背景性能优化效果
