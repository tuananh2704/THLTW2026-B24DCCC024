import React, { useState } from 'react';
import { Card, InputNumber, Button, Typography, message } from 'antd';

const { Title, Text } = Typography;

const TroChoiDoanSo: React.FC = () => {
  const [soNgauNhien, setSoNgauNhien] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [soDuDoan, setSoDuDoan] = useState<number | null>(null);
  const [soLanDoan, setSoLanDoan] = useState(0);
  const [thongBao, setThongBao] = useState('');
  const maxLanDoan = 10;

  const xuLyDoan = () => {
    if (soDuDoan === null) {
      message.warning('Vui lòng nhập số!');
      return;
    }

    if (soLanDoan >= maxLanDoan) return;

    const lanMoi = soLanDoan + 1;
    setSoLanDoan(lanMoi);

    if (soDuDoan < soNgauNhien) {
      setThongBao('🔼 Bạn đoán quá thấp!');
    } else if (soDuDoan > soNgauNhien) {
      setThongBao('🔽 Bạn đoán quá cao!');
    } else {
      setThongBao('🎉 Chúc mừng! Bạn đã đoán đúng!');
      return;
    }

    if (lanMoi === maxLanDoan && soDuDoan !== soNgauNhien) {
      setThongBao(`❌ Bạn đã hết lượt! Số đúng là ${soNgauNhien}`);
    }
  };

  const choiLai = () => {
    setSoNgauNhien(Math.floor(Math.random() * 100) + 1);
    setSoLanDoan(0);
    setThongBao('');
    setSoDuDoan(null);
  };

  return (
    <Card style={{ maxWidth: 500 }}>
      <Title level={3}>🎯 Trò chơi đoán số (1 - 100)</Title>

      <Text>
        Số lần đã đoán: {soLanDoan}/{maxLanDoan}
      </Text>
      <br /><br />

      <InputNumber
        min={1}
        max={100}
        value={soDuDoan ?? undefined}
        onChange={(value) => setSoDuDoan(value)}
        placeholder="Nhập số từ 1-100"
      />

      <Button type="primary" onClick={xuLyDoan} style={{ marginLeft: 10 }}>
        Đoán
      </Button>

      <Button onClick={choiLai} style={{ marginLeft: 10 }}>
        Chơi lại
      </Button>

      <div style={{ marginTop: 20 }}>
        <Text strong>{thongBao}</Text>
      </div>
    </Card>
  );
};

export default TroChoiDoanSo;