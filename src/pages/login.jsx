import { useLogin } from "@refinedev/core";
import { App, Button, Card, Checkbox, Form, Input, Tabs, Typography } from "antd";
import { useState } from "react";
import { isJwtExpired, register as apiRegister } from "@forge/api-client";
import { writeAdminToken } from "../adminToken.js";

const { Title, Paragraph } = Typography;

const baseUrl = import.meta.env.VITE_FORGE_API_BASE ?? "";

/** 与 API `FORGE_DEFAULT_DEV_ADMIN_EMAIL` 一致，仅作界面提示 */
const DEV_DEFAULT_ADMIN_HINT = "admin@forge.local";

export default function LoginPage() {
  const { message } = App.useApp();
  const { mutate: loginMutate, isPending: loginPending } = useLogin();
  const [registering, setRegistering] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f5f5",
        padding: "1rem",
      }}
    >
      <Card style={{ width: 420 }}>
        <Title level={3} style={{ marginTop: 0 }}>
          Forge 管理后台
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          请使用<strong>管理员白名单</strong>中的邮箱。本地开发若未设置{" "}
          <code>FORGE_ADMIN_EMAILS</code>，默认可用{" "}
          <code>{DEV_DEFAULT_ADMIN_HINT}</code> 注册并登录。
        </Paragraph>

        <Tabs
          style={{ marginTop: 16 }}
          items={[
            {
              key: "login",
              label: "登录",
              children: (
                <Form
                  layout="vertical"
                  initialValues={{ remember: true }}
                  onFinish={(values) => {
                    loginMutate({
                      email: values.email,
                      password: values.password,
                      remember: values.remember !== false,
                    });
                  }}
                  style={{ marginTop: 8 }}
                >
                  <Form.Item label="邮箱" name="email" rules={[{ required: true, type: "email" }]}>
                    <Input autoComplete="email" />
                  </Form.Item>
                  <Form.Item label="密码" name="password" rules={[{ required: true, min: 6 }]}>
                    <Input.Password autoComplete="current-password" />
                  </Form.Item>
                  <Form.Item name="remember" valuePropName="checked">
                    <Checkbox>记住登录</Checkbox>
                  </Form.Item>
                  <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loginPending} block>
                      登录
                    </Button>
                  </Form.Item>
                </Form>
              ),
            },
            {
              key: "register",
              label: "注册",
              children: (
                <Form
                  layout="vertical"
                  initialValues={{ remember: true }}
                  onFinish={async (values) => {
                    const email = String(values.email || "").trim();
                    const password = String(values.password || "");
                    const displayName = String(values.displayName || "").trim();
                    const remember = values.remember !== false;
                    setRegistering(true);
                    try {
                      const res = await apiRegister(
                        { email, password, displayName: displayName || email.split("@")[0] || "管理员" },
                        { baseUrl },
                      );
                      if (res.user.role !== "admin") {
                        message.error(
                          "该邮箱当前不是管理员。请使用白名单中的地址（开发环境未配置时请用 admin@forge.local），或联系运维设置 FORGE_ADMIN_EMAILS。",
                        );
                        return;
                      }
                      if (isJwtExpired(res.token)) {
                        message.error("服务端返回的令牌已过期，请检查服务器时间。");
                        return;
                      }
                      writeAdminToken(res.token, remember);
                      message.success("注册成功，正在进入…");
                      window.location.replace("/");
                    } catch (e) {
                      message.error(e instanceof Error ? e.message : String(e));
                    } finally {
                      setRegistering(false);
                    }
                  }}
                  style={{ marginTop: 8 }}
                >
                  <Form.Item
                    label="邮箱（须为管理员白名单）"
                    name="email"
                    rules={[{ required: true, type: "email" }]}
                  >
                    <Input autoComplete="email" placeholder={DEV_DEFAULT_ADMIN_HINT} />
                  </Form.Item>
                  <Form.Item label="显示名（可选）" name="displayName">
                    <Input autoComplete="name" />
                  </Form.Item>
                  <Form.Item label="密码（至少 6 位）" name="password" rules={[{ required: true, min: 6 }]}>
                    <Input.Password autoComplete="new-password" />
                  </Form.Item>
                  <Form.Item name="remember" valuePropName="checked">
                    <Checkbox>记住登录</Checkbox>
                  </Form.Item>
                  <Form.Item>
                    <Button type="primary" htmlType="submit" loading={registering} block>
                      注册并进入后台
                    </Button>
                  </Form.Item>
                </Form>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
