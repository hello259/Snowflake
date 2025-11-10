import React, { useState } from 'react';
import { message, Tooltip } from 'antd';
import { calculateSectorPath, renderSectionIndicators, DIMENSIONS } from '../js/data.jsx';
import '../css/SnowflakeChart.css';

const SnowflakeChart = ({ 
  type = '', 
  data = null,
  onSectorClick = () => {}
}) => {

  const [hoveredSector, setHoveredSector] = useState(null);

  // 处理扇形区域点击
  const handleSectorClick = (dimensionIndex) => {
    message.info(`点击了 ${DIMENSIONS[dimensionIndex].label} 区域`);
    onSectorClick?.(dimensionIndex);
  };

  // Tooltip 内容
  const renderTooltipContent = (dimension, dimensionData) => (
    <div className="tooltip-content">
      <p className="dimension-title">{dimension.label}</p>
      <p className="dimension-score">分数: {dimensionData.score}/7</p>
      <p className="dimension-description">描述: {dimensionData.description}</p>
      <div className="section-indicators">
        <span>子区域状态:</span>
        <div className="sections-grid">
          {dimensionData.section.map((isFilled, idx) => (
            <div
              key={idx}
              className={`section-dot ${isFilled ? 'filled' : 'empty'}`}
              style={{ backgroundColor: isFilled ? dimension.color : '#ddd' }}
            />
          ))}
        </div>
      </div>
    </div>
  );

  // 背景网格
  const renderGrid = () => {
    const circles = [];
    for (let level = 1; level <= 7; level++) {
      circles.push(
        <circle
          key={level}
          cx="150"
          cy="150"
          r={(level / 7) * 120}
          fill="none"
          stroke="#f0f0f0"
          strokeWidth="1"
        />
      );
    }
    return circles;
  };

  // 扇形区域
  const renderSectorArea = () => {
    return DIMENSIONS.map((dimension, index) => {
      const dimensionData = data[dimension.key];
      const isHighlighted = type === dimension.key;
      const isHovered = hoveredSector === index;
      
      return (
        <Tooltip
          key={dimension.key}
          title={renderTooltipContent(dimension, dimensionData)}
          placement="top"
        >
          <path
            d={calculateSectorPath(index, dimensionData.score, isHighlighted)}
            fill={dimension.color}
            stroke={isHighlighted || isHovered ? 'red' : '#fff'}
            strokeWidth={1}
            strokeOpacity={0.6}
            opacity={0.7}
            className="sector-path"
            onMouseEnter={() => setHoveredSector(index)}
            onMouseLeave={() => setHoveredSector(null)}
            onClick={() => handleSectorClick(index)}
            style={{ cursor: 'pointer' }}
          />
        </Tooltip>
      );
    })
  };

  return (
    <div className="snowflake-container">
      {/* 雪花图 */}
      <div className="snowflake-chart">
        <svg width="700" height="700" viewBox="-100 -75 500 500">
          {/* 背景网格 */}
          {renderGrid()}
          
          {/* 扇形区域 */}
          {renderSectorArea()}
          
          {/* 子区域指示器 */}
          {DIMENSIONS.map((dimension, index) => 
            renderSectionIndicators(data[dimension.key].section, index)
          )}
          
          {/* 中心点 */}
          <circle cx="150" cy="150" r="8" fill="#333" opacity="0.8" />
        </svg>
      </div>

      {/* 图例 */}
      <div className="legend">
        {DIMENSIONS.map(dimension => (
          <div key={dimension.key} className="legend-item">
            <div 
              className="legend-color" 
              style={{ backgroundColor: dimension.color }}
            />
            <span>{dimension.key}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SnowflakeChart;