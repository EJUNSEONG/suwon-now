import { useEffect } from "react";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import ResetPassword from "./pages/ResetPassword";
import EventDetail from "./pages/EventDetail";
import Schedule from "./pages/Schedule";
import Community from "./pages/Community";
import NearbyPlaces from "./pages/NearbyPlaces";
import "./App.css";

function App() {
  const path = window.location.pathname;

  // 페이지별 SEO 설정
  useEffect(() => {
    const baseUrl = "https://suwon-play.vercel.app";
    const canonicalUrl = `${baseUrl}${path}`;

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    // 관리자 및 비밀번호 재설정 페이지 검색 제외
    const robots = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]'
    );

    if (robots) {
      robots.content =
        path === "/admin" || path === "/reset-password"
          ? "noindex, follow"
          : "index, follow";
    }

  }, [path]);

  // 관리자 페이지
  if (path === "/admin") {
    return <Admin />;
  }

  // 비밀번호 재설정
  if (path === "/reset-password") {
    return <ResetPassword />;
  }

  // 전체 일정
  if (path === "/schedule") {
    return <Schedule />;
  }

  // 커뮤니티
  if (path === "/community") {
    return <Community />;
  }

  // 주변 맛집 · 카페 지도
  if (path === "/nearby") {
    return <NearbyPlaces />;
  }

  // 일정 상세 페이지
  if (path.startsWith("/event/")) {
    return <EventDetail />;
  }

  // 메인 페이지
  return <Home />;
}

export default App;