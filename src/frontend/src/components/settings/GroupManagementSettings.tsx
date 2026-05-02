import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_PERMISSIONS,
  addViewerToGroup,
  createGroup,
  deleteGroup,
  getGroups,
  getViewerAccounts,
  removeViewerFromGroup,
  updateGroup,
} from "@/lib/crypto";
import type { StoredAccount } from "@/lib/crypto";
import type { GroupPermissions, ViewerGroup } from "@/types";
import {
  CalendarOff,
  CheckSquare,
  Clock,
  DollarSign,
  FileText,
  LayoutDashboard,
  Pencil,
  Plus,
  Trash2,
  TrendingUp,
  UserMinus,
  UserPlus,
  Users,
  UsersRound,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Module metadata ──────────────────────────────────────────────────────────

type PermissionKey = keyof GroupPermissions;

const MODULES: {
  key: PermissionKey;
  label: string;
  icon: React.ElementType;
}[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "employees", label: "Employees", icon: Users },
  { key: "attendance", label: "Attendance", icon: Clock },
  { key: "leave", label: "Leave", icon: CalendarOff },
  { key: "payroll", label: "Payroll", icon: DollarSign },
  { key: "performance", label: "Performance", icon: TrendingUp },
  { key: "tasks", label: "Tasks", icon: CheckSquare },
  { key: "documents", label: "Documents", icon: FileText },
];

// ─── Permission Toggles ───────────────────────────────────────────────────────

function PermissionToggles({
  permissions,
  onChange,
}: {
  permissions: GroupPermissions;
  onChange: (p: GroupPermissions) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {MODULES.map(({ key, label, icon: Icon }) => (
        <div
          key={key}
          className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Icon className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="text-sm truncate">{label}</span>
          </div>
          <Switch
            checked={permissions[key]}
            onCheckedChange={(v) => onChange({ ...permissions, [key]: v })}
            aria-label={`Toggle ${label}`}
          />
        </div>
      ))}
    </div>
  );
}

// ─── Group Form Modal ─────────────────────────────────────────────────────────

interface GroupFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  editGroup?: ViewerGroup;
}

function GroupFormModal({
  open,
  onClose,
  onSave,
  editGroup,
}: GroupFormModalProps) {
  const [name, setName] = useState(editGroup?.name ?? "");
  const [description, setDescription] = useState(editGroup?.description ?? "");
  const [permissions, setPermissions] = useState<GroupPermissions>(
    editGroup?.permissions ?? { ...DEFAULT_PERMISSIONS },
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setName(editGroup?.name ?? "");
      setDescription(editGroup?.description ?? "");
      setPermissions(editGroup?.permissions ?? { ...DEFAULT_PERMISSIONS });
      setError("");
    }
  }, [open, editGroup]);

  const handleSave = () => {
    if (!name.trim()) {
      setError("Group name is required.");
      return;
    }
    if (editGroup) {
      updateGroup(editGroup.id, {
        name: name.trim(),
        description: description.trim(),
        permissions,
      });
      toast.success(`Group "${name.trim()}" updated.`);
    } else {
      createGroup(name.trim(), description.trim(), permissions);
      toast.success(`Group "${name.trim()}" created.`);
    }
    onSave();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="glass-card border-border/60 max-w-lg"
        data-ocid="groups.group_form_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            {editGroup ? "Edit Group" : "Create New Group"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Group Name *</Label>
            <Input
              data-ocid="groups.group_name_input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Engineering Team"
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">
              Description{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              data-ocid="groups.group_desc_input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of this group…"
              className="resize-none h-16 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium">Module Access</Label>
            <p className="text-xs text-muted-foreground">
              Toggle which HR modules viewers in this group can access.
            </p>
            <PermissionToggles
              permissions={permissions}
              onChange={setPermissions}
            />
          </div>
          {error && (
            <p
              data-ocid="groups.group_form_error"
              className="text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <div className="flex gap-2 justify-end pt-1">
            <Button
              variant="ghost"
              onClick={onClose}
              data-ocid="groups.cancel_button"
              className="transition-smooth"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              data-ocid="groups.save_button"
              className="transition-smooth"
            >
              {editGroup ? "Save changes" : "Create group"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Member Assignment Modal ──────────────────────────────────────────────────

interface MemberModalProps {
  open: boolean;
  onClose: () => void;
  group: ViewerGroup;
  allViewers: StoredAccount[];
  onChanged: () => void;
}

function MemberModal({
  open,
  onClose,
  group,
  allViewers,
  onChanged,
}: MemberModalProps) {
  const members = allViewers.filter((v) => group.memberIds.includes(v.id));
  // viewers not in THIS group (may be in another)
  const notInGroup = allViewers.filter((v) => !group.memberIds.includes(v.id));

  const handleAdd = (viewerId: string, name: string) => {
    addViewerToGroup(viewerId, group.id);
    onChanged();
    toast.success(`Added ${name} to ${group.name}`);
  };

  const handleRemove = (viewerId: string, name: string) => {
    removeViewerFromGroup(viewerId, group.id);
    onChanged();
    toast.success(`Removed ${name} from ${group.name}`);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="glass-card border-border/60 max-w-lg"
        data-ocid="groups.members_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            Manage Members — {group.name}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-1">
          {/* Current members */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">
              Current Members ({members.length})
            </p>
            {members.length === 0 ? (
              <p
                data-ocid="groups.members_empty_state"
                className="text-sm text-muted-foreground py-3 text-center"
              >
                No members yet. Add viewers below.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
                {members.map((v, i) => (
                  <div
                    key={v.id}
                    data-ocid={`groups.member_item.${i + 1}`}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
                        <span className="text-secondary text-xs font-semibold">
                          {v.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{v.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {v.email}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleRemove(v.id, v.name)}
                      data-ocid={`groups.remove_member_button.${i + 1}`}
                      className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0"
                      aria-label={`Remove ${v.name}`}
                    >
                      <UserMinus className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add viewers */}
          {notInGroup.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">
                Add Viewers ({notInGroup.length} available)
              </p>
              <p className="text-xs text-muted-foreground">
                Adding a viewer here will move them from their current group (if
                any).
              </p>
              <div className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
                {notInGroup.map((v, i) => (
                  <div
                    key={v.id}
                    data-ocid={`groups.available_viewer.${i + 1}`}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/20"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-primary text-xs font-semibold">
                          {v.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{v.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {v.groupId ? (
                            <span className="text-amber-400">
                              In another group
                            </span>
                          ) : (
                            "No group"
                          )}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAdd(v.id, v.name)}
                      data-ocid={`groups.add_member_button.${i + 1}`}
                      className="h-7 text-xs gap-1 transition-smooth shrink-0"
                    >
                      <UserPlus className="w-3 h-3" />
                      Add
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <Button
              variant="ghost"
              onClick={onClose}
              data-ocid="groups.members_close_button"
              className="transition-smooth"
            >
              Done
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function GroupManagementSettings() {
  const [groups, setGroups] = useState<ViewerGroup[]>([]);
  const [viewers, setViewers] = useState<StoredAccount[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [editGroup, setEditGroup] = useState<ViewerGroup | undefined>();
  const [memberGroup, setMemberGroup] = useState<ViewerGroup | undefined>();

  const reload = useCallback(() => {
    setGroups(getGroups());
    setViewers(getViewerAccounts());
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const handleDelete = (group: ViewerGroup) => {
    deleteGroup(group.id);
    reload();
    toast.success(`Group "${group.name}" deleted. Members unassigned.`);
  };

  const enabledCount = (p: GroupPermissions) =>
    Object.values(p).filter(Boolean).length;

  return (
    <div data-ocid="groups.section" className="space-y-6 max-w-3xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-foreground text-xl">
            Group Management
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Organize viewers into groups and control which HR modules each group
            can access.
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          data-ocid="groups.create_group_button"
          className="gap-1.5 shrink-0 transition-smooth"
        >
          <Plus className="w-4 h-4" />
          New group
        </Button>
      </div>

      {/* Groups Grid */}
      {groups.length === 0 ? (
        <Card
          className="glass-card border-border/60"
          data-ocid="groups.empty_state"
        >
          <CardContent className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
              <UsersRound className="w-8 h-8 text-muted-foreground opacity-60" />
            </div>
            <div className="text-center max-w-xs">
              <h3 className="font-display font-semibold text-foreground text-base mb-1">
                No groups yet
              </h3>
              <p className="text-muted-foreground text-sm">
                Create a group to organize viewers and control their module
                access permissions.
              </p>
            </div>
            <Button
              onClick={() => setShowCreate(true)}
              data-ocid="groups.empty_create_button"
              className="gap-1.5 transition-smooth"
            >
              <Plus className="w-4 h-4" />
              Create first group
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {groups.map((group, i) => {
            const memberCount = group.memberIds.length;
            const enabled = enabledCount(group.permissions);
            return (
              <Card
                key={group.id}
                data-ocid={`groups.group_card.${i + 1}`}
                className="glass-card border-border/60 hover:border-primary/30 transition-smooth"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <CardTitle className="text-base font-semibold font-display truncate">
                        {group.name}
                      </CardTitle>
                      {group.description && (
                        <CardDescription className="text-xs mt-0.5 line-clamp-2">
                          {group.description}
                        </CardDescription>
                      )}
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditGroup(group)}
                        data-ocid={`groups.edit_group_button.${i + 1}`}
                        className="h-7 w-7 text-muted-foreground hover:text-foreground transition-smooth"
                        aria-label={`Edit ${group.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDelete(group)}
                        data-ocid={`groups.delete_group_button.${i + 1}`}
                        className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                        aria-label={`Delete ${group.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Stats row */}
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Users className="w-3.5 h-3.5" />
                      <span>
                        {memberCount} member{memberCount !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <LayoutDashboard className="w-3.5 h-3.5" />
                      <span>{enabled}/8 modules</span>
                    </div>
                  </div>

                  {/* Module badges */}
                  <div className="flex flex-wrap gap-1">
                    {MODULES.map(({ key, label, icon: Icon }) =>
                      group.permissions[key] ? (
                        <Badge
                          key={key}
                          variant="outline"
                          className="text-[11px] px-1.5 py-0.5 gap-1 border-primary/20 bg-primary/5 text-primary"
                        >
                          <Icon className="w-2.5 h-2.5" />
                          {label}
                        </Badge>
                      ) : null,
                    )}
                  </div>

                  {/* Manage members */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      reload();
                      setMemberGroup(
                        getGroups().find((g) => g.id === group.id),
                      );
                    }}
                    data-ocid={`groups.manage_members_button.${i + 1}`}
                    className="w-full gap-1.5 h-8 text-xs transition-smooth"
                  >
                    <UsersRound className="w-3.5 h-3.5" />
                    Manage members
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create / Edit modal */}
      <GroupFormModal
        open={showCreate || !!editGroup}
        onClose={() => {
          setShowCreate(false);
          setEditGroup(undefined);
        }}
        onSave={reload}
        editGroup={editGroup}
      />

      {/* Member assignment modal */}
      {memberGroup && (
        <MemberModal
          open={!!memberGroup}
          onClose={() => setMemberGroup(undefined)}
          group={memberGroup}
          allViewers={viewers}
          onChanged={() => {
            reload();
            setMemberGroup(getGroups().find((g) => g.id === memberGroup.id));
          }}
        />
      )}
    </div>
  );
}
