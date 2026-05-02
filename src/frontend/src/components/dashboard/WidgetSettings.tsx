import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { Settings2 } from "lucide-react";

export interface WidgetDefinition {
  id: string;
  label: string;
  adminOnly?: boolean;
}

interface WidgetSettingsProps {
  widgets: WidgetDefinition[];
  visible: Record<string, boolean>;
  onToggle: (id: string) => void;
  isAdmin: boolean;
}

export const WIDGET_STORAGE_KEY = "ws_widget_settings";

export function loadWidgetSettings(widgetIds: string[]) {
  try {
    const stored = localStorage.getItem(WIDGET_STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as {
      order?: string[];
      visible?: Record<string, boolean>;
    };
    // Only return if the stored order still covers all current widgets
    const storedOrder = parsed.order ?? [];
    const allPresent = widgetIds.every((id) => storedOrder.includes(id));
    if (!allPresent) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveWidgetSettings(
  order: string[],
  visible: Record<string, boolean>,
) {
  try {
    localStorage.setItem(
      WIDGET_STORAGE_KEY,
      JSON.stringify({ order, visible }),
    );
  } catch {
    // localStorage unavailable (e.g. private browsing with storage blocked)
  }
}

export function WidgetSettings({
  widgets,
  visible,
  onToggle,
  isAdmin,
}: WidgetSettingsProps) {
  const { t } = useTranslation();
  const available = widgets.filter((w) => !w.adminOnly || isAdmin);
  const visibleCount = available.filter((w) => visible[w.id] !== false).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 glass-card border-border/40"
          data-ocid="dashboard.widget_settings.open_modal_button"
        >
          <Settings2 className="h-4 w-4" />
          <span className="hidden sm:inline">
            {t("dashboard.customise") || "Customise"}
          </span>
          {visibleCount < available.length && (
            <span className="ml-0.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-primary/20 text-primary text-[10px] font-bold">
              {available.length - visibleCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-64 glass-surface border-border/40 p-4 rounded-2xl"
        data-ocid="dashboard.widget_settings.popover"
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            {t("dashboard.widgetVisibility") || "Widget Visibility"}
          </p>
          <span className="text-xs text-muted-foreground">
            {visibleCount}/{available.length}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          {available.map((widget) => {
            const checked = visible[widget.id] !== false;
            return (
              <label
                key={widget.id}
                data-ocid={`dashboard.widget_settings.toggle.${widget.id}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-smooth",
                  checked
                    ? "hover:bg-muted/50"
                    : "opacity-60 hover:opacity-80 hover:bg-muted/30",
                )}
              >
                <input
                  type="checkbox"
                  className="accent-primary h-4 w-4 rounded"
                  checked={checked}
                  onChange={() => onToggle(widget.id)}
                  data-ocid={`dashboard.widget_settings.checkbox.${widget.id}`}
                />
                <span
                  className={cn(
                    "text-sm",
                    checked ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {widget.label}
                </span>
                {widget.adminOnly && (
                  <span className="ml-auto text-xs text-amber-400 font-medium">
                    Admin
                  </span>
                )}
              </label>
            );
          })}
        </div>
        <p className="text-[11px] text-muted-foreground/60 mt-3 px-1">
          Drag stat cards to reorder them.
        </p>
      </PopoverContent>
    </Popover>
  );
}
