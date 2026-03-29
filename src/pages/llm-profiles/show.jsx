import { Show } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Descriptions, Tag } from "antd";
import { useParams } from "react-router-dom";

export default function LlmProfileShow() {
  const { id } = useParams();
  const { queryResult } = useShow({
    resource: "llm-profiles",
    id: id ?? "",
  });
  const r = queryResult?.data?.data;
  const loading = queryResult?.isLoading;

  return (
    <Show isLoading={loading}>
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="ID">{r?.id}</Descriptions.Item>
        <Descriptions.Item label="名称">{r?.displayName}</Descriptions.Item>
        <Descriptions.Item label="业务场景">
          {Array.isArray(r?.businessScopes) ? r.businessScopes.join(", ") : "—"}
        </Descriptions.Item>
        <Descriptions.Item label="业务说明（前台）">{r?.userFacingHint ?? "—"}</Descriptions.Item>
        <Descriptions.Item label="类型">
          <Tag>{r?.kind}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Base URL">{r?.baseUrl ?? "—"}</Descriptions.Item>
        <Descriptions.Item label="默认模型">{r?.defaultModel ?? "—"}</Descriptions.Item>
        <Descriptions.Item label="启用">{r?.enabled ? "是" : "否"}</Descriptions.Item>
        <Descriptions.Item label="排序">{r?.sortOrder}</Descriptions.Item>
        <Descriptions.Item label="已配置可调用">{r?.configured ? "是" : "否"}</Descriptions.Item>
        <Descriptions.Item label="库内加密密钥">{r?.hasStoredSecret ? "已保存" : "无（依赖环境回退或未配）"}</Descriptions.Item>
        <Descriptions.Item label="创建时间">{r?.createdAt}</Descriptions.Item>
        <Descriptions.Item label="更新时间">{r?.updatedAt}</Descriptions.Item>
      </Descriptions>
    </Show>
  );
}
