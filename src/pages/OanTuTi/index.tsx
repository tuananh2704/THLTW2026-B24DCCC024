import React, { useState } from 'react';
import { Card, Button, List, Typography } from 'antd';

const { Title } = Typography;

const choices = ['Kéo', 'Búa', 'Bao'];

const OanTuTi: React.FC = () => {
  const [history, setHistory] = useState<any[]>([]);

  const play = (playerChoice: string) => {
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    let result = 'Hòa';

    if (
      (playerChoice === 'Kéo' && computerChoice === 'Bao') ||
      (playerChoice === 'Bao' && computerChoice === 'Búa') ||
      (playerChoice === 'Búa' && computerChoice === 'Kéo')
    ) {
      result = 'Thắng';
    } else if (playerChoice !== computerChoice) {
      result = 'Thua';
    }

    setHistory([
      { playerChoice, computerChoice, result },
      ...history,
    ]);
  };

  return (
    <Card>
      <Title level={3}>🎮 Oẳn Tù Tì</Title>

      {choices.map((item) => (
        <Button
          key={item}
          type="primary"
          onClick={() => play(item)}
          style={{ marginRight: 10 }}
        >
          {item}
        </Button>
      ))}

      <List
        header="Lịch sử"
        dataSource={history}
        renderItem={(item) => (
          <List.Item>
            Bạn: {item.playerChoice} | Máy: {item.computerChoice} → {item.result}
          </List.Item>
        )}
      />
    </Card>
  );
};

export default OanTuTi;