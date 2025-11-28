import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { VerticalLayout, AuthLayout } from '@/components/layout';

// Lazy load pages
const Dashboard = lazy(() => import('@/pages/dashboard/Dashboard'));

// Apps
const Calendar = lazy(() => import('@/pages/apps/Calendar'));
const Chat = lazy(() => import('@/pages/apps/Chat'));
const Email = lazy(() => import('@/pages/apps/Email'));
const FileManager = lazy(() => import('@/pages/apps/FileManager'));
const Projects = lazy(() => import('@/pages/apps/Projects'));
const Kanban = lazy(() => import('@/pages/apps/Kanban'));
const Invoices = lazy(() => import('@/pages/apps/Invoices'));
const InvoiceDetails = lazy(() => import('@/pages/apps/InvoiceDetails'));
const InvoiceCreate = lazy(() => import('@/pages/apps/InvoiceCreate'));
const UserContacts = lazy(() => import('@/pages/apps/UserContacts'));
const UserProfile = lazy(() => import('@/pages/apps/UserProfile'));
const Tickets = lazy(() => import('@/pages/apps/Tickets'));

// Auth
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const Logout = lazy(() => import('@/pages/auth/Logout'));
const RecoverPassword = lazy(() => import('@/pages/auth/RecoverPassword'));
const CreatePassword = lazy(() => import('@/pages/auth/CreatePassword'));
const LockScreen = lazy(() => import('@/pages/auth/LockScreen'));
const ConfirmMail = lazy(() => import('@/pages/auth/ConfirmMail'));
const LoginPin = lazy(() => import('@/pages/auth/LoginPin'));

// Errors
const Error400 = lazy(() => import('@/pages/errors/Error400'));
const Error401 = lazy(() => import('@/pages/errors/Error401'));
const Error403 = lazy(() => import('@/pages/errors/Error403'));
const Error404 = lazy(() => import('@/pages/errors/Error404'));
const Error404Alt = lazy(() => import('@/pages/errors/Error404Alt'));
const Error500 = lazy(() => import('@/pages/errors/Error500'));
const Error503 = lazy(() => import('@/pages/errors/Error503'));

// UI Components
const Buttons = lazy(() => import('@/pages/ui/Buttons'));
const Cards = lazy(() => import('@/pages/ui/Cards'));
const Accordions = lazy(() => import('@/pages/ui/Accordions'));
const Alerts = lazy(() => import('@/pages/ui/Alerts'));
const Avatars = lazy(() => import('@/pages/ui/Avatars'));
const Badges = lazy(() => import('@/pages/ui/Badges'));
const Breadcrumb = lazy(() => import('@/pages/ui/Breadcrumb'));
const Carousel = lazy(() => import('@/pages/ui/Carousel'));
const Collapse = lazy(() => import('@/pages/ui/Collapse'));
const Dropdowns = lazy(() => import('@/pages/ui/Dropdowns'));
const Grid = lazy(() => import('@/pages/ui/Grid'));
const ListGroup = lazy(() => import('@/pages/ui/ListGroup'));
const Modals = lazy(() => import('@/pages/ui/Modals'));
const Notifications = lazy(() => import('@/pages/ui/Notifications'));
const Offcanvas = lazy(() => import('@/pages/ui/Offcanvas'));
const Pagination = lazy(() => import('@/pages/ui/Pagination'));
const Popovers = lazy(() => import('@/pages/ui/Popovers'));
const Progress = lazy(() => import('@/pages/ui/Progress'));
const Spinners = lazy(() => import('@/pages/ui/Spinners'));
const Tabs = lazy(() => import('@/pages/ui/Tabs'));
const Tooltips = lazy(() => import('@/pages/ui/Tooltips'));
const Typography = lazy(() => import('@/pages/ui/Typography'));
const Ratios = lazy(() => import('@/pages/ui/Ratios'));
const Links = lazy(() => import('@/pages/ui/Links'));
const Placeholders = lazy(() => import('@/pages/ui/Placeholders'));
const Scrollspy = lazy(() => import('@/pages/ui/Scrollspy'));
const Utilities = lazy(() => import('@/pages/ui/Utilities'));
const EmbedVideo = lazy(() => import('@/pages/ui/EmbedVideo'));

// Extended UI
const Dragula = lazy(() => import('@/pages/extended/Dragula'));
const SweetAlerts = lazy(() => import('@/pages/extended/SweetAlerts'));
const Ratings = lazy(() => import('@/pages/extended/Ratings'));
const Scrollbar = lazy(() => import('@/pages/extended/Scrollbar'));

// Charts
const AreaChart = lazy(() => import('@/pages/charts/AreaChart'));
const BarChart = lazy(() => import('@/pages/charts/BarChart'));
const LineChart = lazy(() => import('@/pages/charts/LineChart'));
const PieChart = lazy(() => import('@/pages/charts/PieChart'));
const RadarChart = lazy(() => import('@/pages/charts/RadarChart'));
const ColumnChart = lazy(() => import('@/pages/charts/ColumnChart'));
const MixedChart = lazy(() => import('@/pages/charts/MixedChart'));
const RadialBarChart = lazy(() => import('@/pages/charts/RadialBarChart'));
const ScatterChart = lazy(() => import('@/pages/charts/ScatterChart'));
const HeatmapChart = lazy(() => import('@/pages/charts/HeatmapChart'));
const BubbleChart = lazy(() => import('@/pages/charts/ApexBubble'));
const CandlestickChart = lazy(() => import('@/pages/charts/ApexCandlestick'));
const TimelineChart = lazy(() => import('@/pages/charts/ApexTimeline'));
const BoxplotChart = lazy(() => import('@/pages/charts/ApexBoxplot'));
const TreemapChart = lazy(() => import('@/pages/charts/ApexTreemap'));
const PolarAreaChart = lazy(() => import('@/pages/charts/ApexPolarArea'));
const SparklinesChart = lazy(() => import('@/pages/charts/ApexSparklines'));
const SlopeChart = lazy(() => import('@/pages/charts/ApexSlope'));
const FunnelChart = lazy(() => import('@/pages/charts/ApexFunnel'));

// Forms
const FormElements = lazy(() => import('@/pages/forms/FormElements'));
const FormValidation = lazy(() => import('@/pages/forms/FormValidation'));
const FormLayouts = lazy(() => import('@/pages/forms/FormLayouts'));
const Inputmask = lazy(() => import('@/pages/forms/Inputmask'));
const Picker = lazy(() => import('@/pages/forms/Picker'));
const Select = lazy(() => import('@/pages/forms/Select'));
const RangeSlider = lazy(() => import('@/pages/forms/RangeSlider'));
const FormWizard = lazy(() => import('@/pages/forms/FormWizard'));
const FileUploads = lazy(() => import('@/pages/forms/FileUploads'));
const Editors = lazy(() => import('@/pages/forms/Editors'));

// Tables
const BasicTables = lazy(() => import('@/pages/tables/BasicTables'));
const DataTables = lazy(() => import('@/pages/tables/DataTables'));
const GridJSTables = lazy(() => import('@/pages/tables/GridJSTables'));

// Maps
const LeafletMaps = lazy(() => import('@/pages/maps/LeafletMaps'));
const GoogleMaps = lazy(() => import('@/pages/maps/GoogleMaps'));
const VectorMaps = lazy(() => import('@/pages/maps/VectorMaps'));

// Pages
const Starter = lazy(() => import('@/pages/pages/Starter'));
const TaskDetails = lazy(() => import('@/pages/apps/TaskDetails'));
const Pricing = lazy(() => import('@/pages/pages/Pricing'));
const FAQ = lazy(() => import('@/pages/pages/FAQ'));
const Timeline = lazy(() => import('@/pages/pages/Timeline'));
const Maintenance = lazy(() => import('@/pages/pages/Maintenance'));
const ComingSoon = lazy(() => import('@/pages/pages/ComingSoon'));
const TermsConditions = lazy(() => import('@/pages/pages/TermsConditions'));

// Widgets
const Widgets = lazy(() => import('@/pages/widgets/Widgets'));

// Layouts
const HorizontalLayout = lazy(() => import('@/pages/layouts/HorizontalLayout'));
const DetachedLayout = lazy(() => import('@/pages/layouts/DetachedLayout'));
const FullLayout = lazy(() => import('@/pages/layouts/FullLayout'));
const FullscreenLayout = lazy(() => import('@/pages/layouts/FullscreenLayout'));
const HoverLayout = lazy(() => import('@/pages/layouts/HoverLayout'));
const CompactLayout = lazy(() => import('@/pages/layouts/CompactLayout'));
const IconViewLayout = lazy(() => import('@/pages/layouts/IconViewLayout'));

// Icons
const RemixIcons = lazy(() => import('@/pages/icons/RemixIcons'));
const TablerIcons = lazy(() => import('@/pages/icons/TablerIcons'));
const SolarIcons = lazy(() => import('@/pages/icons/SolarIcons'));

// Loading component
const Loading = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Dashboard Layout */}
        <Route element={<VerticalLayout title="Dashboard" />}>
          <Route path="/" element={<Dashboard />} />

          {/* Apps */}
          <Route path="/apps/calendar" element={<Calendar />} />
          <Route path="/apps/chat" element={<Chat />} />
          <Route path="/apps/email" element={<Email />} />
          <Route path="/apps/file-manager" element={<FileManager />} />
          <Route path="/apps/projects" element={<Projects />} />
          <Route path="/apps/kanban" element={<Kanban />} />
          <Route path="/apps/task-details" element={<TaskDetails />} />
          <Route path="/apps/invoices" element={<Invoices />} />
          <Route path="/apps/invoice-details" element={<InvoiceDetails />} />
          <Route path="/apps/invoice-create" element={<InvoiceCreate />} />
          <Route path="/apps/users/contacts" element={<UserContacts />} />
          <Route path="/apps/users/profile" element={<UserProfile />} />
          <Route path="/apps/tickets" element={<Tickets />} />

          {/* Pages */}
          <Route path="/pages/starter" element={<Starter />} />
          <Route path="/pages/pricing" element={<Pricing />} />
          <Route path="/pages/faq" element={<FAQ />} />
          <Route path="/pages/maintenance" element={<Maintenance />} />
          <Route path="/pages/timeline" element={<Timeline />} />
          <Route path="/pages/coming-soon" element={<ComingSoon />} />
          <Route path="/pages/terms-conditions" element={<TermsConditions />} />

          {/* Widgets */}
          <Route path="/widgets" element={<Widgets />} />

          {/* UI Components */}
          <Route path="/ui/accordions" element={<Accordions />} />
          <Route path="/ui/alerts" element={<Alerts />} />
          <Route path="/ui/avatars" element={<Avatars />} />
          <Route path="/ui/badges" element={<Badges />} />
          <Route path="/ui/breadcrumb" element={<Breadcrumb />} />
          <Route path="/ui/buttons" element={<Buttons />} />
          <Route path="/ui/cards" element={<Cards />} />
          <Route path="/ui/carousel" element={<Carousel />} />
          <Route path="/ui/collapse" element={<Collapse />} />
          <Route path="/ui/dropdowns" element={<Dropdowns />} />
          <Route path="/ui/ratios" element={<Ratios />} />
          <Route path="/ui/grid" element={<Grid />} />
          <Route path="/ui/links" element={<Links />} />
          <Route path="/ui/list-group" element={<ListGroup />} />
          <Route path="/ui/modals" element={<Modals />} />
          <Route path="/ui/notifications" element={<Notifications />} />
          <Route path="/ui/offcanvas" element={<Offcanvas />} />
          <Route path="/ui/placeholders" element={<Placeholders />} />
          <Route path="/ui/pagination" element={<Pagination />} />
          <Route path="/ui/popovers" element={<Popovers />} />
          <Route path="/ui/progress" element={<Progress />} />
          <Route path="/ui/scrollspy" element={<Scrollspy />} />
          <Route path="/ui/spinners" element={<Spinners />} />
          <Route path="/ui/tabs" element={<Tabs />} />
          <Route path="/ui/tooltips" element={<Tooltips />} />
          <Route path="/ui/typography" element={<Typography />} />
          <Route path="/ui/utilities" element={<Utilities />} />
          <Route path="/ui/embed-video" element={<EmbedVideo />} />

          {/* Extended UI */}
          <Route path="/extended/dragula" element={<Dragula />} />
          <Route path="/extended/sweetalerts" element={<SweetAlerts />} />
          <Route path="/extended/ratings" element={<Ratings />} />
          <Route path="/extended/scrollbar" element={<Scrollbar />} />

          {/* Icons */}
          <Route path="/icons/remix" element={<RemixIcons />} />
          <Route path="/icons/tabler" element={<TablerIcons />} />
          <Route path="/icons/solar" element={<SolarIcons />} />

          {/* Charts */}
          <Route path="/charts/area" element={<AreaChart />} />
          <Route path="/charts/bar" element={<BarChart />} />
          <Route path="/charts/bubble" element={<BubbleChart />} />
          <Route path="/charts/candlestick" element={<CandlestickChart />} />
          <Route path="/charts/column" element={<ColumnChart />} />
          <Route path="/charts/heatmap" element={<HeatmapChart />} />
          <Route path="/charts/line" element={<LineChart />} />
          <Route path="/charts/mixed" element={<MixedChart />} />
          <Route path="/charts/timeline" element={<TimelineChart />} />
          <Route path="/charts/boxplot" element={<BoxplotChart />} />
          <Route path="/charts/treemap" element={<TreemapChart />} />
          <Route path="/charts/pie" element={<PieChart />} />
          <Route path="/charts/radar" element={<RadarChart />} />
          <Route path="/charts/radialbar" element={<RadialBarChart />} />
          <Route path="/charts/scatter" element={<ScatterChart />} />
          <Route path="/charts/polar-area" element={<PolarAreaChart />} />
          <Route path="/charts/sparklines" element={<SparklinesChart />} />
          <Route path="/charts/slope" element={<SlopeChart />} />
          <Route path="/charts/funnel" element={<FunnelChart />} />

          {/* Forms */}
          <Route path="/forms/elements" element={<FormElements />} />
          <Route path="/forms/inputmask" element={<Inputmask />} />
          <Route path="/forms/picker" element={<Picker />} />
          <Route path="/forms/select" element={<Select />} />
          <Route path="/forms/range-slider" element={<RangeSlider />} />
          <Route path="/forms/validation" element={<FormValidation />} />
          <Route path="/forms/wizard" element={<FormWizard />} />
          <Route path="/forms/fileuploads" element={<FileUploads />} />
          <Route path="/forms/editors" element={<Editors />} />
          <Route path="/forms/layouts" element={<FormLayouts />} />

          {/* Tables */}
          <Route path="/tables/basic" element={<BasicTables />} />
          <Route path="/tables/gridjs" element={<GridJSTables />} />
          <Route path="/tables/datatable" element={<DataTables />} />

          {/* Maps */}
          <Route path="/maps/google" element={<GoogleMaps />} />
          <Route path="/maps/vector" element={<VectorMaps />} />
          <Route path="/maps/leaflet" element={<LeafletMaps />} />

          {/* Layouts */}
          <Route path="/layouts/horizontal" element={<HorizontalLayout />} />
          <Route path="/layouts/detached" element={<DetachedLayout />} />
          <Route path="/layouts/full" element={<FullLayout />} />
          <Route path="/layouts/fullscreen" element={<FullscreenLayout />} />
          <Route path="/layouts/hover" element={<HoverLayout />} />
          <Route path="/layouts/compact" element={<CompactLayout />} />
          <Route path="/layouts/icon-view" element={<IconViewLayout />} />
        </Route>

        {/* Auth Layout */}
        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/logout" element={<Logout />} />
          <Route path="/auth/recover-password" element={<RecoverPassword />} />
          <Route path="/auth/create-password" element={<CreatePassword />} />
          <Route path="/auth/lock-screen" element={<LockScreen />} />
          <Route path="/auth/confirm-mail" element={<ConfirmMail />} />
          <Route path="/auth/login-pin" element={<LoginPin />} />

          {/* Error pages */}
          <Route path="/error/400" element={<Error400 />} />
          <Route path="/error/401" element={<Error401 />} />
          <Route path="/error/403" element={<Error403 />} />
          <Route path="/error/404" element={<Error404 />} />
          <Route path="/error/404-alt" element={<Error404Alt />} />
          <Route path="/error/500" element={<Error500 />} />
          <Route path="/error/503" element={<Error503 />} />
        </Route>

        {/* 404 - Catch all */}
        <Route path="*" element={<Navigate to="/error/404" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
