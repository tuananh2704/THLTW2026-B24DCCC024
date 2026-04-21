import { useState } from "react";
import { Input, Button, List, Modal, Popconfirm, Tag } from "antd";
import { posts } from "./data";

const ManageTag = () => {
  const [tags, setTags] = useState<string[]>([
    "react",
    "node",
    "web",
    "api"
  ]);

  const [value, setValue] = useState("");
  const [editing, setEditing] = useState<string | null>(null);

  // 🔢 đếm số bài dùng tag
  const countPost = (tag: string) => {
    return posts.filter((p) => p.tags.includes(tag)).length;
  };

  // ➕ thêm
  const handleAdd = () => {
    if (!value || tags.includes(value)) return;
    setTags([...tags, value]);
    setValue("");
  };

  // ❌ xóa
  const handleDelete = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  // ✏️ sửa
  const handleUpdate = (newTag: string) => {
    setTags(tags.map((t) => (t === editing ? newTag : t)));
    setEditing(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý thẻ</h2>

      {/* ADD */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <Input
          placeholder="Nhập tag..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button type="primary" onClick={handleAdd}>
          Thêm
        </Button>
      </div>

      {/* LIST */}
      <List
        bordered
        dataSource={tags}
        renderItem={(tag) => (
          <List.Item
            actions={[
              <Button onClick={() => setEditing(tag)}>Sửa</Button>,
              <Popconfirm
                title="Xóa tag?"
                onConfirm={() => handleDelete(tag)}
              >
                <Button danger>Xóa</Button>
              </Popconfirm>
            ]}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <Tag color="blue">{tag}</Tag>
              <span>({countPost(tag)} bài)</span>
            </div>
          </List.Item>
        )}
      />

      {/* EDIT MODAL */}
      <Modal
        visible={!!editing}
        onCancel={() => setEditing(null)}
        footer={null}
      >
        <Input
          defaultValue={editing || ""}
          onPressEnter={(e) =>
            handleUpdate((e.target as HTMLInputElement).value)
          }
        />
      </Modal>
    </div>
  );
};

export default ManageTag;