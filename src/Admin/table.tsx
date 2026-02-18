import React, { useEffect, useState } from "react";
import {
  Table,
  Modal,
  Button,
  message,
  Space,
  Image,
} from "antd";
import type { TablePaginationConfig } from "antd/es/table";
import {
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { dataTaoAnh, deletePost } from "../api/api";

interface PostItem {
  id: string;
  name: string;
  description: string;
  topic: string;
  prompt: string;
  hot_level: number;
  image_url?: string;
}

const PostTable: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<PostItem | null>(null);

  const [data, setData] = useState<PostItem[]>([]);
  const [total, setTotal] = useState(0);

  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
  });

  const fetchData = async (
    page = pagination.current!,
    pageSize = pagination.pageSize!
  ) => {
    try {
      setLoading(true);
      const res = await dataTaoAnh({
        name: null,
        topic: null,
        page,
        pageSize,
        HotLevel: null,
      });

      setData(res?.data || []);
      setTotal(res?.total || 0);

      setPagination((prev) => ({
        ...prev,
        current: page,
        pageSize,
      }));
    } catch {
      message.error("Không lấy được dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ===== TABLE CHANGE =====
  const handleTableChange = (newPagination: TablePaginationConfig) => {
    fetchData(newPagination.current!, newPagination.pageSize!);
  };

  const handleView = (record: PostItem) => {
    setSelected(record);
    setOpen(true);
  };

  const handleDeleteById = (id: string) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      message.error("Chưa đăng nhập");
      return;
    }

    Modal.confirm({
      title: "Xác nhận xoá",
      content: "Bạn có chắc muốn xoá dữ liệu này không?",
      okText: "Xoá",
      okType: "danger",
      cancelText: "Huỷ",
      async onOk() {
        try {
          await deletePost(id, token);
          message.success("Xoá thành công");
          fetchData(pagination.current, pagination.pageSize);
        } catch {
          message.error("Xoá thất bại");
        }
      },
    });
  };

  const columns = [
    {
      title: "Tên",
      dataIndex: "name",
    },
    {
      title: "Topic",
      dataIndex: "topic",
    },
    {
      title: "Hot level",
      dataIndex: "hot_level",
    },
    {
      title: "Hành động",
      width: 120,
      render: (_: any, record: PostItem) => (
        <Space size="middle">
          <EyeOutlined
            style={{ fontSize: 18, cursor: "pointer" }}
            onClick={() => handleView(record)}
          />

          <DeleteOutlined
            style={{ fontSize: 18, color: "red", cursor: "pointer" }}
            onClick={() => handleDeleteById(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ margin: "20px 0" }}>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          ...pagination,
          total,
          showSizeChanger: true,
          showTotal: (t) => `Tổng ${t} bản ghi`,
        }}
        onChange={handleTableChange}
      />

      <Modal
        open={open}
        title="Chi tiết Prompt"
        onCancel={() => setOpen(false)}
        footer={[
          <Button key="close" onClick={() => setOpen(false)}>
            Đóng
          </Button>,
        ]}
      >
        {selected && (
          <>
            <p><b>Tên:</b> {selected.name}</p>
            <p><b>Mô tả:</b> {selected.description}</p>
            <p><b>Topic:</b> {selected.topic}</p>
            <p><b>Prompt:</b> {selected.prompt}</p>
            <p><b>Hot level:</b> {selected.hot_level}</p>

            {selected.image_url && (
              <Image
                src={selected.image_url}
                width="100%"
                style={{ borderRadius: 8 }}
              />
            )}
          </>
        )}
      </Modal>
    </div>
  );
};

export default PostTable;
