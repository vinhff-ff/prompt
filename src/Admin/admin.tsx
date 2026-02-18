import React, { useState } from "react";
import {
  Modal,
  Form,
  Input,
  InputNumber,
  Upload,
  message,
  Button,
} from "antd";
import type { UploadFile } from "antd/es/upload/interface";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";
import { creatPost } from "../api/api";
import PostTable from "./table";

interface DataForm {
  name: string;
  description: string;
  topic: string;
  prompt: string;
  hot_level: number;
}

const AddPromptModal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm<DataForm>();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    form.resetFields();
    setFileList([]);
    setOpen(false);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (!fileList.length) {
        message.warning("Vui lòng chọn ảnh");
        return;
      }

      const accessToken = localStorage.getItem("access_token");
      if (!accessToken) {
        message.error("Chưa đăng nhập");
        return;
      }

      const body = {
        image: fileList[0].originFileObj,
        data: JSON.stringify(values),
      };

      setLoading(true);
      await creatPost(body, accessToken);

      message.success("Thêm dữ liệu thành công");
      handleClose();
    } catch (err: any) {
      if (err?.errorFields) return;
      message.error("Thêm dữ liệu thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{padding:'24px'}}>
      
      <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
        Thêm Prompt
      </Button>

      <Modal
        open={open}
        title="Thêm Prompt"
        onOk={handleSubmit}
        onCancel={handleClose}
        confirmLoading={loading}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item label="Ảnh" required>
            <Upload
              beforeUpload={() => false}
              maxCount={1}
              listType="picture"
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
            >
              <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
            </Upload>
          </Form.Item>

          <Form.Item
            label="Tên"
            name="name"
            rules={[{ required: true, message: "Nhập name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mô tả"
            name="description"
            rules={[{ required: true, message: "Nhập mô tả" }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            label="Topic"
            name="topic"
            rules={[{ required: true, message: "Nhập topic" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Prompt"
            name="prompt"
            rules={[{ required: true, message: "Nhập prompt" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Hot level"
            name="hot_level"
            rules={[{ required: true, message: "Nhập hot level" }]}
          >
            <InputNumber min={1} max={10} style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>

      <PostTable/>
    </div>
  );
};

export default AddPromptModal;
