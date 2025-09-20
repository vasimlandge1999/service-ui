"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const IncidentForm = () => {
  const [title, setTitle] = useState("");
  const [severity, setSeverity] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ title, severity, description });
    alert("Incident Created Successfully ✅");
  };

  return (
    <Card className="w-full max-w-lg p-6 shadow-lg">
      <h1 className="text-2xl font-bold mb-6">Create Incident</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Title */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="title">Incident Title</Label>
          <Input
            id="title"
            placeholder="Enter incident title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Severity */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="severity">Severity</Label>
          <Select onValueChange={setSeverity}>
            <SelectTrigger>
              <SelectValue placeholder="Select severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Enter incident details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {/* Submit */}
        <Button type="submit" className="bg-blue-600 text-white">
          Submit
        </Button>
      </form>
    </Card>
  );
};

export default IncidentForm;
