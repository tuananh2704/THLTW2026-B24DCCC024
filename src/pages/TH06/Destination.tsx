import { Card, Select, Row, Col } from 'antd';
import { useState } from 'react';

const { Option } = Select;

const Destination = ({ destinations }: any) => {
  const [typeFilter, setTypeFilter] = useState('');
  const [sortType, setSortType] = useState('');

  const safeData = destinations || [];

  let filtered = safeData;

  if (typeFilter) {
    filtered = filtered.filter((item: any) => item.type === typeFilter);
  }

  if (sortType === 'price') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  }

  if (sortType === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>

      {/* FILTER */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
        <Select
          placeholder="Lọc theo loại"
          style={{ width: 200 }}
          onChange={(v) => setTypeFilter(v)}
          allowClear
        >
          <Option value="biển">Biển</Option>
          <Option value="núi">Núi</Option>
          <Option value="thành phố">Thành phố</Option>
        </Select>

        <Select
          placeholder="Sắp xếp"
          style={{ width: 200 }}
          onChange={(v) => setSortType(v)}
          allowClear
        >
          <Option value="price">Giá tăng dần</Option>
          <Option value="rating">Rating cao → thấp</Option>
        </Select>
      </div>

      {/* LIST CARD */}
      <Row gutter={[16, 16]}>
        {filtered.map((item: any) => (
          <Col span={8} key={item.id}>
            <Card
              hoverable
              cover={
                item.image ? (
                  <img
                    src={item.image}
                    style={{ height: 200, objectFit: 'cover' }}
                  />
                ) : null
              }
            >
              <h3>{item.name}</h3>
              <p>⭐ Rating: {item.rating}</p>
              <p>💰 Giá: {item.price}</p>
              <p>📍 Loại: {item.type || 'Không có'}</p>
            </Card>
          </Col>
        ))}
      </Row>

    </div>
  );
};

export default Destination;