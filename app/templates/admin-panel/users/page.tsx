"use client";

import { useState } from "react";

import { TemplateAgentBridge } from "@/components/templates/template-agent-bridge";
import { AddUserModal } from "../_components/add-user-modal";
import { TemplateChrome } from "../_components/template-chrome";
import { UsersView } from "../_views/users";

export default function AdminUsersPage() {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  return (
    <TemplateChrome active="users">
      <UsersView
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onAddUser={() => setShowAddUserModal(true)}
      />
      {showAddUserModal && (
        <AddUserModal onClose={() => setShowAddUserModal(false)} />
      )}
      <TemplateAgentBridge />
    </TemplateChrome>
  );
}
