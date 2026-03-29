import { LLM_INTEGRATION_SCENARIO_OPTIONS } from "@forge/contracts";
import { Edit, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber, Select, Switch } from "antd";
import { useParams } from "react-router-dom";

export default function LlmProfileEdit() {
  const { id } = useParams();
  const { formProps, saveButtonProps, queryResult } = useForm({
    resource: "llm-profiles",
    action: "edit",
    id: id ?? "",
  });

  const kind = Form.useWatch("kind", formProps.form);
  const record = queryResult?.data?.data;
  const readOnlyId = record?.id === "stub";

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label="ID">
          <Input value={record?.id} disabled />
        </Form.Item>
        <Form.Item label="显示名称（用户在下拉中看到的名称）" name="displayName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="业务可见范围"
          name="businessScopes"
          rules={[{ required: true, message: "至少选择一个业务场景" }]}
          extra="控制本渠道在哪些业务功能页出现。"
        >
          <Select
            mode="multiple"
            allowClear
            options={LLM_INTEGRATION_SCENARIO_OPTIONS.map((o) => ({
              value: o.id,
              label: o.label,
            }))}
          />
        </Form.Item>
        <Form.Item
          label="业务说明（可选）"
          name="userFacingHint"
          extra="展示在业务页选项旁的短文案。"
        >
          <Input.TextArea rows={2} maxLength={500} showCount />
        </Form.Item>
        <Form.Item
          label="类型"
          name="kind"
          rules={[{ required: true }]}
          extra={readOnlyId ? "内置 stub 不建议改类型" : undefined}
        >
          <Select
            disabled={readOnlyId}
            options={[
              { value: "stub", label: "模板（无外部 API）" },
              { value: "openai_compat", label: "OpenAI 兼容" },
            ]}
          />
        </Form.Item>
        {kind === "openai_compat" ? (
          <>
            <Form.Item label="Base URL" name="baseUrl">
              <Input />
            </Form.Item>
            <Form.Item label="默认模型" name="defaultModel">
              <Input />
            </Form.Item>
            <Form.Item
              label="API Key（留空保持不变）"
              name="apiKey"
              extra="写入新密钥会覆盖库内加密字段；需配置 FORGE_PLATFORM_ENCRYPTION_KEY。"
            >
              <Input.Password autoComplete="new-password" />
            </Form.Item>
          </>
        ) : null}
        <Form.Item label="启用" name="enabled" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item label="排序" name="sortOrder">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>
      </Form>
    </Edit>
  );
}
