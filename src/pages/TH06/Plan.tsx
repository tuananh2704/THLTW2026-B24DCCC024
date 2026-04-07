import { Card, Select, Button, Table, InputNumber } from 'antd';
import { useState } from 'react';

const { Option } = Select;

const Plan = ({ destinations }: any) => {
  const [plans, setPlans] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [day, setDay] = useState<number>(1);

  // ================= ADD =================
  const handleAdd = () => {
    if (!selected) return;

    const newItem = {
      id: Date.now(),
      ...selected,
      day,
    };

    setPlans([...plans, newItem]);
  };

  // ================= DELETE =================
  const handleDelete = (id: number) => {
    setPlans(plans.filter((p) => p.id !== id));
  };

  // ================= SORT =================
  const sortedPlans = [...plans].sort((a, b) => a.day - b.day);

  // ================= TÍNH TOÁN =================

  // 💰 tổng tiền
  const totalPrice = sortedPlans.reduce(
    (s, p) => s + Number(p.price || 0),
    0
  );

  // ⏱️ tổng thời gian tham quan
  const visitTime = sortedPlans.reduce(
    (s, p) => s + Number(p.time || 0),
    0
  );

  // 🚗 thời gian di chuyển giữa các điểm
  // (giả lập: mỗi lần chuyển điểm = 1h)
  const moveTime = sortedPlans.length > 1 ? (sortedPlans.length - 1) * 1 : 0;

  const totalTime = visitTime + moveTime;

  // ================= TABLE =================
  const columns = [
    { title: 'Ngày', dataIndex: 'day' },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Thời gian tham quan', dataIndex: 'time' },
    { title: 'Chi phí', dataIndex: 'price' },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Xóa
        </Button>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>

      {/* ================= ADD ================= */}
      <Card title="Tạo lịch trình">

        <Select
          placeholder="Chọn điểm đến"
          style={{ width: '100%' }}
          onChange={(value) =>
            setSelected(destinations.find((d: any) => d.name === value))
          }
        >
          {destinations.map((d: any) => (
            <Option key={d.id} value={d.name}>
              {d.name}
            </Option>
          ))}
        </Select>

        <InputNumber
          min={1}
          placeholder="Ngày"
          style={{ width: '100%', marginTop: 10 }}
          onChange={(v) => setDay(Number(v))}
        />

        <Button
          type="primary"
          style={{ marginTop: 10 }}
          onClick={handleAdd}
        >
          Thêm vào lịch trình
        </Button>

      </Card>

      {/* ================= TABLE ================= */}
      <Card title="Lịch trình" style={{ marginTop: 20 }}>
        <Table
          columns={columns}
          dataSource={sortedPlans}
          rowKey="id"
        />
      </Card>

      {/* ================= THỐNG KÊ ================= */}
      <Card title="Tổng kết" style={{ marginTop: 20 }}>

        <p>📅 Số điểm: {sortedPlans.length}</p>

        <p>⏱️ Thời gian tham quan: {visitTime} giờ</p>
        <p>🚗 Thời gian di chuyển: {moveTime} giờ</p>

        <p>👉 Tổng thời gian: {totalTime} giờ</p>

        <p>💰 Tổng chi phí: {totalPrice}</p>

      </Card>

    </div>
  );
};

export default Plan;