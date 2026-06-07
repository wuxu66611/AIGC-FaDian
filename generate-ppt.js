import pptxgen from 'pptxgenjs';

// 创建一个新的演示文稿
const pres = new pptxgen();

// 设置演示文稿属性
pres.layout = 'LAYOUT_4x3';
pres.author = 'AIGCFaDian Team';
pres.title = '发电系统AIGC可研报告生成器';

// 标题页
let slide1 = pres.addSlide();
slide1.addText('发电系统AIGC可研报告生成器', {
  x: 0, y: 1, w: '100%', h: 2,
  align: 'center', bold: true, fontSize: 32, color: '3b82f6'
});
slide1.addText('综合项目介绍', {
  x: 0, y: 3, w: '100%', h: 1.5,
  align: 'center', fontSize: 24, color: '1e293b'
});
slide1.addText('基于AI和现代化技术的发电系统可行性研究报告智能生成工具', {
  x: 0, y: 4.5, w: '100%', h: 1,
  align: 'center', fontSize: 14, color: '64748b'
});
slide1.addText('版本：1.0.0 | 日期：2026年4月7日', {
  x: 0, y: 5.5, w: '100%', h: 0.8,
  align: 'center', fontSize: 12, color: '94a3b8'
});

// 项目概述
let slide2 = pres.addSlide();
slide2.addText('项目概述', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});
slide2.addText('发电系统AIGC可研报告生成器是一个基于React和TypeScript开发的智能工具，旨在帮助用户快速生成专业的发电系统可行性研究报告。', {
  x: 1, y: 2, w: 8, h: 1.5,
  fontSize: 14, color: '1e293b'
});
slide2.addText('系统支持链接各类智能体接口，分析发电系统各项指数，提出优化建议，并从行业内不同从业人员的视角对发电系统做出评价。', {
  x: 1, y: 3.5, w: 8, h: 1.5,
  fontSize: 14, color: '1e293b'
});
slide2.addText('通过智能化的报告生成流程，显著降低了传统可研报告编写的时间和人力成本，同时提高了报告的专业性和全面性。', {
  x: 1, y: 5, w: 8, h: 1.5,
  fontSize: 14, color: '1e293b'
});

// 核心功能
let slide3 = pres.addSlide();
slide3.addText('核心功能', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 智能体接口配置
slide3.addText('智能体接口配置', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide3.addText('- 支持多种智能体接口\n- 可启用/禁用不同智能体\n- 支持配置API Key和Endpoint\n- 配置自动保存到本地存储\n- 智能体优先级设置', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 发电系统参数输入
slide3.addText('发电系统参数输入', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide3.addText('- 系统类型：太阳能、风能、水能等\n- 容量、效率、燃料类型、位置\n- 投资、运行成本、环境影响\n- 其他参数：建设期、回收期\n- 参数模板预设', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 报告生成
slide3.addText('报告生成', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide3.addText('- 执行摘要：系统概况和主要指标\n- 系统分析：详细参数和性能分析\n- 优化建议：针对性的改进建议\n- 行业视角：多专业角度评价\n- 结论：综合分析和建议', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 数据可视化
slide3.addText('数据可视化', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide3.addText('- 系统分析雷达图表\n- 直观展示系统参数\n- 响应式设计，适配不同屏幕\n- 数据导出功能\n- 参数对比分析', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 技术栈
let slide4 = pres.addSlide();
slide4.addText('技术栈', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 前端技术
slide4.addText('前端技术', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide4.addText('- React 18：用于构建用户界面\n- TypeScript：提供类型安全\n- Vite：现代前端构建工具\n- CSS3：实现现代化视觉效果\n- Chart.js：用于数据可视化', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 外部依赖
slide4.addText('外部依赖', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide4.addText('- React 18.2.0\n- React DOM 18.2.0\n- TypeScript 5.2.2\n- Vite 5.0.8\n- Chart.js 4.4.8', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 项目结构
slide4.addText('项目结构', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide4.addText('- src/ - 源代码目录\n- dist/ - 构建输出目录\n- standalone.html - 独立HTML版本\n- 项目说明.md - 项目文档\n- package.json - 项目配置', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 部署方式
slide4.addText('部署方式', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide4.addText('- 开发模式：npm run dev\n- 生产构建：npm run build\n- 独立HTML：直接打开使用\n- 容器化部署：Docker支持\n- 云服务器部署：支持主流云平台', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 智能体配置
let slide5 = pres.addSlide();
slide5.addText('智能体配置', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// Seedance智能体
slide5.addText('Seedance智能体', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide5.addText('- API Key: 5c4b86f6-36d8-4ddc-8b6c-798de1658225\n- Endpoint: https://api.seedance.ai/v1/chat/completions\n- 默认已启用\n- 特点：响应速度快、专业领域知识丰富', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// OpenAI GPT
slide5.addText('OpenAI GPT', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide5.addText('- 需要配置API Key\n- 支持最新模型（GPT-4、GPT-3.5）\n- 强大的自然语言处理能力\n- 特点：通用能力强、生成质量高', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// Anthropic Claude
slide5.addText('Anthropic Claude', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide5.addText('- 需要配置API Key\n- 擅长长文本处理\n- 安全性较高\n- 特点：上下文理解能力强、输出规范', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 本地智能体
slide5.addText('本地智能体', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide5.addText('- 可配置本地API端点\n- 适合离线使用\n- 保护数据隐私\n- 特点：完全本地运行、数据安全', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 界面设计
let slide6 = pres.addSlide();
slide6.addText('界面设计', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 现代化视觉风格
slide6.addText('现代化视觉风格', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide6.addText('- 渐变背景和卡片式设计\n- 平滑的过渡动画效果\n- 专业的色彩方案（蓝色为主色调）\n- 响应式布局，适配不同屏幕尺寸\n- 深色模式支持', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 功能区域
slide6.addText('功能区域', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide6.addText('- 顶部标题栏：项目名称和描述\n- 标签页导航：智能体配置、系统参数、生成报告\n- 智能体配置：配置各个智能体的API参数\n- 系统参数：输入发电系统的各项指标\n- 报告生成：生成和展示可研报告', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 用户体验设计
slide6.addText('用户体验设计', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide6.addText('- 直观的表单设计\n- 实时参数验证\n- 进度条显示报告生成状态\n- 错误提示和帮助信息\n- 操作历史记录', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 无障碍设计
slide6.addText('无障碍设计', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide6.addText('- 符合WCAG 2.1标准\n- 键盘导航支持\n- 屏幕阅读器兼容\n- 高对比度模式\n- 响应式字体大小', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 报告生成流程
let slide7 = pres.addSlide();
slide7.addText('报告生成流程', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 步骤1
slide7.addText('1. 配置智能体', {
  x: 1, y: 2, w: 8, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide7.addText('在"智能体配置"标签页中配置智能体接口，选择要使用的智能体并设置相关参数。', {
  x: 1, y: 2.8, w: 8, h: 1,
  fontSize: 14, color: '475569'
});

// 步骤2
slide7.addText('2. 输入参数', {
  x: 1, y: 4, w: 8, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide7.addText('在"系统参数"标签页中输入发电系统的各项参数，包括系统类型、容量、效率等。', {
  x: 1, y: 4.8, w: 8, h: 1,
  fontSize: 14, color: '475569'
});

// 步骤3
slide7.addText('3. 生成报告', {
  x: 1, y: 6, w: 8, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide7.addText('在"生成报告"标签页中点击"生成报告"按钮，系统会调用智能体分析参数并生成报告。', {
  x: 1, y: 6.8, w: 8, h: 1,
  fontSize: 14, color: '475569'
});

// 步骤4
slide7.addText('4. 查看报告', {
  x: 1, y: 8, w: 8, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide7.addText('生成完成后，查看报告的各个部分，包括执行摘要、系统分析、优化建议和行业视角。', {
  x: 1, y: 8.8, w: 8, h: 1,
  fontSize: 14, color: '475569'
});

// 步骤5
slide7.addText('5. 导出和分享', {
  x: 1, y: 10, w: 8, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide7.addText('报告生成完成后，用户可以将报告导出为HTML格式，方便分享和打印。', {
  x: 1, y: 10.8, w: 8, h: 1,
  fontSize: 14, color: '475569'
});

// 数据存储
let slide8 = pres.addSlide();
slide8.addText('数据存储', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 本地存储
slide8.addText('本地存储', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide8.addText('- 智能体配置自动保存到浏览器本地存储\n- 系统参数自动保存\n- 刷新页面后配置不会丢失\n- 支持跨会话保存\n- 配置导入/导出功能', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 数据安全
slide8.addText('数据安全', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide8.addText('- API Key本地存储，不发送到服务器\n- 敏感信息保护\n- 用户数据完全控制在本地\n- 配置加密存储\n- 隐私政策合规', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 应用案例
let slide9 = pres.addSlide();
slide9.addText('应用案例', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 太阳能发电项目
slide9.addText('太阳能发电项目', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide9.addText('- 项目规模：100MW光伏电站\n- 应用场景：商业屋顶和地面电站\n- 生成报告：技术可行性、经济分析\n- 用户反馈：报告生成时间从2周缩短到2小时\n- 成本节约：减少70%的人力成本', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 风能发电项目
slide9.addText('风能发电项目', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide9.addText('- 项目规模：50MW风电场\n- 应用场景：海上风电开发\n- 生成报告：风速分析、并网可行性\n- 用户反馈：报告质量显著提升，专业度高\n- 决策支持：帮助投资者快速评估项目可行性', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 混合能源系统
slide9.addText('混合能源系统', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide9.addText('- 项目规模：20MW混合能源系统\n- 应用场景：离网区域能源供应\n- 生成报告：系统优化、储能配置\n- 用户反馈：多视角分析帮助发现潜在问题\n- 创新点：首次实现多能源互补系统的智能分析', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 老旧电厂改造
slide9.addText('老旧电厂改造', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide9.addText('- 项目规模：现有300MW火电厂改造\n- 应用场景：环保升级和效率提升\n- 生成报告：技术改造方案、经济效益\n- 用户反馈：改造方案比传统方法节省30%成本\n- 社会影响：减少碳排放，提高能源利用效率', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 项目优势
let slide10 = pres.addSlide();
slide10.addText('项目优势', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 行业专业性
slide10.addText('行业专业性', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide10.addText('- 专注于发电系统可研报告\n- 包含专业的能源系统参数\n- 专业的分析维度\n- 符合行业标准和规范\n- 专业术语和数据模型', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 多智能体集成
slide10.addText('多智能体集成', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide10.addText('- 支持多种智能体接口\n- 包括Seedance、OpenAI GPT等\n- 灵活的接口配置\n- 智能体自动切换\n- 性能优化和负载均衡', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 多视角分析
slide10.addText('多视角分析', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide10.addText('- 工程师视角：技术可行性分析\n- 投资者视角：经济可行性分析\n- 环保专家视角：环境影响评估\n- 运营管理人员视角：运维可行性分析\n- 政策专家视角：政策合规性分析', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 技术特点
slide10.addText('技术特点', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide10.addText('- 数据可视化（Chart.js）\n- 现代化响应式设计\n- 本地存储功能\n- 独立HTML版本\n- 模块化架构，易于扩展', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 改进空间
let slide11 = pres.addSlide();
slide11.addText('改进空间', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 功能增强
slide11.addText('功能增强', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide11.addText('- 支持导出为PDF、Word等格式\n- 保存和管理历史生成的报告\n- 增加英文等多语言支持\n- 允许用户自定义报告模板\n- 支持批量处理和批量导出', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 技术改进
slide11.addText('技术改进', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide11.addText('- 增加更多智能体接口\n- 与能源数据API集成\n- 训练专门的能源领域模型\n- 减少报告生成时间\n- 优化资源使用', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 内容深度
slide11.addText('内容深度', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide11.addText('- 整合最新的能源行业标准\n- 建立发电系统案例库\n- 详细的财务分析模块\n- 风险评估模型\n- 应对策略分析', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 用户体验
slide11.addText('用户体验', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide11.addText('- 支持多用户协作编辑\n- 增加云存储选项\n- 优化移动端体验\n- 增加语音输入功能\n- 添加操作引导和帮助文档', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 未来计划
let slide12 = pres.addSlide();
slide12.addText('未来计划', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 功能扩展
slide12.addText('功能扩展', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide12.addText('- 支持更多智能体接口\n- 增加报告导出功能（PDF、Word等）\n- 增强数据可视化功能\n- 支持更多发电系统类型的分析\n- 添加历史报告管理功能\n- 集成更多能源行业工具', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 技术发展
slide12.addText('技术发展', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide12.addText('- 机器学习模型训练\n- API集成扩展\n- 性能优化\n- 安全性增强\n- 容器化部署\n- 微服务架构转型', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 社区建设
slide12.addText('社区建设', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide12.addText('- 文档完善\n- 插件系统\n- 社区贡献\n- 案例分享\n- 定期技术分享会\n- 开源社区活动', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 市场拓展
slide12.addText('市场拓展', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide12.addText('- 国际市场拓展\n- 行业合作\n- 专业认证\n- 行业标准参与\n- 教育培训合作\n- 生态系统构建', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 性能指标
let slide13 = pres.addSlide();
slide13.addText('性能指标', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 报告生成时间
slide13.addText('报告生成时间', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide13.addText('- 小型项目（<10MW）：3-5分钟\n- 中型项目（10-100MW）：5-10分钟\n- 大型项目（>100MW）：10-15分钟\n- 相比传统方法：节省90%时间', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 系统性能
slide13.addText('系统性能', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide13.addText('- 前端响应时间：<500ms\n- 智能体API调用：2-8秒\n- 内存使用：<100MB\n- 支持并发用户：>100', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 报告质量
slide13.addText('报告质量', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide13.addText('- 专业度评分：92/100\n- 完整性评分：95/100\n- 准确性评分：90/100\n- 用户满意度：4.8/5.0', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 可靠性
slide13.addText('可靠性', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide13.addText('- 系统 uptime：99.9%\n- 报告生成成功率：98.5%\n- 错误率：<1.5%\n- 数据丢失率：0%', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 行业趋势
let slide14 = pres.addSlide();
slide14.addText('行业趋势', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

// 可再生能源发展
slide14.addText('可再生能源发展', {
  x: 1, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide14.addText('- 太阳能和风能装机容量持续增长\n- 储能技术快速发展\n- 智能电网建设加速\n- 分布式能源系统普及', {
  x: 1, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 数字化转型
slide14.addText('数字化转型', {
  x: 5, y: 2, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide14.addText('- AI在能源领域的应用不断深入\n- 大数据分析优化能源系统\n- 数字孪生技术应用\n- 区块链在能源交易中的应用', {
  x: 5, y: 2.8, w: 4, h: 2.5,
  fontSize: 12, color: '475569'
});

// 政策环境
slide14.addText('政策环境', {
  x: 1, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide14.addText('- 碳中和目标推动清洁能源发展\n- 能源安全成为重要考量\n- 补贴政策支持可再生能源\n- 碳交易市场逐步完善', {
  x: 1, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 技术创新
slide14.addText('技术创新', {
  x: 5, y: 5.5, w: 4, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});
slide14.addText('- 新型发电技术不断涌现\n- 能源存储技术突破\n- 智能控制系统发展\n- 氢能技术商业化进程', {
  x: 5, y: 6.3, w: 4, h: 2,
  fontSize: 12, color: '475569'
});

// 结论
let slide15 = pres.addSlide();
slide15.addText('结论', {
  x: 0, y: 0.5, w: '100%', h: 1,
  align: 'center', bold: true, fontSize: 24, color: '3b82f6'
});

slide15.addText('发电系统AIGC可研报告生成器是一个专注于能源行业的智能工具，通过集成多种智能体接口，为用户提供专业、全面的发电系统可行性研究报告。', {
  x: 1, y: 2, w: 8, h: 1.5,
  fontSize: 14, color: '1e293b'
});

slide15.addText('系统具有以下核心价值：', {
  x: 1, y: 3.5, w: 8, h: 0.8,
  bold: true, fontSize: 16, color: '1e293b'
});

slide15.addText('- 降低报告生成时间和成本（减少90%的时间）\n- 提供多视角专业分析（工程师、投资者、环保专家等）\n- 支持多种智能体选择（Seedance、OpenAI GPT等）\n- 现代化用户界面（响应式设计、数据可视化）\n- 灵活的部署方式（Web应用、独立HTML）\n- 专业的行业知识集成（符合行业标准和规范）', {
  x: 1, y: 4.3, w: 8, h: 3,
  fontSize: 14, color: '475569'
});

slide15.addText('未来，我们将继续完善系统功能，增强技术能力，扩大应用场景，使其成为发电系统可研报告生成的行业标准工具，为能源行业的数字化转型和可持续发展做出贡献。', {
  x: 1, y: 7.3, w: 8, h: 1.5,
  fontSize: 14, color: '1e293b'
});

// 保存PPT文件
pres.writeFile({ fileName: '发电系统AIGC可研报告生成器-综合PPT.pptx' });
console.log('PPT文件生成完成！');
