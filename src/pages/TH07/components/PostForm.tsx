import { Form, Input, Button, Select } from "antd";
import { Post } from "../types";
import { useEffect } from "react";

const { TextArea } = Input;

interface Props {
  initialValues?: Post;              
  onSubmit: (values: Post) => void;  
}

const PostForm = ({ initialValues, onSubmit }: Props) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues]);

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onSubmit}
    >
      <Form.Item
        name="title"
        label="Tiêu đề"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="slug"
        label="Slug"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="summary"
        label="Tóm tắt"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="content"
        label="Nội dung (Markdown)"
        rules={[{ required: true }]}
      >
        <TextArea rows={6} />
      </Form.Item>

      <Form.Item
        name="thumbnail"
        label="Ảnh (URL)"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="tags"
        label="Tags"
        rules={[{ required: true }]}
      >
        <Select mode="tags" placeholder="Nhập tag..." />
      </Form.Item>

      <Form.Item
        name="status"
        label="Trạng thái"
        rules={[{ required: true }]}
      >
        <Select
          options={[
            { label: "Nháp", value: "draft" },
            { label: "Đã đăng", value: "published" }
          ]}
        />
      </Form.Item>

      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form>
  );
};

export default PostForm;