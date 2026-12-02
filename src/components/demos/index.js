import HomeOverviewDemo from "./HomeOverviewDemo";
import ChatDemo from "./ChatDemo";
import MeetsDemo from "./MeetsDemo";
import DriveDemo from "./DriveDemo";
import DocsDemo from "./DocsDemo";
import CalendarDemo from "./CalendarDemo";
import TasksDemo from "./TasksDemo";
import SearchDemo from "./SearchDemo";
import AiDemo from "./AiDemo";
import AnalyticsDemo from "./AnalyticsDemo";
import OrgAdminDemo from "./OrgAdminDemo";

export {
  HomeOverviewDemo,
  ChatDemo,
  MeetsDemo,
  DriveDemo,
  DocsDemo,
  CalendarDemo,
  TasksDemo,
  SearchDemo,
  AiDemo,
  AnalyticsDemo,
  OrgAdminDemo,
};

export const SERVICE_DEMO_MAP = {
  communication: ChatDemo,
  meetings: MeetsDemo,
  filesharing: DriveDemo,
  docs: DocsDemo,
  calendar: CalendarDemo,
  tasks: TasksDemo,
  search: SearchDemo,
  ai: AiDemo,
  analytics: AnalyticsDemo,
  org: OrgAdminDemo,
};

