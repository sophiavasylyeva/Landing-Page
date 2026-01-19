import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Mail, Users, Calendar, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { WaitlistEntry } from "@shared/schema";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [submittedPassword, setSubmittedPassword] = useState("");
  
  const { data: entries, isLoading, error } = useQuery<WaitlistEntry[]>({
    queryKey: ["/api/waitlist", submittedPassword],
    queryFn: async () => {
      if (!submittedPassword) return [];
      const res = await fetch("/api/waitlist", {
        headers: {
          "x-admin-password": submittedPassword,
        },
      });
      if (!res.ok) {
        throw new Error(res.status === 401 ? "Invalid password" : "Failed to load");
      }
      return res.json();
    },
    enabled: !!submittedPassword,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedPassword(password);
  };

  const formatDate = (dateStr: string | Date | null) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!submittedPassword) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold font-display text-gray-900">Admin Access</h1>
                <p className="text-sm text-gray-500">Enter password to view waitlist</p>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-admin-password"
              />
              <Button type="submit" className="w-full" data-testid="button-login">
                Access Dashboard
              </Button>
            </form>
            <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mt-6 text-sm transition-colors" data-testid="link-back-home-login">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Landing Page</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-8 transition-colors" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing Page</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold font-display text-gray-900">Waitlist Signups</h1>
                <p className="text-gray-500">
                  {isLoading ? "Loading..." : `${entries?.length || 0} people have signed up`}
                </p>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="p-12 text-center">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray-500">Loading waitlist entries...</p>
            </div>
          ) : error ? (
            <div className="p-12 text-center">
              <p className="text-red-500">Failed to load waitlist entries</p>
            </div>
          ) : entries && entries.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {entries.map((entry, index) => (
                <div 
                  key={entry.id} 
                  className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                  data-testid={`row-waitlist-${entry.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-gray-900" data-testid={`text-email-${entry.id}`}>
                          {entry.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 sm:text-right">
                    <Calendar className="w-4 h-4" />
                    <span data-testid={`text-date-${entry.id}`}>{formatDate(entry.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 mb-2">No signups yet</p>
              <p className="text-sm text-gray-400">When people join your waitlist, they'll appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
