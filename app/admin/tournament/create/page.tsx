"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function AdminCreateTournament() {
  const { register, handleSubmit, reset } = useForm();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onSubmit = async (data: any) => {
    setError("");
    setSuccess("");

    // Convert match_days from comma-separated string to array
    data.match_days = data.match_days?.split(",").map((d: string) => d.trim());

    const res = await fetch("/api/admin/tournament/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.success) {
      setSuccess("Tournament created successfully!");
      reset();
    } else setError(result.error || "Failed to create tournament");
  };

  return (
    <Card className="max-w-lg mx-auto mt-8">
      <CardHeader>
        <h2 className="text-xl font-bold">Create Tournament</h2>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}

        <div className="space-y-2">
          <Label htmlFor="name">Tournament Name</Label>
          <Input
            id="name"
            {...register("name")}
            placeholder="Enter tournament name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="organizer">Organizer</Label>
          <Input
            id="organizer"
            {...register("organizer")}
            placeholder="Organizer name"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="start_date">Start Date</Label>
            <Input
              id="start_date"
              type="date"
              {...register("start_date")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="end_date">End Date</Label>
            <Input
              id="end_date"
              type="date"
              {...register("end_date")}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="max_players">Max Players</Label>
            <Input
              id="max_players"
              type="number"
              {...register("max_players")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="entry_fee">Entry Fee (NGN)</Label>
            <Input
              id="entry_fee"
              type="number"
              {...register("entry_fee")}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tournament_type">Tournament Type</Label>
          <Select
            {...register("tournament_type")}
            defaultValue="knockout"
            required
          >
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="knockout">Knockout</SelectItem>
              <SelectItem value="round-robin">Round Robin</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="match_days">Match Days</Label>
          <Input
            id="match_days"
            {...register("match_days")}
            placeholder="Comma separated, e.g., Monday, Wednesday, Friday"
          />
        </div>
      </CardContent>

      <CardFooter>
        <Button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          className="w-full"
        >
          Create Tournament
        </Button>
      </CardFooter>
    </Card>
  );
}
