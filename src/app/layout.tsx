import { AppSidebar } from "@/components/app-sidebar/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";



export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* 左侧一个侧边栏，上面是Navbar顶部导航栏，它里面塞的是一个面包屑 */}
      <AppSidebar />
      {/* 这里的main是H5语义化标签，指示包裹主要内容的，实际上认为他是个div没差 */}
      <main>
        <SidebarTrigger/>
        {children}
      </main>
    </SidebarProvider>
  );
}