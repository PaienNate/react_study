import { Home } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";



export function AppSidebar() {
  return (
    <Sidebar>
      {/* 侧边栏的内容 */}
      <SidebarContent>
        {/* 添加一个侧边栏的组 */}
        <SidebarGroup>
          <SidebarGroupLabel>组名称</SidebarGroupLabel>
          <SidebarGroupContent>
            {/* 组内容 */}
            <SidebarMenu>
              {/* 读取items的map，对于每个item，传入一个箭头函数中，箭头函数做的事情是：
              创建一个SidebarMenu的子项，其key为item的标题，并创建一个子按钮并增加描述等？（存疑）
              */}
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
// 定义菜单列表
// 这个放在下面是没问题的，因为JS会自动提前。AI骗我。
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
];