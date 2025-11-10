import React, { useState } from 'react';
import { Card } from 'antd';
import { companiesScore, formatData } from './js/data';
import OperationArea from './components/OperationArea';
import ExhibitionArea from './components/ExhibitionArea';

const App = () => {
  const [type, setType] = useState('');
  const [data, setData] = useState(formatData(companiesScore));

  const handleSectorClick = (sectorIndex) => {
    console.log('点击了扇形区域:', sectorIndex);
  };

  // 更新展示状态
  const handleChangeType = (newType) => {
    setType(newType);
  };

  // 更新数据源
  const handleDataChange = (newData) => {
    setData((prev) => {
      return { ...prev, ...newData };
    });
  }

  return (
    <Card title="雪花图组件示例" style={{ margin: 20 }}>
      <OperationArea 
        type={type} 
        data={data} 
        onChangeType={(handleChangeType)} 
        onChangeData={handleDataChange}
      />
      <ExhibitionArea 
        type={type}
        data={data}
        onSectorClick={handleSectorClick}
      />
    </Card>
  );
};

export default App;