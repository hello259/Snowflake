import { DIMENSIONS_SET } from "./constant";
/**
 * 格式化数据
 */
export const formatData = (data = [], key = "name") => {
  if (!data) return null;
  if (!data.length || Object.prototype.toString.call(data) !== "[object Array]")
    return null;
  const formatted = data.reduce((acc, item) => {
    if (item[key]) {
      acc[item[key]] = {
        score: item.value,
        section: item.section,
        ...item,
      };
    }
    return acc;
  }, {});

  return formatted;
};

/**
 * 雪花组件源数据
 */
export const companiesScore = [
  {
    name: DIMENSIONS_SET.VALUE,
    value: 3,
    description:
      "Does the company pay a good, reliable and sustainable dividend?",
    section: [true, true, false, false, false, false],
  },
  {
    name: DIMENSIONS_SET.FUTURE,
    value: 7,
    description:
      "How is the company forecast to perform in the next 1-3 years?",
    section: [true, true, true, true, true, true],
  },
  {
    name: DIMENSIONS_SET.PAST,
    value: 5,
    description:
      "Does the company have strong financial health and manageable debt?",
    section: [false, true, true, true, false, true],
  },
  {
    name: DIMENSIONS_SET.HEALTH,
    value: 7,
    description: "How has the company performed over the past 5 years?",
    section: [true, true, true, true, true, true],
  },
  {
    name: DIMENSIONS_SET.DIVIDEND,
    value: 1,
    description:
      "Is the company undervalued compared to its peers, industry and forecasted cash flows?",
    section: [false, false, false, false, false, false],
  },
];

/**
 * 维度定义
 */
export const DIMENSIONS = [
  { key: DIMENSIONS_SET.VALUE, color: "#FF6B6B" },
  { key: DIMENSIONS_SET.FUTURE, color: "#4ECDC4" },
  { key: DIMENSIONS_SET.PAST, color: "#45B7D1" },
  { key: DIMENSIONS_SET.HEALTH, color: "#96CEB4" },
  { key: DIMENSIONS_SET.DIVIDEND, color: "#FFEAA7" },
];

/**
 * 计算扇形路径
 * @param {number} index - 扇形索引
 * @param {number} score - 分数 (0-7)
 * @param {boolean} isHighlighted - 是否高亮显示
 *  
 * */ 
export const calculateSectorPath = (index, score, isHighlighted = false) => {
    const centerX = 150;
    const centerY = 150;
    const maxRadius = 120;
    const angleStep = (2 * Math.PI) / DIMENSIONS.length;
    const startAngle = index * angleStep - Math.PI / 2;
    const endAngle = (index + 1) * angleStep - Math.PI / 2;
    
    // 根据分数计算半径
    const radius = (score / 7) * maxRadius;
    
    const innerRadius = isHighlighted ? 10 : 5;
    
    const startX = centerX + Math.cos(startAngle) * innerRadius;
    const startY = centerY + Math.sin(startAngle) * innerRadius;
    const endX = centerX + Math.cos(endAngle) * innerRadius;
    const endY = centerY + Math.sin(endAngle) * innerRadius;
    
    const arcStartX = centerX + Math.cos(startAngle) * radius;
    const arcStartY = centerY + Math.sin(startAngle) * radius;
    const arcEndX = centerX + Math.cos(endAngle) * radius;
    const arcEndY = centerY + Math.sin(endAngle) * radius;
    
    const largeArcFlag = endAngle - startAngle <= Math.PI ? 0 : 1;
    
    return [
      `M ${startX} ${startY}`,
      `L ${arcStartX} ${arcStartY}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${arcEndX} ${arcEndY}`,
      `L ${endX} ${endY}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startX} ${startY}`,
      'Z'
    ].join(' ');
  };


// 渲染指示区域
export const renderSectionIndicators = (sections, dimensionIndex) => {
    const centerX = 150;
    const centerY = 150;
    const angleStep = (2 * Math.PI) / DIMENSIONS.length;
    const startAngle = dimensionIndex * angleStep - Math.PI / 2;
    const midAngle = startAngle + angleStep / 2;
    
    return sections.map((isFilled, sectionIndex) => {
      const distanceFromCenter = 130 + sectionIndex * 15;
      const angleOffset = (sectionIndex - 2.5) * 0.05;
      const currentAngle = midAngle + angleOffset;
      
      const x = centerX + Math.cos(currentAngle) * distanceFromCenter;
      const y = centerY + Math.sin(currentAngle) * distanceFromCenter;
      
      return (
        <circle
          key={sectionIndex}
          cx={x}
          cy={y}
          r={4}
          fill={isFilled ? DIMENSIONS[dimensionIndex].color : '#ddd'}
          stroke="#999"
          strokeWidth="1"
        />
      );
    });
  };
