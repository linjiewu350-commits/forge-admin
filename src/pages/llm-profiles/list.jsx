import {
  DeleteButton,
  EditButton,
  List as AntdList,
  ShowButton,
  useTable,
} from "@refinedev/antd";
import { Space, Table, Tag } from "antd";

export default function LlmProfileList() {
  const { tableProps } = useTable({
    resource: "llm-profiles",
    syncWithLocation: false,
  });

  return (
    <AntdList title="LLM 推理渠道" createButtonProps={{ children: "新建渠道" }}>
      <Table {...tableProps} rowKey="id" scroll={{ x: true }}>
        <Table.Column dataIndex="id" title="ID" width={140} />
        <Table.Column dataIndex="displayName" title="名称" />
        <Table.Column
          dataIndex="kind"
          title="类型"
          width={120}
          render={(v) => <Tag>{String(v)}</Tag>}
        />
        <Table.Column
          dataIndex="businessScopes"
          title="业务场景"
          width={220}
          render={(scopes) =>
            Array.isArray(scopes) && scopes.length > 0 ? (
              <Space size={[0, 4]} wrap>
                {scopes.map((/** @type {string} */ s) => (
                  <Tag key={s} color={s === "*" ? "blue" : "default"}>
                    {s === "*" ? "全部能力" : s}
                  </Tag>
                ))}
              </Space>
            ) : (
              "—"
            )
          }
        />
        <Table.Column
          dataIndex="enabled"
          title="启用"
          width={80}
          render={(v) => (v ? <Tag color="green">是</Tag> : <Tag>否</Tag>)}
        />
        <Table.Column
          dataIndex="configured"
          title="可调用"
          width={90}
          render={(v) => (v ? <Tag color="blue">是</Tag> : <Tag color="orange">否</Tag>)}
        />
        <Table.Column dataIndex="sortOrder" title="排序" width={72} />
        <Table.Column
          dataIndex="updatedAt"
          title="更新于"
          width={200}
          render={(v) => (v ? new Date(String(v)).toLocaleString("zh-CN") : "—")}
        />
        <Table.Column
          title="操作"
          dataIndex="actions"
          fixed="right"
          width={200}
          render={(_, record) => (
            <Space>
              <ShowButton hideText size="small" recordItemId={record.id} />
              <EditButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} disabled={record.id === "stub"} />
            </Space>
          )}
        />
      </Table>
    </AntdList>
  );
}
