import {
  Card,
  Table,
  Button,
  Modal,
  Select,
  Space,
} from 'antd';
import { useState } from 'react';

const { Option } = Select;

const Member = ({ members, setMembers, clubs }: any) => {

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [newClub, setNewClub] = useState<string>('');

  const handleChangeClub = () => {
    const updated = members.map((item: any) =>
      selectedRowKeys.includes(item.id)
        ? { ...item, club: newClub }
        : item
    );

    setMembers(updated);
    setModalOpen(false);
    setSelectedRowKeys([]);
    setNewClub('');
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'SĐT', dataIndex: 'phone' },
    { title: 'Câu lạc bộ', dataIndex: 'club' },
  ];

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>

      <Card title="Danh sách thành viên">

        <Space style={{ marginBottom: 20 }}>
          <Button
            type="primary"
            disabled={!selectedRowKeys.length}
            onClick={() => setModalOpen(true)}
          >
            Chuyển CLB ({selectedRowKeys.length})
          </Button>
        </Space>

        <Table
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys as number[]),
          }}
          columns={columns}
          dataSource={members}
          rowKey="id"
        />

      </Card>

      <Modal
        title={`Chuyển CLB cho ${selectedRowKeys.length} thành viên`}
        visible={modalOpen}
        onOk={handleChangeClub}
        onCancel={() => setModalOpen(false)}
      >
        <Select
          style={{ width: '100%' }}
          placeholder="Chọn CLB mới"
          onChange={(value) => setNewClub(value)}
        >
          {clubs.map((c: any) => (
            <Option key={c.id} value={c.name}>
              {c.name}
            </Option>
          ))}
        </Select>
      </Modal>

    </div>
  );
};

export default Member;