import { Authenticated, Refine } from "@refinedev/core";
import { ThemedLayoutV2, RefineThemes, useNotificationProvider } from "@refinedev/antd";
import routerBindings, {
  CatchAllNavigate,
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router-v6";
import { App as AntdApp, ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { forgeAuthProvider } from "./authProvider.js";
import { forgeDataProvider } from "./forgeDataProvider.js";
import LoginPage from "./pages/login.jsx";
import LlmProfileCreate from "./pages/llm-profiles/create.jsx";
import LlmProfileEdit from "./pages/llm-profiles/edit.jsx";
import LlmProfileList from "./pages/llm-profiles/list.jsx";
import LlmProfileShow from "./pages/llm-profiles/show.jsx";

export default function App() {
  const notificationProvider = useNotificationProvider();

  return (
    <ConfigProvider locale={zhCN} theme={RefineThemes.Blue}>
      <AntdApp>
        <BrowserRouter>
          <Refine
            routerProvider={routerBindings}
            authProvider={forgeAuthProvider}
            dataProvider={forgeDataProvider}
            notificationProvider={notificationProvider}
            resources={[
              {
                name: "llm-profiles",
                list: "/llm-profiles",
                create: "/llm-profiles/create",
                edit: "/llm-profiles/edit/:id",
                show: "/llm-profiles/show/:id",
                meta: { label: "LLM 推理渠道" },
              },
            ]}
            options={{
              syncWithLocation: true,
              warnWhenUnsavedChanges: true,
            }}
          >
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route
                element={
                  <Authenticated key="authenticated" fallback={<CatchAllNavigate to="/login" />}>
                    <ThemedLayoutV2 Title={({ collapsed }) => (collapsed ? "Forge" : "Forge 管理后台")}>
                      <Outlet />
                    </ThemedLayoutV2>
                  </Authenticated>
                }
              >
                <Route index element={<Navigate to="/llm-profiles" replace />} />
                <Route path="/llm-profiles">
                  <Route index element={<LlmProfileList />} />
                  <Route path="create" element={<LlmProfileCreate />} />
                  <Route path="edit/:id" element={<LlmProfileEdit />} />
                  <Route path="show/:id" element={<LlmProfileShow />} />
                </Route>
              </Route>
            </Routes>
            <UnsavedChangesNotifier />
            <DocumentTitleHandler />
          </Refine>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  );
}
