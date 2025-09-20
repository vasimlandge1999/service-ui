"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "lucide-react";

const ViewIncidentsPage = () => {
  const [incidents] = useState([
    {
      id: 1,
      title: "Server Down",
      status: "Open",
      priority: "High",
      reportedBy: "John Doe",
    },
    {
      id: 2,
      title: "Login Issue",
      status: "In Progress",
      priority: "Medium",
      reportedBy: "Jane Smith",
    },
    {
      id: 3,
      title: "UI Bug on Dashboard",
      status: "Closed",
      priority: "Low",
      reportedBy: "Alice Brown",
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Open":
        return <Badge className="bg-red-500">{status}</Badge>;
      case "In Progress":
        return <Badge className="bg-yellow-500">{status}</Badge>;
      case "Closed":
        return <Badge className="bg-green-500">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">View Incidents</h1>

        <Table>
          <TableCaption>A list of all reported incidents.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Reported By</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {incidents.map((incident) => (
              <TableRow key={incident.id}>
                <TableCell>{incident.id}</TableCell>
                <TableCell>{incident.title}</TableCell>
                <TableCell>{getStatusBadge(incident.status)}</TableCell>
                <TableCell>{incident.priority}</TableCell>
                <TableCell>{incident.reportedBy}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
    </div>
  );
};

export default ViewIncidentsPage;
