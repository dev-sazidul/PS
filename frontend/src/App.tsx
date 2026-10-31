import { lazy, Suspense } from "react"
import type { ReactNode } from "react"
import { Route, Routes } from "react-router-dom"
import { PageLoader } from "@/components/ui/primitives"
import { SiteLayout } from "@/layouts/SiteLayout"

const HomePage = lazy(() => import("@/pages/site").then((module) => ({ default: module.HomePage })))
const AboutPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.AboutPage })))
const ServicesPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.ServicesPage })))
const ServiceDetailPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.ServiceDetailPage })))
const IndustriesPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.IndustriesPage })))
const IndustryDetailPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.IndustryDetailPage })))
const ProductsPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.ProductsPage })))
const ProductDetailPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.ProductDetailPage })))
const NotFoundPage = lazy(() => import("@/pages/site").then((module) => ({ default: module.NotFoundPage })))
const PortfolioPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.PortfolioPage })))
const ProjectDetailPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.ProjectDetailPage })))
const CaseStudiesPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.CaseStudiesPage })))
const CaseStudyDetailPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.CaseStudyDetailPage })))
const ResourcesPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.ResourcesPage })))
const ResourceDetailPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.ResourceDetailPage })))
const LeadershipPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.LeadershipPage })))
const CareersPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.CareersPage })))
const ContactPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.ContactPage })))
const LegalPage = lazy(() => import("@/pages/library").then((module) => ({ default: module.LegalPage })))
const AdminApp = lazy(() => import("@/admin/AdminApp"))

function Page({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Page><AdminApp /></Page>} />
      <Route element={<SiteLayout />}>
        <Route index element={<Page><HomePage /></Page>} />
        <Route path="about" element={<Page><AboutPage /></Page>} />
        <Route path="services" element={<Page><ServicesPage /></Page>} />
        <Route path="services/:slug" element={<Page><ServiceDetailPage /></Page>} />
        <Route path="industries" element={<Page><IndustriesPage /></Page>} />
        <Route path="industries/:slug" element={<Page><IndustryDetailPage /></Page>} />
        <Route path="products" element={<Page><ProductsPage /></Page>} />
        <Route path="products/:slug" element={<Page><ProductDetailPage /></Page>} />
        <Route path="work" element={<Page><PortfolioPage /></Page>} />
        <Route path="work/:slug" element={<Page><ProjectDetailPage /></Page>} />
        <Route path="case-studies" element={<Page><CaseStudiesPage /></Page>} />
        <Route path="case-studies/:slug" element={<Page><CaseStudyDetailPage /></Page>} />
        <Route path="resources" element={<Page><ResourcesPage /></Page>} />
        <Route path="resources/:slug" element={<Page><ResourceDetailPage /></Page>} />
        <Route path="leadership" element={<Page><LeadershipPage /></Page>} />
        <Route path="careers" element={<Page><CareersPage /></Page>} />
        <Route path="careers/:slug" element={<Page><CareersPage /></Page>} />
        <Route path="contact" element={<Page><ContactPage /></Page>} />
        <Route path="privacy" element={<Page><LegalPage kind="privacy" /></Page>} />
        <Route path="terms" element={<Page><LegalPage kind="terms" /></Page>} />
        <Route path="*" element={<Page><NotFoundPage /></Page>} />
      </Route>
    </Routes>
  )
}
