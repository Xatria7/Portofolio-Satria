import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { MainLayout } from "./layouts/MainLayout";
import { HomePage } from "./pages/HomePage";
import { TasksPage } from "./pages/TasksPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { DirectoryPage } from "./pages/DirectoryPage";
import { DirectoryDetailPage } from "./pages/DirectoryDetailPage";

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="tugas" element={<TasksPage />} />
            <Route path="proyek" element={<ProjectsPage />} />
            <Route path="direktori" element={<DirectoryPage />} />
            <Route path="direktori/:id" element={<DirectoryDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
