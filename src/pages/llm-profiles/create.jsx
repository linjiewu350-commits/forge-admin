import { LLM_INTEGRATION_SCENARIO_OPTIONS } from "@forge/contracts";
import { Create, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber, Select, Switch } from "antd";

export default function LlmProfileCreate() {
  const { formProps, saveButtonProps } = useForm({
    resource: "llm-profiles",
    action: "create",
  });

  const kind = Form.useWatch("kind", formProps.form);

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item
          label="ID（slug，创建后不可改）"
          name="id"
          rules={[
            { required: true },
            { pattern: /^[a-z][a-z0-9_-]{0,62}$/, message: "小写字母开头，可含数字、下划线、短横线" },
          ]}
        >
          <Input placeholder="如 third_party_a" autoComplete="off" />
        </Form.Item>
        <Form.Item label="显示名称（用户在下拉中看到的名称）" name="displayName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="业务可见范围"
          name="businessScopes"
          rules={[{ required: true, message: "至少选择一个业务场景" }]}
          initialValue={["req_analysis"]}
          extra="仅被选中的业务功能页会向终端用户展示本渠道；选「全部能力」后其它勾选会被合并为 *。"
        >
          <Select
            mode="multiple"
            allowClear
            options={LLM_INTEGRATION_SCENARIO_OPTIONS.map((o) => ({
              value: o.id,
              label: o.label,
            }))}
            placeholder="选择业务场景"
          />
        </Form.Item>
        <Form.Item
          label="业务说明（可选，展示在业务页选项旁）"
          name="userFacingHint"
          extra="一句短说明，帮助用户理解何时选用本渠道。"
        >
          <Input.TextArea rows={2} maxLength={500} showCount />
        </Form.Item>
        <Form.Item label="类型" name="kind" rules={[{ required: true }]} initialValue="openai_compat">
          <Select
            options={[
              { value: "stub", label: "模板（无外部 API）" },
              { value: "openai_compat", label: "OpenAI 兼容" },
            ]}
          />
        </Form.Item>
        {kind === "openai_compat" ? (
          <>
            <Form.Item label="Base URL" name="baseUrl">
              <Input placeholder="https://api.openai.com" />
            </Form.Item>
            <Form.Item label="默认模型" name="defaultModel">
              <Input placeholder="gpt-4o-mini" />
            </Form.Item>
            <Form.Item
              label="API Key"
              name="apiKey"
              extra="仅写入加密字段；留空则运行时仍可回退内置 openai / openai_b 的环境变量。"
            >
              <Input.Password autoComplete="new-password" />
            </Form.Item>
          </>
        ) : null}
        <Form.Item label="启用" name="enabled" valuePropName="checked" initialValue={true}>
          <Switch />
        </Form.Item>
        <Form.Item label="排序" name="sortOrder" initialValue={0}>
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>
      </Form>
    </Create>
  );
}
