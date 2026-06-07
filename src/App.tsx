import { useState, useEffect } from 'react';

// 智能体接口类型定义
interface Agent { 
  id: string;
  name: string;
  type: string;
  apiKey: string;
  endpoint: string;
  enabled: boolean;
}

// 发电系统参数类型定义
interface PowerSystemParams {
  systemType: string;
  capacity: number;
  efficiency: number;
  fuelType: string;
  location: string;
  investment: number;
  operationCost: number;
  environmentalImpact: number;
  reliability: number;
  otherParams: string;
}

// 行业视角类型定义
interface IndustryPerspective {
  role: string;
  evaluation: string;
  suggestions: string;
}

// 报告类型定义
interface Report {
  executiveSummary: string;
  systemAnalysis: string;
  optimizationSuggestions: string;
  industryPerspectives: IndustryPerspective[];
  conclusion: string;
}

function App() {
  // 状态管理
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: '1',
      name: 'OpenAI GPT',
      type: 'openai',
      apiKey: '',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      enabled: false
    },
    {
      id: '2',
      name: 'Anthropic Claude',
      type: 'anthropic',
      apiKey: '',
      endpoint: 'https://api.anthropic.com/v1/messages',
      enabled: false
    },
    {
      id: '3',
      name: '本地智能体',
      type: 'local',
      apiKey: '',
      endpoint: 'http://localhost:8000/api',
      enabled: false
    }
  ]);

  const [powerSystemParams, setPowerSystemParams] = useState<PowerSystemParams>({
    systemType: '太阳能',
    capacity: 100,
    efficiency: 15,
    fuelType: '可再生能源',
    location: '中国',
    investment: 5000000,
    operationCost: 100000,
    environmentalImpact: 1,
    reliability: 90,
    otherParams: ''
  });

  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('config');

  // 处理智能体配置变化
  const handleAgentChange = (id: string, field: keyof Agent, value: string | boolean) => {
    setAgents(agents.map(agent => 
      agent.id === id ? { ...agent, [field]: value } : agent
    ));
  };

  // 处理发电系统参数变化
  const handleParamChange = (field: keyof PowerSystemParams, value: string | number) => {
    setPowerSystemParams({
      ...powerSystemParams,
      [field]: value
    });
  };

  // 生成报告
  const generateReport = async () => {
    setLoading(true);
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 生成模拟报告
      const mockReport: Report = {
        executiveSummary: `本报告对${powerSystemParams.systemType}发电系统进行了详细分析。系统容量为${powerSystemParams.capacity}MW，效率为${powerSystemParams.efficiency}%，位于${powerSystemParams.location}。总投资为${powerSystemParams.investment}元，年运行成本为${powerSystemParams.operationCost}元。`,
        systemAnalysis: `系统类型：${powerSystemParams.systemType}\n容量：${powerSystemParams.capacity}MW\n效率：${powerSystemParams.efficiency}%\n燃料类型：${powerSystemParams.fuelType}\n位置：${powerSystemParams.location}\n投资：${powerSystemParams.investment}元\n运行成本：${powerSystemParams.operationCost}元/年\n环境影响：${powerSystemParams.environmentalImpact}（1-10，1最低）\n可靠性：${powerSystemParams.reliability}%\n其他参数：${powerSystemParams.otherParams}`,
        optimizationSuggestions: `1. 提高系统效率至${powerSystemParams.efficiency + 5}%\n2. 优化运行成本，预计可降低15%\n3. 增加储能系统，提高可靠性至95%\n4. 实施智能监控系统，实时监测系统性能\n5. 考虑混合能源方案，提高系统稳定性`,
        industryPerspectives: [
          {
            role: '工程师',
            evaluation: '系统设计合理，但效率仍有提升空间。建议优化组件配置，提高能量转换效率。',
            suggestions: '采用更高效的太阳能板，优化逆变器配置，增加智能控制系统。'
          },
          {
            role: '投资者',
            evaluation: '投资回报率合理，但回收期较长。需要进一步分析市场前景和政策支持。',
            suggestions: '申请政府补贴，优化融资结构，考虑长期收益。'
          },
          {
            role: '环保专家',
            evaluation: '环境影响较小，符合可持续发展要求。但仍需注意土地使用和生态影响。',
            suggestions: '采用生态友好的安装方式，减少对当地生态的影响。'
          },
          {
            role: '运营管理人员',
            evaluation: '系统运行稳定，但维护成本较高。需要优化维护策略。',
            suggestions: '建立定期维护计划，培训专业维护人员，采用远程监控系统。'
          }
        ],
        conclusion: `综合分析表明，该${powerSystemParams.systemType}发电系统具有良好的发展前景。通过实施建议的优化措施，可以进一步提高系统性能，降低运行成本，增强市场竞争力。建议在实施过程中密切关注技术发展和政策变化，及时调整策略。`
      };
      
      setReport(mockReport);
    } catch (error) {
      console.error('生成报告失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 保存配置
  const saveConfig = () => {
    localStorage.setItem('agents', JSON.stringify(agents));
    localStorage.setItem('powerSystemParams', JSON.stringify(powerSystemParams));
    alert('配置已保存');
  };

  // 加载配置
  useEffect(() => {
    const savedAgents = localStorage.getItem('agents');
    const savedParams = localStorage.getItem('powerSystemParams');
    
    if (savedAgents) {
      setAgents(JSON.parse(savedAgents));
    }
    
    if (savedParams) {
      setPowerSystemParams(JSON.parse(savedParams));
    }
  }, []);

  return (
    <>
      <div className="header">
        <div className="container">
          <h1>发电系统AIGC可研报告生成器</h1>
          <p>智能分析发电系统各项指数，提供专业优化建议，多视角评价</p>
        </div>
      </div>
      <div className="container">
      
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'config' ? 'active' : ''}`}
          onClick={() => setActiveTab('config')}
        >
          智能体配置
        </button>
        <button 
          className={`tab ${activeTab === 'params' ? 'active' : ''}`}
          onClick={() => setActiveTab('params')}
        >
          系统参数
        </button>
        <button 
          className={`tab ${activeTab === 'report' ? 'active' : ''}`}
          onClick={() => setActiveTab('report')}
        >
          生成报告
        </button>
      </div>

      <div className={`tab-content ${activeTab === 'config' ? 'active' : ''}`}>
        <div className="card">
          <h2>智能体接口配置</h2>
          {agents.map(agent => (
            <div key={agent.id} className="agent-config">
              <h3>{agent.name}</h3>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={agent.enabled}
                    onChange={(e) => handleAgentChange(agent.id, 'enabled', e.target.checked)}
                  />
                  启用
                </label>
              </div>
              <div className="form-group">
                <label>API Key</label>
                <input
                  type="password"
                  value={agent.apiKey}
                  onChange={(e) => handleAgentChange(agent.id, 'apiKey', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Endpoint</label>
                <input
                  type="text"
                  value={agent.endpoint}
                  onChange={(e) => handleAgentChange(agent.id, 'endpoint', e.target.value)}
                />
              </div>
            </div>
          ))}
          <button onClick={saveConfig}>保存配置</button>
        </div>
      </div>

      <div className={`tab-content ${activeTab === 'params' ? 'active' : ''}`}>
        <div className="card">
          <h2>发电系统参数</h2>
          <div className="form-group">
            <label>系统类型</label>
            <select
              value={powerSystemParams.systemType}
              onChange={(e) => handleParamChange('systemType', e.target.value)}
            >
              <option value="太阳能">太阳能</option>
              <option value="风能">风能</option>
              <option value="水能">水能</option>
              <option value="核能">核能</option>
              <option value="火力">火力</option>
              <option value="生物质能">生物质能</option>
            </select>
          </div>
          <div className="form-group">
            <label>容量 (MW)</label>
            <input
              type="number"
              value={powerSystemParams.capacity}
              onChange={(e) => handleParamChange('capacity', parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>效率 (%)</label>
            <input
              type="number"
              value={powerSystemParams.efficiency}
              onChange={(e) => handleParamChange('efficiency', parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>燃料类型</label>
            <select
              value={powerSystemParams.fuelType}
              onChange={(e) => handleParamChange('fuelType', e.target.value)}
            >
              <option value="可再生能源">可再生能源</option>
              <option value="化石燃料">化石燃料</option>
              <option value="核能">核能</option>
            </select>
          </div>
          <div className="form-group">
            <label>位置</label>
            <input
              type="text"
              value={powerSystemParams.location}
              onChange={(e) => handleParamChange('location', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>总投资 (元)</label>
            <input
              type="number"
              value={powerSystemParams.investment}
              onChange={(e) => handleParamChange('investment', parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>年运行成本 (元)</label>
            <input
              type="number"
              value={powerSystemParams.operationCost}
              onChange={(e) => handleParamChange('operationCost', parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>环境影响 (1-10)</label>
            <input
              type="number"
              min="1"
              max="10"
              value={powerSystemParams.environmentalImpact}
              onChange={(e) => handleParamChange('environmentalImpact', parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>可靠性 (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={powerSystemParams.reliability}
              onChange={(e) => handleParamChange('reliability', parseFloat(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>其他参数</label>
            <textarea
              value={powerSystemParams.otherParams}
              onChange={(e) => handleParamChange('otherParams', e.target.value)}
              rows={3}
            />
          </div>
          <button onClick={saveConfig}>保存配置</button>
        </div>
      </div>

      <div className={`tab-content ${activeTab === 'report' ? 'active' : ''}`}>
        <div className="card">
          <h2>生成可研报告</h2>
          <button 
            className="generate-button"
            onClick={generateReport}
            disabled={loading}
          >
            {loading ? '生成中...' : '生成报告'}
          </button>
        </div>

        {loading && (
          <div className="loading"></div>
        )}

        {report && (
          <div className="output-section">
            <h2>报告结果</h2>
            <div className="card">
              <h3>执行摘要</h3>
              <p>{report.executiveSummary}</p>
            </div>
            <div className="card">
              <h3>系统分析</h3>
              <pre className="output-content">{report.systemAnalysis}</pre>
            </div>
            <div className="card">
              <h3>优化建议</h3>
              <pre className="output-content">{report.optimizationSuggestions}</pre>
            </div>
            <div className="card">
              <h3>行业视角</h3>
              <div className="industry-perspectives">
                {report.industryPerspectives.map((perspective, index) => (
                  <div key={index} className="perspective-card">
                    <h4>{perspective.role}</h4>
                    <p><strong>评价：</strong>{perspective.evaluation}</p>
                    <p><strong>建议：</strong>{perspective.suggestions}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3>结论</h3>
              <p>{report.conclusion}</p>
            </div>
          </div>
        )}
      </div>
      </div>
    </>
  );
}

export default App;