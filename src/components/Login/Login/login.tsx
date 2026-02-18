import React, { useState } from "react";
import type { FormProps } from "antd";
import { Button, Form, Input, Card, Typography, message } from "antd";
import { authLogin } from "../../../api/auth";
import { useNavigate } from "react-router-dom";
const { Title, Text } = Typography;

type LoginField = {
    username: string;
    password: string;
};

const Login: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onFinish: FormProps<LoginField>["onFinish"] = async (values) => {
        try {
            setLoading(true);

            const res = await authLogin({
                username: values.username,
                password: values.password,
            })
            localStorage.setItem("access_token", res.access_token);
            localStorage.setItem("refresh_token", res.refresh_token);
            navigate('/admin')
        } catch (err: any) { }
        finally {
            setLoading(false);
        }
    };

    const onFinishFailed: FormProps<LoginField>["onFinishFailed"] = () => {
        message.warning("Vui lòng nhập đầy đủ thông tin");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#f5f5f5",
            }}
        >
            <Card style={{ width: 360 }} bordered={false}>
                <Title level={3} style={{ textAlign: "center" }}>
                    Đăng nhập
                </Title>
                <Text type="secondary" style={{ display: "block", textAlign: "center", marginBottom: 24 }}>
                    Vui lòng đăng nhập để tiếp tục
                </Text>

                <Form<LoginField>
                    layout="vertical"
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                >
                    <Form.Item
                        label="Tên đăng nhập"
                        name="username"
                        rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập!" }]}
                    >
                        <Input placeholder="Nhập username" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
                    >
                        <Input.Password placeholder="Nhập mật khẩu" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading}>
                            Đăng nhập
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default Login;
