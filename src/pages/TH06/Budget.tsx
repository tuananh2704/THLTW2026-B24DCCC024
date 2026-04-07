import { Card, InputNumber, Alert } from 'antd';
import { useState } from 'react';

const Budget = ({ destinations }: any) => {
  const [limit, setLimit] = useState<number>(0);

  const safeData = destinations || [];

  const totalFood = safeData.reduce(
    (s: number, p: any) => s + Number(p.food || 0),
    0
  );

  const totalStay = safeData.reduce(
    (s: number, p: any) => s + Number(p.hotel || 0),
    0
  );

  const totalMove = safeData.reduce(
    (s: number, p: any) => s + Number(p.move || 0),
    0
  );

  const total = totalFood + totalStay + totalMove;

  const max = Math.max(totalFood, totalStay, totalMove, 1);

  const scale = (value: number) => {
    if (value === 0) return 10;
    return (value / max) * 200;
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <Card title="Nhập ngân sách">
        <InputNumber
          placeholder="Nhập ngân sách (VD: 5000000)"
          style={{ width: '100%' }}
          onChange={(v) => setLimit(Number(v))}
        />
      </Card>

      <Card title="Phân bổ ngân sách" style={{ marginTop: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'flex-end',
            height: 250,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 60,
                height: scale(totalFood),
                background: '#faad14',
              }}
            />
            <p>Ăn uống</p>
            <b>{totalFood}</b>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 60,
                height: scale(totalStay),
                background: '#52c41a',
              }}
            />
            <p>Lưu trú</p>
            <b>{totalStay}</b>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 60,
                height: scale(totalMove),
                background: '#1890ff',
              }}
            />
            <p>Di chuyển</p>
            <b>{totalMove}</b>
          </div>
        </div>
      </Card>

      <Card title="Tổng chi phí" style={{ marginTop: 20 }}>
        <p>💰 Tổng: {total}</p>

        {limit > 0 && total > limit && (
          <Alert
            message="Vượt ngân sách!"
            description={`Vượt ${total - limit}`}
            type="error"
            showIcon
          />
        )}

        {limit > 0 && total <= limit && (
          <Alert
            message="Trong ngân sách"
            description={`Còn ${limit - total}`}
            type="success"
            showIcon
          />
        )}
      </Card>
    </div>
  );
};

export default Budget;