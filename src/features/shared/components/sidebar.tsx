"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, Box, PlusCircle, LogOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const menus = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={18} /> },
    { name: "View Incidents", path: "/incidents/view-incidents", icon: <Box size={18} /> },
    { name: "Create Incident", path: "/incidents/add-incident", icon: <PlusCircle size={18} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    router.push("/login");
  };

  return (
    <>
      <div className="w-64 bg-white h-screen shadow-md p-4 flex flex-col gap-4">
        <h2 className="text-2xl font-bold mb-6">Menu</h2>
        <div className="flex flex-col gap-2 flex-1">
          {menus.map((menu) => (
            <Link key={menu.path} href={menu.path}>
              <Button
                variant={pathname === menu.path ? "default" : "ghost"}
                className="w-full justify-start gap-2"
              >
                {menu.icon} {menu.name}
              </Button>
            </Link>
          ))}
        </div>
        <Button
          variant="destructive"
          onClick={() => setIsDialogOpen(true)}
          className="w-full justify-start gap-2"
        >
          <LogOut size={18} /> Logout
        </Button>
      </div>

      {/* Logout Confirmation Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Logout</DialogTitle>
          </DialogHeader>
          <p>Are you sure you want to logout?</p>
          <DialogFooter className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Sidebar;
