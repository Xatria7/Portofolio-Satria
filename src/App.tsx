import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { HomePage } from "./pages/HomePage";
import { PlaceholderPage } from "./pages/PlaceholderPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="tugas"
            element={
              <PlaceholderPage
                title="Manajer Tugas Kuliah"
                description="Modul CRUD Manajer Tugas Kuliah (Tugas 6) akan dibangun pada tahap berikutnya."
              />
            }
          />
          <Route
            path="proyek"
            element={
              <PlaceholderPage
                title="Portofolio Interaktif"
                description="Modul Portofolio Proyek Interaktif (Tugas 7) akan dibangun pada tahap berikutnya."
              />
            }
          />
          <Route
            path="direktori"
            element={
              <PlaceholderPage
                title="Direktori Mahasiswa API"
                description="Modul Direktori Mahasiswa API (Tugas 8) akan dibangun pada tahap berikutnya."
              />
            }
          />
          <Route
            path="direktori/:id"
            element={
              <PlaceholderPage
                title="Detail Mahasiswa"
                description="Halaman detail mahasiswa (Tugas 8) akan dibangun pada tahap berikutnya."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
