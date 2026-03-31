import {
  Card,
  Form,
  Input,
  DatePicker,
  Switch,
  Button,
  Row,
  Col,
  Table,
  Space,
  Upload,
  Modal,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';

const Club = ({ clubs, setClubs, members, setMembers }: any) => {
  const [form] = Form.useForm();
  const [memberForm] = Form.useForm();

  const [editing, setEditing] = useState<any>(null);
  const [searchText, setSearchText] = useState('');
  const [memberModal, setMemberModal] = useState(false);
  const [selectedClub, setSelectedClub] = useState('');



  const handleSubmit = (values: any) => {
    const file = values.image?.[0]?.originFileObj;

    let imageUrl = '';
    if (file) imageUrl = URL.createObjectURL(file);
    else if (editing) imageUrl = editing.image;

    if (editing) {
      const updated = clubs.map((item: any) =>
        item.id === editing.id
          ? {
              ...item,
              ...values,
              image: imageUrl,
              date: values.date.format('DD/MM/YYYY'),
            }
          : item
      );
      setClubs(updated);
      setEditing(null);
    } else {
      const newItem = {
        id: Date.now(),
        ...values,
        image: imageUrl,
        date: values.date.format('DD/MM/YYYY'),
      };
      setClubs((prev: any) => [...prev, newItem]);
    }

    form.resetFields();
  };

  const handleEdit = (record: any) => {
    setEditing(record);
    form.setFieldsValue(record);
  };

  const handleDelete = (id: number) => {
    setClubs((prev: any) => prev.filter((item: any) => item.id !== id));
  };

 

  const handleViewMember = (clubName: string) => {
    setSelectedClub(clubName);
    setMemberModal(true);
  };

  const handleAddMember = (values: any) => {
    const newMember = {
      id: Date.now(),
      ...values,
      club: selectedClub,
    };

    setMembers((prev: any) => [...prev, newMember]);
    memberForm.resetFields();
  };

  

  const filteredData = clubs.filter((item: any) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  

  const columns = [
    {
      title: 'Ảnh',
      dataIndex: 'image',
      render: (img: string) =>
        img ? <img src={img} style={{ width: 50 }} /> : 'Không có',
    },
    {
      title: 'Tên CLB',
      dataIndex: 'name',
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: 'Chủ nhiệm',
      dataIndex: 'leader',
    },
    {
      title: 'Ngày',
      dataIndex: 'date',
    },
    {
      title: 'Hoạt động',
      render: (_: any, r: any) => (r.active ? 'Có' : 'Không'),
    },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Sửa</Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
          <Button onClick={() => handleViewMember(record.name)}>
            Thành viên
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      
      {}
      <Card title="Quản lý CLB">
        <Form form={form} layout="vertical" onFinish={handleSubmit}>

          <Form.Item
            name="image"
            label="Ảnh"
            valuePropName="fileList"
            getValueFromEvent={(e) => e.fileList}
          >
            <Upload listType="picture-card" beforeUpload={() => false}>
              <PlusOutlined />
            </Upload>
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Tên CLB" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="leader" label="Chủ nhiệm">
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="date" label="Ngày">
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="active" label="Hoạt động" valuePropName="checked">
                <Switch />
              </Form.Item>
            </Col>
          </Row>

          <Button type="primary" htmlType="submit">
            {editing ? 'Cập nhật' : 'Thêm CLB'}
          </Button>

        </Form>
      </Card>

      {}
      <Input
        placeholder="Tìm CLB..."
        style={{ margin: 20 }}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {}
      <Card title="Danh sách CLB">
        <Table columns={columns} dataSource={filteredData} rowKey="id" />
      </Card>

      {}
      <Modal
        title={`Thành viên CLB ${selectedClub}`}
        visible={memberModal}
        onCancel={() => setMemberModal(false)}
        onOk={() => memberForm.submit()}
      >
        {}
        <Form form={memberForm} layout="vertical" onFinish={handleAddMember}>

          <Form.Item
            name="name"
            label="Họ tên"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: 'email' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="SĐT"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

        </Form>

        {}
        <div style={{ marginTop: 20 }}>
          {members
            .filter((m: any) => m.club === selectedClub)
            .map((m: any) => (
              <p key={m.id}>
                - {m.name} | {m.email} | {m.phone}
              </p>
            ))}
        </div>
      </Modal>

    </div>
  );
};

export default Club;