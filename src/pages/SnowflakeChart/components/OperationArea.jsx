import React, { useState } from 'react';
import { Radio, InputNumber, Button, message, Tooltip } from 'antd';
import { companiesScore, DIMENSIONS, formatData } from '../js/data.jsx';
import '../css/SnowflakeChart.css';

const SnowflakeChart = ({ 
  type = '', 
  data = null,
  onChangeType = () => {},
  onChangeData = () => {}
}) => {

  // 格式化初始数据
  const defaultData = formatData(companiesScore);

  // 重置数据
  const handleReset = () => {
    onChangeData(defaultData);
    onChangeType('');
    message.success('数据已重置');
  };

  // 更新分数
  const handleScoreChange = (dimension, score) => {
    if (score < 0 || score > 7) {
      message.error('分数必须在 0-7 之间');
      return;
    }
    onChangeData({ [dimension]: { ...data[dimension], score } });
  };



  return (
    <div className="snowflake-container">
      {/* 控制面板 */}
      <div className="control-panel">
        <div className="dimension-controls">
          {DIMENSIONS.map((dimension) => (
            <div key={dimension.key} className="dimension-control">
              <span className="dimension-label">{dimension.key}</span>
              <InputNumber
                min={0}
                max={7}
                value={data[dimension.key].score}
                onChange={(value) => handleScoreChange(dimension.key, value)}
                style={{ width: 80, margin: '0 10px' }}
              />
              <div
                className="color-indicator"
                style={{ backgroundColor: dimension.color }}
              />
            </div>
          ))}
        </div>
        
        {/* 点击类型高亮 */}
        <div className="action-panel">
          <Radio.Group 
            value={type} 
            onChange={(e) => onChangeType(e.target.value)}
            buttonStyle="solid"
          >
            {DIMENSIONS.map(dim => (
              <Radio.Button key={dim.key} value={dim.key}>
                {dim.key}
              </Radio.Button>
            ))}
          </Radio.Group>
          
          <Button type="default" onClick={handleReset} style={{ marginLeft: 20 }}>
            重置
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SnowflakeChart;