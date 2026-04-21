import { Table, Button, Popconfirm, Tag, Space, Input, Select, Card } from "antd";
import { useState } from "react";
import { posts as initialPosts } from "./data";

const { Option } = Select;

const ManagePost = () => {
  const [data, setData] = useState(initialPosts);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  // 🔍 filter
  const filtered = data.filter((p) => {
    return (
      p.title.toLowerCase().includes(keyword.toLowerCase()) &&
      (status ? p.status === status : true)
    );
  });

  // 🗑 delete
  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <Card
      title="📚 Quản lý bài viết"
      extra={
        <Button type="primary" danger>
          + Thêm bài
        </Button>
      }
    >
      {/* FILTER */}
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Tìm theo tiêu đề..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ width: 250 }}
        />

        <Select
          placeholder="Lọc trạng thái"
          allowClear
          style={{ width: 180 }}
          onChange={(v) => setStatus(v)}
        >
          <Option value="draft">Nháp</Option>
          <Option value="published">Đã đăng</Option>
        </Select>
      </Space>

      {/* TABLE */}
      <Table
        dataSource={filtered}
        rowKey="id"
        bordered
        pagination={{ pageSize: 8 }}
        columns={[
          {
            title: "Tiêu đề",
            dataIndex: "title",
            render: (text) => <b>{text}</b>,
          },
          {
            title: "Trạng thái",
            dataIndex: "status",
            render: (status) =>
              status === "published" ? (
                <Tag color="green">Đã đăng</Tag>
              ) : (
                <Tag color="orange">Nháp</Tag>
              ),
          },
          {
            title: "Thẻ",
            dataIndex: "tags",
            render: (tags: string[]) => (
              <>
                {tags.map((t) => (
                  <Tag color="blue" key={t}>
                    {t}
                  </Tag>
                ))}
              </>
            ),
          },
          {
            title: "Views",
            dataIndex: "views",
          },
          {
            title: "Ngày",
            dataIndex: "date",
          },
          {
            title: "Hành động",
            render: (_, record) => (
              <Space>
                <Button type="default">Sửa</Button>

                <Popconfirm
                  title="Xóa bài viết?"
                  onConfirm={() => handleDelete(record.id)}
                >
                  <Button danger>Xóa</Button>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />
    </Card>
  );
};

export default ManagePost;